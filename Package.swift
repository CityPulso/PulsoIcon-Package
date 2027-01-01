// swift-tools-version: 6.0
import PackageDescription

// The released manifest, written by scripts/swift-manifest.mjs. Apple platforms download the library already compiled
// (built by scripts/xcframework.sh from the sources of this tag), so apps do not compile the icons again.
#if os(Linux)
let dependencies: [Package.Dependency] = [.package(url: "https://github.com/nicklockwood/SVGPath.git", from: "1.3.1")]
let targets: [Target] = [.target(name: "PulsoIcon", dependencies: ["SVGPath"], path: "swift/Sources/PulsoIcon")]
#else
let dependencies: [Package.Dependency] = []
let targets: [Target] = [
    .binaryTarget(
        name: "PulsoIcon",
        url: "https://github.com/CityPulso/PulsoIcon-Package/releases/download/7.0.1/PulsoIcon.xcframework.zip",
        checksum: "36d866bc4e7f9e362dbffca41d0d66161720808aae342d1a9da9be89ab72440c"
    ),
]
#endif

let package = Package(
    name: "PulsoIcon",
    platforms: [.iOS(.v17), .macOS(.v14), .tvOS(.v17), .watchOS(.v10), .visionOS(.v1)],
    products: [
        .library(name: "PulsoIcon", targets: ["PulsoIcon"]),
    ],
    dependencies: dependencies,
    targets: targets
)
