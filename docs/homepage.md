# 今日首页与主题接入

## 文件与范围

首页入口为 `pages/main/index.uvue`，作为 pages.json 第一个页面，使用自定义导航，保留 Rice UI 两个弹层路由。首页业务使用 TypeScript，页面及公共组件为 `<script setup lang="ts">`，样式采用 SCSS、`&__元素`、`&--状态` 嵌套，生成独立 class。

| 文件 | 职责 |
| --- | --- |
| `main.ts` | 初始化 Rice UI 浅色主题，Web 基础样式及主题导入 |
| `App.uvue` | 非 Web 基础样式及主题导入，保留原有应用生命周期 |
| `styles/tokens.scss` | Sayday 蓝、画布、文字、边线与阴影 |
| `styles/theme.scss` | 覆盖 Rice UI 公开浅色变量 |
| `pages/main/index.uvue` | 品牌、欢迎语、课程、目标、复习及入口反馈 |
| `components/AppTabBar/index.uvue` | 四栏导航、选中背景定位和平台材质 |
| `components/AppTabBar/types.ts` | today/courses/review/profile 的共享选项类型 |
| `static/sayday/` | 原型咖啡杯、品牌及底栏图标的本地资源 |

只实现今日首页与导航组件，不提前创建其他业务页面。未改 Rice UI 内部逻辑、样式、语言声明或 manifest 默认 TS 配置。

## 视觉与数据

按 V4 图 01、HTML screen 02 保留品牌与头像、今天学英语、咖啡店点单继续入口、今日目标、复习卡和四栏导航的顺序。课程用蓝色渐变、真实 image 装饰和轻量圆环，避免 App 不支持的 URL 背景。咖啡杯直接解码 HTML 内嵌 WebP，图标提取自原型 SVG，选中与未选中颜色固定在独立资源中；未引入远程图片或图标依赖。

当前按设计展示 A1 旅行与日常、已学 6/10 分钟（60%）、8 项待复习和约 3 分钟，均为代码注释明确标记的样例，不代表已接后端或真实用户统计，不写入持久化。装饰图加载失败时隐藏图片，课程文字和按钮仍可使用。

继续学习、复习、头像和尚未实现的课程/复习/我的 Tab 提示对应内容即将开放，不跳转未注册页面，不伪造完成或切换成功；今日保持选中。后续实现对应页面时替换入口处理。没有稳定的公共业务状态或请求流程，因此本轮不创建只转发单次操作的 composable。

## 自定义 TabBar

组件受控属性 `active: AppTabKey`，事件 `select(key)`。页面负责选择或导航，组件负责材质、布局、图标和文字。单个选中容器在 position: relative 的四等分轨道中绝对定位，left 随 active 改变，宽度 25%；选中背景处于图标文字下层，未使用固定屏幕尺寸、延时或巨大 z-index。

- **iOS App**：仅 APP-IOS 分支渲染 glass-effect-view，regular、interactive 与浅蓝 tint；iOS 26+ 为系统液态玻璃，低于 26 系统降级毛玻璃。
- **Android App**：透明白底栏及浅蓝选中层通过 backdrop-filter: blur 实现磨砂；未借用不支持 Android 的 glass-effect-view。
- **Web**：使用相同的 CSS 磨砂表达，浏览器不支持滤镜时保留半透明背景与选中边框。
- **其他平台**：保留半透明选中背景，不把原生玻璃组件输出到不支持的平台。

底栏在页面内悬浮，滚动内容可经过其后方供材质采样；内容末尾有底栏留白，顶部和底部使用独立安全区节点。小屏可滚动，不依赖 vh、env 或 calc 叠加安全区。

官方依据：[glass-effect-view](https://doc.dcloud.net.cn/uni-app-x/component/glass-effect-view.html)、[backdrop-filter](https://doc.dcloud.net.cn/uni-app-x/css/backdrop-filter.html)、[样式隔离](https://doc.dcloud.net.cn/uni-app-x/css/common/style-isolation.html)、[image 格式](https://doc.dcloud.net.cn/uni-app-x/component/image.html)。glass-effect-view 与 App Vapor backdrop-filter 均标注 HBuilderX 5.25+；本机检测到 HBuilderX 5.38。组件版本支持不代表所有目标设备都已通过测试，自定义导航也不具有原生 UITabBar 的左右滑动 item 动效。

## 实际检查与验证边界

按用户要求不在编写结束执行构建验证。此前已发起的 HBuilder CLI 尝试没有取得成功结果，收到要求后已停止；不据此声称编译通过。实际只核对源码声明、资源引用、主题变量及导入顺序、路由、SCSS 独立类、文档链接，并使用本机已有 Prettier 格式化本次文件，没有新增依赖或临时验证脚本。

仍待用户实际运行确认：iOS 26 液态玻璃、旧 iOS 毛玻璃、Android 模糊采样及点击层级、横竖屏与安全区、小屏滚动、SVG/WebP 和品牌衬线字体的设备差异，以及 TS 向 Rice UI UTS 组件传递 customStyle。品牌使用系统 serif，尚未接独立品牌字体。
