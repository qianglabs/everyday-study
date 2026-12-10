# Sayday 仓库指南

## 项目与优先级

本仓库 `everyday-study` 用于开发 Sayday 英语学习 App，采用 **uni-app x + Vue 3 + Vapor + bytecode**，以 `manifest.json` 实际配置为准，不套用传统 uni-app 或 VDOM 实现。

规则优先级：用户当前要求 > 当前代码与已确认契约 > 本文件与技术规范 > 业务规划。文档规划不代表已经实现。

开始任务先读 [docs/conclusion.md](docs/conclusion.md)，再通过 [docs/README.md](docs/README.md) 定位相关分册。架构见 [docs/architecture.md](docs/architecture.md)，技术规范见 [docs/uniapp-x-vapor-rules.md](docs/uniapp-x-vapor-rules.md)。

## 用户编码习惯

- 业务默认使用 **TypeScript**：页面、组件为 `.uvue`，采用 `<script setup lang="ts">`；逻辑、类型、工具和接口文件默认 `.ts`。业务只有用户主动提出时才使用 UTS，不得自行新增 `.uts` 或迁移语言。已授权的 Rice UI 例外：库内组件和页面显式使用 `<script setup lang="uts">`，已有 `.uts` 保留，WXS 标签保持原语言。遇到其他平台能力限制先说明。
- 公共组件统一放 `components/`，目录为 PascalCase，主文件为 `index.uvue`，例如 `components/AudioPlayer/index.uvue`；目录名不用连字符。
- 公共响应式逻辑统一放根目录 `composables/`，文件名为 `useXxx.ts`。不并行建立 `hooks/` 或 `common/` 存放相同职责。
- 单次简单逻辑和页面私有状态留在页面。复杂独立页面逻辑可放功能目录内 `composables/`；仅单页使用的复杂组件可放功能目录内 `components/`。不机械拆分静态区块和普通表单。
- 样式默认 **SCSS**：页面、组件采用 `<style scoped lang="scss">`，使用 `&__元素`、`&--状态` 嵌套，允许 `&__title { &__text { ... } }`，编译后保持独立 class。
- 允许复用已定义、已导入的 mixin 和平台条件编译；不假设 Rice UI 内部 mixin 可全局使用。不依赖后代选择器、样式穿透或父容器文字样式继承。

## 目录职责与 Rice UI

| 目录 | 职责 |
| --- | --- |
| `pages/` | 路由、页面生命周期、页面状态与视图编排 |
| `components/` | 公共业务组件，明确 props/events |
| `composables/` | 可复用的响应式状态、请求协调、媒体与交互逻辑 |
| `utils/` | 无响应式状态的纯工具；HTTP 接入时统一请求入口为 `utils/request.ts` |
| `api/`（按需创建） | 领域接口、请求与响应类型，页面不散写接口 |
| `config/`、`types/`（按需创建） | 环境配置、跨模块业务类型 |
| `static/`、`styles/`（后者按需创建） | 静态资源、全局 SCSS 变量和 mixin |
| `uni_modules/` | 第三方模块，已导入 Rice UI 1.2.1 |
| `docs/` | 设计、架构、功能、交互、验证与复盘 |

Rice UI 1.2.1 已导入。先检查实际版本、公开 API、示例和目标平台支持，再复用基础组件。不编造组件名、属性、事件；不自建整套基础 UI；不建立只转发 props 的无职责包装。编译边界与更新核对见 [docs/rice-ui-integration.md](docs/rice-ui-integration.md)。项目默认语言保持 ts，不为了组件库改为全局 uts。

首页入口固定为 `pages/main/index.uvue`，底部导航统一复用 `components/AppTabBar/index.uvue`。iOS 选中背景使用单个定位的 `glass-effect-view`，Android 使用半透明背景与 `backdrop-filter: blur(...)` 磨砂效果；选中容器跟随 active 定位，图标与文字置于上层。平台组件使用条件编译，不向其他平台输出 iOS 组件。

Rice UI 基础样式在 Web 的 main.ts、其他平台的 App.uvue 接入，随后加载 `styles/theme.scss`。Sayday 颜色与阴影放 `styles/tokens.scss`，保留用户的 SCSS 嵌套习惯；主题通过公开变量覆盖，不修改组件库样式。首页实现边界见 [docs/homepage.md](docs/homepage.md)。

除用户明确授权的适配外，除非调用链、日志或最小复现证实第三方模块自身漏洞，否则不修改 `uni_modules/`。本次仅授权 Rice UI 脚本语言声明适配，不延伸为其他库逻辑或样式修改。确需漏洞修复时先说明证据、调用方与跨平台风险，再做最小修改。

## 实现规则

- 视觉以 [V4 设计图](docs/design/sayday-ui-design-v4.png) 为基准，交互参考 [V4 原型](docs/design/sayday-ui-prototype-v4.html)。编号映射与演示缺口见功能和交互分册。
- 保留设计内容层级、间距、字号、颜色、资源与操作位置；不自行增加区块或重新编排。HTML 浏览器实现不能直接复制到 App。
- 先检索现有组件与逻辑，再最小修改。只有稳定重复、需要独立状态或能降低调用方复杂度时封装，不创建单次无职责包装。
- 使用 Composition API；对象模型使用模块级具名 `type`，嵌套对象、容器泛型与函数参数返回值中的对象也须具名。禁止匿名对象类型、`any` 或连续断言掩盖问题。
- 运行期字符串配置使用 `Map<string, XxxConfig>` 或显式分支，不把普通对象强制断言成字典动态取值；简单固定映射优先具名对象。
- 使用 `onLoad/onShow/onHide/onUnload` 等页面生命周期，不用 `onMounted` 替代；释放计时器、监听、播放与录音资源。
- 异步功能明确 loading、empty、error、success 状态，处理重复提交、请求乱序和卸载回写。禁止空 catch；只复位 loading 使用 finally，只有实际恢复、降级或错误转换时捕获错误。
- 后端契约尚未提供。接入前确认端点、参数、字段、可空性与错误语义，不把原型或规划模型当作响应，不编造字段别名或猜测兜底链，不用 JSON 序列化克隆进行保险转换。
- `uniCloud-aliyun/` 与已有 uni-id 模块不代表登录、业务云函数或数据表已完成。

## 样式与平台

修改 CSS/SCSS 前核对 DCloud 当前官方文档中对应属性、值和组件在实际 HBuilderX 版本及 App + Vapor 下的支持。SCSS 不扩大平台兼容范围，详细限制见技术规范。

使用语义 class、Flex、明确 px 字号和圆角；不用 UnoCSS/Tailwind、DOM/CSSOM、浏览器布局技巧、`plus.*`、`!important`、超大层级或任意延时掩盖问题。用户 BEM 示例约定组织方式，其中的层级值和 mixin 不自动成为业务默认值。

## 工作与验证

1. 读文档并检查 Git 工作区，保留用户改动；区分已实现、设计展示、建议和待确认项。
2. 明确复用项、文件和状态归属；接口与平台能力先确认契约和支持范围。
3. 最小修改，不改无关页面、依赖、生成物或第三方模块。
4. 使用实际存在的格式配置，仅格式化本次文件。当前没有根 `.prettierrc`、`package.json` 或 CLI 检查脚本，不虚构 pnpm 安装、测试与构建命令；后续新增后按实际配置执行。
5. 检查 diff、链接、类型、竞态、生命周期与样式。按用户要求，编写结束默认不执行构建验证，也不自动启动 HBuilder 运行；仅在用户明确要求时执行，并记录真实结果。
6. 原生、媒体、权限及平台敏感样式的真机验证点在报告中列明，等待用户实际运行；Web 成功不能代表 App 成功。不能运行时如实说明。

禁止手改或提交 `unpackage/`。临时验证脚本和产物执行后立即清理，仅清理本次自己创建的文件。

用户明确不满意并要求继续修正时，根因确认且修正完成后再追加 `docs/conclusion.md`，记录任务、表现、根因、处理、预防与验证；普通新增需求不记为事故。

完成报告说明修改文件、行为或约定变化、设计行为保留与替代、实际检查及待验证项。无 Git 元数据或无法运行时明确说明，不编造统计和测试结果。
