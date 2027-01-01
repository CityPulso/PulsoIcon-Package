#!/usr/bin/env bash
# Builds dist/PulsoIcon.xcframework.zip, the compiled Swift package that SwiftPM downloads (like the AAR on Maven Central),
# and prints its checksum. Without it every app compiles all icons again in each release build.
#
#   scripts/xcframework.sh                        every platform
#   PLATFORMS="macosx iphoneos" scripts/xcframework.sh   only these
#
# A static library per platform, compiled with library evolution, so it works with this and later Swift compilers.
# SVGPath is compiled in under another module name: nobody sees it and it never clashes with an app's own SVGPath.
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
work="$root/.build/xcframework"
out="$root/dist"
jobs=${JOBS:-2}

# name | SDK | Swift targets, one per architecture (the minimum versions are those of Package.swift)
all="iphoneos|iphoneos|arm64-apple-ios17.0
iphonesimulator|iphonesimulator|arm64-apple-ios17.0-simulator x86_64-apple-ios17.0-simulator
maccatalyst|macosx|arm64-apple-ios17.0-macabi x86_64-apple-ios17.0-macabi
macosx|macosx|arm64-apple-macosx14.0 x86_64-apple-macosx14.0
appletvos|appletvos|arm64-apple-tvos17.0
appletvsimulator|appletvsimulator|arm64-apple-tvos17.0-simulator x86_64-apple-tvos17.0-simulator
watchos|watchos|arm64-apple-watchos10.0 arm64_32-apple-watchos10.0
watchsimulator|watchsimulator|arm64-apple-watchos10.0-simulator x86_64-apple-watchos10.0-simulator
xros|xros|arm64-apple-xros1.0
xrsimulator|xrsimulator|arm64-apple-xros1.0-simulator x86_64-apple-xros1.0-simulator"

compile() {
  local name=$1 sdk target=$3 dir modules sdkpath platform flags
  sdk=$2
  dir="$work/$name/$target"
  modules="$work/$name/PulsoIcon.swiftmodule"
  mkdir -p "$dir" "$modules"
  sdkpath=$(xcrun --sdk "$sdk" --show-sdk-path)
  # The triple without its version names the module files: arm64-apple-ios-simulator
  local triple
  triple=$(echo "$target" | sed -E 's/(ios|macosx|tvos|watchos|xros)[0-9.]+/\1/; s/macosx/macos/')
  platform=(-target "$target" -sdk "$sdkpath")
  if [ "$name" = maccatalyst ]; then
    platform+=(-Fsystem "$sdkpath/System/iOSSupport/System/Library/Frameworks" -I "$sdkpath/System/iOSSupport/usr/lib/swift")
  fi
  flags=("${platform[@]}" -O -wmo -num-threads 2 -parse-as-library -enable-library-evolution -emit-object -emit-module)

  (cd "$dir" && mkdir -p svg icon \
    && cd svg && xcrun swiftc "${flags[@]}" -module-name PulsoIconSVGPath -emit-module-path "$dir/PulsoIconSVGPath.swiftmodule" "$svgpath"/*.swift \
    && cd ../icon && xcrun swiftc "${flags[@]}" -swift-version 6 -module-name PulsoIcon -module-alias SVGPath=PulsoIconSVGPath -I "$dir" \
      -emit-module-path "$dir/PulsoIcon.swiftmodule" -emit-module-interface-path "$dir/PulsoIcon.swiftinterface" -no-verify-emitted-module-interface \
      "$root"/swift/Sources/PulsoIcon/*.swift "$root"/swift/Sources/PulsoIcon/Icons/*.swift)

  # The module and its main type share the name PulsoIcon. The interface writes names as `PulsoIcon.Recipe` (or, since
  # Swift 6.3, `PulsoIcon::Recipe`), which a compiler reads as a member of the type or cannot parse: drop the prefix.
  # The compiler would check the interface before this, so its own check is off and the one below replaces it.
  sed -i '' -E 's/ -module-alias [^ ]+//; /^\/\//!{ s/PulsoIcon::([A-Za-z_])/\1/g; s/([A-Za-z_]+)::([A-Za-z_])/\1.\2/g; s/(^|[^A-Za-z_.])PulsoIcon\.([A-Z][A-Za-z]*)/\1\2/g; }' "$dir/PulsoIcon.swiftinterface"
  if grep -n "SVGPath" "$dir/PulsoIcon.swiftinterface"; then echo "error: SVGPath is in the public interface" >&2; return 1; fi
  xcrun --sdk "$sdk" swift-frontend -typecheck-module-from-interface "$dir/PulsoIcon.swiftinterface" -module-name PulsoIcon "${platform[@]}"

  for ext in swiftdoc swiftinterface; do cp "$dir/PulsoIcon.$ext" "$modules/$triple.$ext"; done
  xcrun libtool -static -no_warning_for_no_symbols -o "$dir/libPulsoIcon.a" "$dir"/svg/*.o "$dir"/icon/*.o
  echo "built $target"
}

rm -rf "$work" "$out/PulsoIcon.xcframework" "$out/PulsoIcon.xcframework.zip"
mkdir -p "$work" "$out"
cd "$root"
swift package resolve
svgpath="$root/.build/checkouts/SVGPath/Sources"

pids=()
selected=""
while IFS='|' read -r name sdk targets; do
  [[ " ${PLATFORMS:-$name} " == *" $name "* ]] || continue
  selected="$selected $name"
  for target in $targets; do
    while [ "$(jobs -rp | wc -l)" -ge "$jobs" ]; do sleep 1; done
    compile "$name" "$sdk" "$target" > "$work/$name-$target.log" 2>&1 &
    pids+=("$!|$work/$name-$target.log")
  done
done <<< "$all"
failed=0
for entry in "${pids[@]}"; do
  wait "${entry%%|*}" || { failed=1; echo "failed: ${entry#*|}"; cat "${entry#*|}"; }
done
[ "$failed" = 0 ] || exit 1

# create-xcframework takes the PulsoIcon.swiftmodule folder next to each library along with it.
args=()
for name in $selected; do
  xcrun lipo -create "$work/$name"/*/libPulsoIcon.a -output "$work/$name/libPulsoIcon.a"
  args+=(-library "$work/$name/libPulsoIcon.a")
done
xcodebuild -create-xcframework "${args[@]}" -output "$out/PulsoIcon.xcframework"
cp "$root/.build/checkouts/SVGPath/LICENSE.md" "$out/PulsoIcon.xcframework/SVGPath-LICENSE.md"
cp "$root/LICENSE" "$out/PulsoIcon.xcframework/LICENSE"
(cd "$out" && ditto -c -k --keepParent PulsoIcon.xcframework PulsoIcon.xcframework.zip)
du -sh "$out/PulsoIcon.xcframework" "$out/PulsoIcon.xcframework.zip"
swift package compute-checksum "$out/PulsoIcon.xcframework.zip"
