# Sayday 开发文档

本目录结合 V4 设计图、HTML 原型与当前工程，为后续开发建立依据。Rice UI 已导入并接入基础样式和浅色主题，今日首页在 `pages/main/index.uvue` 实现，学习数据仍为设计样例。

| 文档 | 用途 |
| --- | --- |
| [architecture.md](architecture.md) | 工程现状、目标目录、公共组件与逻辑职责、Rice UI 边界 |
| [feature-plan.md](feature-plan.md) | 15 个关键画面映射、功能拆分、交付顺序与待确认项 |
| [interaction-design.md](interaction-design.md) | 原型实际行为、学习流程、交互状态与验收场景 |
| [uniapp-x-vapor-rules.md](uniapp-x-vapor-rules.md) | TypeScript、SCSS、Vapor 与平台约束 |
| [rice-ui-integration.md](rice-ui-integration.md) | Rice UI 的 UTS 编译边界、适配范围、升级与验证 |
| [homepage.md](homepage.md) | 今日首页、主题资源、自定义 TabBar 及平台差异 |
| [conclusion.md](conclusion.md) | 经确认的问题复盘，开发前先读 |
| [../AGENTS.md](../AGENTS.md) | 精简后的仓库执行规则 |

设计依据：[sayday-ui-design-v4.png](design/sayday-ui-design-v4.png)、[sayday-ui-prototype-v4.html](design/sayday-ui-prototype-v4.html)。PNG 用于视觉对齐，HTML 用于理解交互，不作为 App 源码。

阅读口径：**现状**指仓库事实，**原型**指可追踪的 HTML 结构和事件，**建议**指后续方案，**待确认**指尚无依据的事项。目标路由、组件、composable 和类型均为规划，除非明确注明已实现。

当前没有后端契约，不建立虚假的 `api-map.md`。接口确认后按领域补齐；设计更新时同步核对功能、交互与验收条件。
