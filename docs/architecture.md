# 项目架构与编码约定

## 当前工程

| 项目 | 实际情况 |
| --- | --- |
| 配置 | `manifest.json` 启用 Vue 3、Vapor、bytecode，默认脚本语言 ts |
| 入口 | `main.ts` 通过 `createSSRApp(App)` 创建应用，未接入状态库 |
| 应用 | `App.uvue` 为默认生命周期与退出提示，未接入业务启动逻辑 |
| 页面 | `pages/main/index.uvue` 为今日首页并位于启动路由首项；保留 Rice UI 两个弹层页 |
| 公共目录 | `components/AppTabBar/` 为公共底部导航，composables、utils 暂为空 |
| UI | 已有 `uni-config-center`、`uni-id-common` 与 Rice UI 1.2.1；Rice UI 的 63 个组件、2 个页面已显式声明 UTS |
| 云服务 | 有 `uniCloud-aliyun/database/JQL查询.jql`，无已实现业务云函数和表结构契约 |
| 样式 | `styles/tokens.scss` 定义 Sayday 色彩阴影；`styles/theme.scss` 覆盖 Rice UI 公开浅色变量 |
| 工具链 | 无根 package.json、格式配置与项目 CLI 脚本；本机检测到 HBuilderX 5.38，按用户要求默认不做构建验证 |

尚无登录、请求层、课程数据、持久化、Pinia 或真实录音实现。manifest 中的平台占位不代表所有平台均已验证。

首页显示设计样例，不代表已有课程服务。主题通过 main.ts 中公开的 `setTheme('light')` 初始化；Web 在 main.ts 导入基础样式与主题，非 Web 在 App.uvue 中导入。自定义 TabBar 的 iOS 液态玻璃、Android 磨砂和安全区约定见 [首页说明](homepage.md)。

## 目标目录与数据流

业务默认 TypeScript，仅用户主动提出时使用 UTS。已授权的 Rice UI 库内组件与页面显式使用 UTS，不改变业务语言。按实际需要建立以下目录，不提前生成空框架。

```text
pages/                路由、页面生命周期和编排
components/           公共业务组件：PascalCase/index.uvue
composables/          公共响应式逻辑：useXxx.ts
types/                跨模块业务类型：*.ts
api/                  领域接口与接口专用类型：*.ts
utils/                纯工具、后续统一 HTTP 请求入口：*.ts
config/               环境与稳定业务配置：*.ts
styles/               公共变量、mixin：*.scss
static/               图标、插画等运行资源
uni_modules/          已导入的 Rice UI 与已有模块
docs/                 设计和开发依据
```

建议调用链：页面接入生命周期 → composable 管理交互状态 → API/本地存储边界提供数据 → 组件通过 props 展示并发出事件。纯计算与格式化放 utils，页面私有简单逻辑留在页面。复杂且独立的私有组件或逻辑可放功能目录内 components/composables，公共能力始终归根目录。

## 公共组件候选

下表是业务职责候选，不是 Rice UI 组件名，也不要求立即创建。基础按钮、弹层、单选与表单先检查 Rice UI 实际能力，直接复用；普通标题、简单列表和静态区块写在页面。

| 候选 | 复用位置与职责 | 边界 |
| --- | --- | --- |
| `LearningHeader` | 学习页标题、返回、步骤进度 | 不决定下一步 |
| `CourseHero` | 今日、地图、详情的课程视觉和操作 | 不自行读取课程数据 |
| `AnswerOptions` | 语法、听力、阅读单选及结果标记 | 不自行判题和请求 |
| `AudioPlayer` | 播放、波形、进度拖动、速度 UI | 播放生命周期交给公共逻辑 |
| `RecorderPanel` | 录音、时长、回听、失败 UI | 不虚构评分或保存成功 |
| `AppTabBar`（已实现） | 用户指定的自定义四栏底部导航，active 驱动选中容器定位 | 组件发出 select，业务页处理入口；iOS 玻璃 / Android 磨砂 |

## 公共逻辑候选

| 文件 | 职责 | 状态归属 |
| --- | --- | --- |
| `useStudyPreferences.ts` | 场景、水平、每日目标、首次设置标记 | 跨页共享，按确认方案持久化 |
| `useLearningSession.ts` | 课程步骤、作答、恢复点、完成状态 | 同一会话共享，不因多次调用生成互不相干的副本 |
| `useAudioPlayer.ts` | 播放、暂停、进度、倍速、失败与释放 | 活跃播放器，离页清理 |
| `useRecorder.ts` | 权限、录音、文件、回听、释放 | 录音会话，协调与播放互斥 |
| `useReviewQueue.ts` | 到期项、重练、完成状态 | 排程规则确认后实现 |
| `useFavorites.ts` | 词句收藏及保存 | 有真实数据方案后实现 |

不提前引入 Pinia。可先用具名模块内共享响应式状态与显式更新函数，业务需要时再说明状态库选择。每个 composable 明确状态范围、初始化和清理责任；页面 loading、弹窗开关不全部放全局。

领域模型候选：`StudyPreferencesData`、`CourseItem`、`LessonStepItem`、`LearningSessionState`、`AnswerResultData`、`ReviewItem`、`RecordingItem`。这些是前端概念，不是后端契约。录音显示元数据和文件分离，临时路径不代表永久保存。

## Rice UI 与 SCSS

Rice UI 1.2.1 已由用户导入。库内 63 个组件与 2 个弹层页面的脚本已补 `<script setup lang="uts">`；4 个 WXS 标签和所有 `.uts` 文件保持原样。业务继续 TS，manifest 默认脚本语言保持 ts。首页通过公开 props 使用 rice-button、rice-progress、rice-icon；基础样式与主题在项目侧接入，未修改库内逻辑和样式。

后续使用前仍须核对实际公开 API、主题和目标平台支持；显式 UTS 不代表全部控件已经完成运行验证。接入、升级和验证细节见 [Rice UI 接入说明](rice-ui-integration.md)。

业务样式使用 SCSS 和 BEM 嵌套：`&__title { &__text { ... } }` 对应 `.xxx__title__text`，`&--disabled` 对应状态类，模板明确写完整 class。共享 mixin 按实际重复需要放 styles，不复制 Rice UI 内部实现。规范详见 [技术分册](uniapp-x-vapor-rules.md)。

## 实施前置条件

先确认 HBuilderX 版本、首发平台和设备范围。后端选择 HTTP 或 uniCloud 尚待确认：HTTP 统一从 `utils/request.ts` 发起，页面不调用 uni.request；云调用同样由 api 隔离，不强行包装成虚构 HTTP 端点。

PNG 是整版设计，不是可直接使用的素材集合；咖啡杯、徽章、图标和字体需提供独立资源及授权。HTML 音频仅为示例，生产内容来源另行确认。
