/**
 * Writes the Package.swift that a release tag carries: on Apple platforms the compiled PulsoIcon.xcframework of the
 * GitHub release, elsewhere (Linux) the sources. `main` keeps the source manifest, which the tests need.
 *
 *   node scripts/swift-manifest.mjs <version> <checksum>      (the release workflow runs this; the file is not for main)
 */
import { readFileSync, writeFileSync } from "node:fs";

const [version, checksum] = process.argv.slice(2);
if (!/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version ?? "") || !/^[0-9a-f]{64}$/.test(checksum ?? "")) {
  throw new Error("usage: node scripts/swift-manifest.mjs <version> <checksum>");
}

const file = new URL("../Package.swift", import.meta.url);
const source = readFileSync(file, "utf8");
const platforms = /platforms: \[[^\]]+\]/.exec(source)[0];
const svgPath = /\.package\(url: "https:\/\/github\.com\/nicklockwood\/SVGPath\.git"[^\n]+\)/.exec(source)[0];

writeFileSync(
  file,
  `// swift-tools-version: 6.0
import PackageDescription

// The released manifest, written by scripts/swift-manifest.mjs. Apple platforms download the library already compiled
// (built by scripts/xcframework.sh from the sources of this tag), so apps do not compile the icons again.
#if os(Linux)
let dependencies: [Package.Dependency] = [${svgPath}]
let targets: [Target] = [.target(name: "PulsoIcon", dependencies: ["SVGPath"], path: "swift/Sources/PulsoIcon")]
#else
let dependencies: [Package.Dependency] = []
let targets: [Target] = [
    .binaryTarget(
        name: "PulsoIcon",
        url: "https://github.com/CityPulso/PulsoIcon-Package/releases/download/${version}/PulsoIcon.xcframework.zip",
        checksum: "${checksum}"
    ),
]
#endif

let package = Package(
    name: "PulsoIcon",
    ${platforms},
    products: [
        .library(name: "PulsoIcon", targets: ["PulsoIcon"]),
    ],
    dependencies: dependencies,
    targets: targets
)
`,
);
