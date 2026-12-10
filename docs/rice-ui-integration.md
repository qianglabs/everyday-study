# Rice UI 接入与编译边界

## 当前状态

用户已导入 `uni_modules/rice-ui`，版本为 1.2.1，包声明 `engines.uni-app-x: ^5.03`。该声明不等同于当前 TS/UTS 分离编译策略的最低版本；实际 HBuilderX 版本仍待记录。

`pages.json` 保留 `uni_modules/rice-ui/pages/action-sheet/action-sheet` 和 `uni_modules/rice-ui/pages/dialog/dialog`，启动页为 `pages/main/index`。基础样式和 Sayday 浅色主题已接入：Web 在 main.ts 导入基础 CSS、再导入 styles/theme.scss；非 Web 在 App.uvue 的 SCSS 中按同一顺序导入。main.ts 调用公开的 `setTheme('light')`，与 V4 浅色稿一致，本轮不新增暗色切换。

styles/tokens.scss 是业务色彩与阴影来源，theme.scss 只覆盖 Rice UI 已公开的浅色变量。组件自行挂载的 rice-theme-light 类与 Web 根主题类采用同一组变量；不通过 deep 或内部选择器改库样式。首页实际复用 rice-button、rice-progress、rice-icon，详情见 [首页说明](homepage.md)。

## 为什么显式声明 UTS

项目 manifest 设置 `vapor-default-script-lang: ts`。导入的 Rice UI 组件、弹层页使用未声明语言的 `<script setup>`，内部依赖 `.uts` 类型和工具，按钮、徽标、操作菜单等还直接使用 `UTSJSONObject`。显式补 UTS 可避免这些脚本继承项目 TS 默认值。

[DCloud script lang 文档](https://doc.dcloud.net.cn/uni-app-x/vue/index.html#lang)说明 HBuilderX 5.31+ 的 TS、JS、UTS 按独立策略编译，未声明 lang 时采用 manifest 默认值。UTS 提供的运行时对象和类型处理与 TS 不完全相同。该适配基于官方当前策略，实际编译仍需在项目使用的 HBuilderX 版本上验证。

| 范围 | 编译语言约定 |
| --- | --- |
| 项目 manifest | 保持 `vapor-default-script-lang: ts` |
| 业务页面与公共组件 | `<script setup lang="ts">` |
| 业务逻辑、类型、工具和 API | `.ts`，只有用户主动要求时才用 UTS |
| Rice UI 的 `.uvue` 组件与页面 | `<script setup lang="uts">` |
| Rice UI 的 `.uts` | 保留文件扩展名和实现 |
| Rice UI 的小程序 WXS 标签 | 保留 `lang="wxs"`、module、src 和条件编译 |

不需要为此次声明适配修改 Rice UI 的 package.json 插件类型、manifest 全局语言或业务入口后缀；普通 UI 组件不因此改造成 utssdk 原生插件。TS 业务使用组件时仍需遵守其实际 props/events 契约，跨语言参数和 API 调用须实际验证。

## 本次最小修改

- `uni_modules/rice-ui/components/`：63 个 `.uvue` 文件各补一处 lang。
- `uni_modules/rice-ui/pages/`：action-sheet、dialog 两个 `.uvue` 文件各补一处 lang。
- 合计 65 处 `<script setup>` 改为 `<script setup lang="uts">`。
- float-fab 与 swipe-actions-item 中合计 4 个 WXS 标签保持原样。

此次为用户明确授权的编译声明适配；不改组件逻辑、模板、SCSS、工具、导出、类型、已有 `.uts` 或插件元数据。不重排第三方源码格式，保留原有编码和换行。项目无根格式配置，此次没有引入格式化依赖。

## 验证与后续检查

已执行源码静态检查：65 个 `.uvue` 的实际 setup 标签均显式为 UTS；所有库文件与修改前逐一比较，差异仅为目标声明；WXS 和非目标文件保持字节一致；业务与 manifest/pages/main 等配置文件也核对未被本次修改。

未取得 HBuilder 编译成功或设备运行结果；本机检测到 HBuilderX 5.38。本轮曾尝试 CLI 编译，用户要求不做构建验证后停止，后续默认仅做静态检查。用户运行时仍需确认 TS 页面调用 Rice UI、嵌套组件、弹层打开关闭、跨语言自定义样式和回调，以及目标小程序 WXS 行为。Web 结果不代替 App。

升级或重新导入 Rice UI 后重新扫描组件及页面的实际 script 标签，确认新增文件的语言和已有显式声明。只给 UTS 脚本补语言，不覆盖 WXS 或其他明确语言；核对新版本若已显式声明则保留上游实现。检查 pages_init 路由变化和公开 API，避免升级覆盖适配或将变更扩散至业务。
