#!/usr/bin/env bash
# Uses dist/PulsoIcon.xcframework as an app would: a package with only the compiled library. Runs it on this Mac
# (every icon by key, an icon drawn through SwiftUI) and release-builds it for the other platforms with Xcode.
#
#   scripts/xcframework.sh && tests/tools/check-xcframework.sh
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd)
app="$root/.build/xcframework-check"
rm -rf "$app"
mkdir -p "$app/Sources/Check"
cp -R "$root/dist/PulsoIcon.xcframework" "$app/PulsoIcon.xcframework"

cat > "$app/Package.swift" <<'SWIFT'
// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "Check",
    platforms: [.iOS(.v17), .macOS(.v14), .tvOS(.v17), .watchOS(.v10), .visionOS(.v1)],
    products: [.library(name: "CheckLibrary", targets: ["CheckLibrary"])],
    targets: [
        .binaryTarget(name: "PulsoIcon", path: "PulsoIcon.xcframework"),
        .target(name: "CheckLibrary", dependencies: ["PulsoIcon"]),
        .executableTarget(name: "Check", dependencies: ["CheckLibrary"]),
    ]
)
SWIFT
mkdir -p "$app/Sources/CheckLibrary"
cat > "$app/Sources/CheckLibrary/Row.swift" <<'SWIFT'
@_exported import PulsoIcon
import SwiftUI

public struct Row: View {
    @State private var handle = PulsoIconHandle()
    public init() {}
    public var body: some View {
        HStack {
            PulsoIconView(.bell, size: 48, color: .black, handle: handle)
            PulsoIconView(PulsoIcon.byKey("party-popper") ?? .sparkles, size: 48, color: .black, solid: true)
        }
        .task { await handle.startAnimation() }
    }
}
SWIFT
cat > "$app/Sources/Check/main.swift" <<'SWIFT'
#if os(macOS)
import CheckLibrary
import SwiftUI

let names = PulsoIcon.iconNames
precondition(names.count > 10_000, "only \(names.count) icons")
for key in names { precondition(PulsoIcon.byKey(key)?.key == key, key) }
precondition(PulsoIcon.byKey("no-such-icon") == nil)

guard let image = ImageRenderer(content: Row()).cgImage, let data = image.dataProvider?.data as Data? else { fatalError("nothing drawn") }
let inked = data.filter { $0 != 0 }.count
precondition(inked > 500, "the icons are blank")
print("\(names.count) icons, \(image.width)×\(image.height), \(inked) inked bytes")
#endif
SWIFT

cd "$app"
swift run -c release Check
while IFS= read -r destination; do
  echo "xcodebuild $destination"
  xcodebuild -quiet -scheme CheckLibrary -configuration Release -destination "generic/platform=$destination" \
    -derivedDataPath "$app/derived" build
done <<< "${DESTINATIONS:-$(printf 'iOS\niOS Simulator\nmacOS\ntvOS\ntvOS Simulator\nwatchOS\nwatchOS Simulator\nvisionOS\nvisionOS Simulator')}"
echo "the compiled package works on every platform checked"
