# Swift 包改成提前编译好再发布（XCFramework）

状态：还没做。这份文件写明问题、做法和要注意的地方，给改这个仓库的人看。

## 问题

苹果端（iOS / macOS）的 App 打一个正式包要 20 分钟以上，时间几乎都花在编译 PulsoIcon 上，不是 App 自己的代码。

- SwiftPM 现在拉的是**源码**，所以每个 App 每次打包都要把整个图标库重新编译一遍。
- 图标库有 1 万多个动画图标，约 17 万行、12 MB Swift 代码。最大的两个文件是 `Icons/All.swift`（约 2 万行）和 `Icons/Aliases.swift`（约 1.6 万行）。
- Release 会把整个模块当成一块来优化。实测（2027-01-01，12 核 Mac，7.0.0）：编译 PulsoIcon 的进程只占满 1 个核心，跑了 12 分钟以上还没结束，其余核心基本闲着。
- 每个架构都要各编一遍：iOS 是 arm64；Mac 是 arm64 和 x86_64 两遍。两个 App、两个平台，一次发布要编 6 遍。

其他平台没有这个问题，因为发布的就是编译好的成品：

| 平台 | App 拿到的是什么 | App 打包时要重新编译图标库吗 |
|---|---|---|
| Android | Maven Central 的 `com.citypulso:pulsoicon-compose`（AAR） | 不用 |
| 网页 | npm 的 `pulsoicon-*`（编译好的 JS） | 不用 |
| iOS / macOS | GitHub 上的 Swift **源码** | **每次都要** |

## 目标

发布时编译一次，做成 **XCFramework**（苹果端的成品格式，相当于 AAR），放到 GitHub Release；SwiftPM 直接下载它。

- 使用方只改版本号，写法不变：`.package(url: …, exact: "<新版本>")`、`import PulsoIcon`。
- 只有图标库发新版时才重新编译。

## 做法

1. **写一个打包脚本**（例如 `scripts/xcframework.sh`，在 Mac 上跑）：
   - 给每个平台各做一次 Release archive：iOS 真机、iOS 模拟器、macOS（arm64 + x86_64）。
   - 用 `xcodebuild -create-xcframework` 合成一个 `PulsoIcon.xcframework`，压成 zip。
   - 用 `swift package compute-checksum PulsoIcon.xcframework.zip` 算校验值。
2. **发布用的 `Package.swift` 改成二进制目标**：

   ```swift
   .binaryTarget(
       name: "PulsoIcon",
       url: "https://github.com/CityPulso/PulsoIcon-Package/releases/download/<版本>/PulsoIcon.xcframework.zip",
       checksum: "<上一步算出的值>"
   )
   ```

3. **改 `.github/workflows/ci.yml` 的 `release-tag`**。现在它只在 Ubuntu 上给 `main` 打标签，要改成在 macOS 上按这个顺序做：
   1. 编译 XCFramework，算校验值；
   2. 写好二进制版的 `Package.swift`，单独做一个提交，标签打在这个提交上；
   3. 推送标签，用这个标签建 GitHub Release，上传 zip。

   `main` 上的 `Package.swift` 保持源码版：Linux 上的 `swift test` 用不了 XCFramework，开发图标库时也需要源码。
4. **版本号**：改根目录 `package.json` 的版本，照现在的流程发布，所有平台同一个版本号。已经发布的 7.0.0 不要改，要发新版本。

## 要注意的地方

- **模块名和类型名都叫 `PulsoIcon`。** 打开 `BUILD_LIBRARY_FOR_DISTRIBUTION=YES`（换 Xcode 版本后仍能用，需要它）会生成 `.swiftinterface`，里面的 `PulsoIcon.XXX` 可能被当成类型 `PulsoIcon` 里的成员，使用方就编译不过。这是 Swift 的已知问题，先用一个小工程试通再往下做。
- **依赖 `SVGPath`。** 它只在 `PulsoIconView.swift` 里用，没有出现在公开接口里。要写成 `internal import SVGPath`，并把它编进 XCFramework，否则使用方会报找不到模块。
- **静态还是动态。** SwiftPM 的库默认是静态的，直接 archive 不一定能得到 `.framework`，可能要给产品加 `type: .dynamic`，或者自己把 `.swiftmodule` 放进去。动态库会整个带进 App，要对比改之前和之后的 App 大小。
- **平台不能少。** `Package.swift` 现在声明了 iOS、macOS、tvOS、watchOS、visionOS。要么都编进去，要么明确去掉不支持的；少了哪个，用它的人就装不上。
- **签名。** XCFramework 最好用 `codesign` 签名，Xcode 会检查它的来源有没有变。

## 做完怎么验收

1. 新建一个空的 iOS App 和 macOS App，只加这个包的新版本：模拟器、真机、Mac 的 Debug 和 Release 都能编译，图标能显示，动画能播。
2. 打包日志里不再出现编译 PulsoIcon 的 `swift-frontend`（`-module-name PulsoIcon`）。
3. 记下改之前和之后的打包时间、App 大小。
4. CI 上 npm、Maven、Linux 的 `swift test` 照样通过。

之后，使用方（`CityPulso-IOS` 和 `CityPulso-MacOS` 的 `PulsoKit/Package.swift`）把 `exact: "7.0.0"` 改成新版本就行。
