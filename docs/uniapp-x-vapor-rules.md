# TypeScript、SCSS 与 Vapor 技术规范

## 语言和类型

业务默认 **TypeScript**：`.uvue` 用 `<script setup lang="ts">`，逻辑、接口、类型、工具用 `.ts`。业务只有用户主动提出时使用 UTS；遇到平台限制先说明，不自行新增 `.uts` 插件。bytecode 是渲染目标，不是迁移业务语言的理由。

Rice UI 是用户已授权的第三方库例外：其组件和页面显式使用 `<script setup lang="uts">`，保留原有 `.uts` 与 WXS。项目 `vapor-default-script-lang` 保持 ts，不把库内 UTS 写法扩散到业务。详见 [Rice UI 接入说明](rice-ui-integration.md)。

只用 Composition API，不用 Options API、mixin 和 this.xxx。对象先声明模块级具名 type，嵌套对象、参数返回值和容器泛型中的对象也须具名，按 XxxParams/Response/Data/Item/State/Form 表达语义。禁止 any、匿名对象类型和连续断言。接口和 SDK 支持以当前编译器实际验证为准。

运行期动态配置用 `Map<string, XxxConfig>` 或显式分支，固定映射可用具名对象。不强制断言普通对象为动态字典；API 类型基于真实契约，不用 JSON 序列化克隆进行保险转换。

## SCSS 编写习惯

默认 `<style scoped lang="scss">`，共享变量与 mixin 用 `.scss`。遵循用户示例的 BEM 嵌套，允许多层元素与状态：

```scss
.learning-card {
    &--disabled {
        opacity: 0.5;
    }

    &__title {
        &__text {
            font-size: 15px;
        }
    }
}
```

此为组织方式示例，未新增运行时样式。生成 `.learning-card--disabled` 和 `.learning-card__title__text`，模板写完整 class。多层 `&__` 仍是独立类，禁止 SCSS 生成 `.parent .child`、`.parent > .child` 等组合选择器。

`@include` 只调用已定义并可访问的 mixin。业务共享 mixin 按需放 styles；Rice UI 的 common、hairline-bottom 等不默认视为全局 API。平台差异允许使用 `/* #ifdef APP */`、`/* #ifndef APP */` 等实际支持的条件编译，分别核对编译结果。用户示例中的 z-index: 999 不作为业务通用层级复制。

不用样式穿透、伪元素、结构选择器或父容器文字继承；每个需要样式的节点有语义 class。SCSS 不扩大 CSS 平台支持范围。当前不用 UnoCSS/Tailwind，不引入对应配置、插件、依赖或工具类。

## 沿用的 App 样式约束

以下是仓库保守规则；每次实际修改 CSS/SCSS 前仍须核对 DCloud 当前官方文档、HBuilderX 版本和 App + Vapor 支持，本文不是所有平台均已验证的兼容表。

- 优先 Flex，不默认用 Grid、DOM 或浏览器布局技巧。
- 装饰位图用真实 image 节点配合定位，不用 background-image URL；渐变仅用已确认支持的能力。
- min-height 不用百分比；height/min-height/max-height 不用 vh/vw。根容器优先百分比高度或 Flex，其余用受支持的 px/rpx/auto。
- 不用 calc 叠加安全区或 env(safe-area-inset-bottom)；固定间距用明确单位，额外底部距离用独立节点 `height: var(--uni-safe-area-inset-bottom)`，核验实际平台。
- 字号、圆角使用明确 px，圆形用 999px，不机械换成普通固定半径。
- scroll-view 明确 direction="horizontal" 或 direction="vertical"，不用 scroll-x/scroll-y；横向直接内容容器显式 display: flex、flex-direction: row。
- 不用 !important、任意延时或过大层级掩盖结构问题；复杂层叠、动画和媒体覆盖单独真机验证。

核对入口：[uni-app x 文档](https://doc.dcloud.net.cn/uni-app-x/)、[CSS 文档](https://doc.dcloud.net.cn/uni-app-x/css/)。这是后续核对入口，本轮未进行样式实现和兼容性运行测试。

## 平台与资源

页面用 onLoad/onShow/onHide/onUnload，组件和 composable 明确资源责任。共享 App 代码不用 window/document、DOM/CSSOM、浏览器 Audio/AudioContext、getUserMedia 或 plus.*；原型中的这些写法只说明交互目的。

优先核对受支持的 uni.* 播放、录音、存储和权限 API；不足先说明，不自动转为 UTS。处理拒绝、失败、后台、卸载和晚到回调，释放监听与计时器，协调录音和播放互斥。

API 放 api，页面不散写 URL；HTTP 统一 utils/request.ts，云调用按确认方案隔离。不编造端点、别名、评分或同步承诺。catch 必须有恢复、降级或转换，只有日志不算处理，仅复位状态用 finally。

## 验证

当前无根包管理脚本和格式配置，使用现有工具做最小静态检查，不虚构命令或为了形式通过创建测试。后续配置存在时只格式化修改文件。按用户要求，编写结束默认不执行构建验证或自动启动运行。用户明确要求运行时才使用 HBuilder，并记录真实环境和结果，Web 不替代 App。

初次整理建立文档，随后为 Rice UI 的 65 个组件与页面补齐 UTS。当前已接入项目侧基础样式和主题，首页与自定义 TabBar 使用 TS、SCSS 嵌套。iOS 选中容器用条件编译的 glass-effect-view，Android 磨砂用 backdrop-filter；相关支持已查官方当前文档，真机效果尚待用户运行确认。本轮未改 manifest 或第三方样式。
