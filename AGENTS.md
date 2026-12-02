# JE Labs Demo

本文件适用于整个仓库。JE Labs 是以产品为入口的纯前端演示。浏览者发现产品和讨论，创作者查看贡献与合作机会，品牌方了解谁在讨论自己的产品。

## 开始修改前

- 功能、样例数值和时间窗口参考 [Demo PRD](https://docs.google.com/document/d/1TWVOlISiL_ZZtE-kmWA3ScIR_e7f5jXo8HsaCKHskKI/edit)。目录规模、身份入口和演示提示的位置按本文记录的最新约定执行。
- 视觉规范见 [DESIGN.md](DESIGN.md)。`design/scroll-study` 仅供查阅初版阅读小样。

## 视觉与文案

- 英文 UI 使用 Geist、浅色画布、白色面板、深墨文字、墨绿强调色和 Lucide 线性图标。桌面使用固定侧栏，手机使用导航抽屉，页面整体避免横向溢出。
- Explore、Opportunities、Your Workspace 是同级导航分组。统一组标题和子项的字色、字体、间距，当前入口右侧显示蓝点。
- **Demo、Mock data 和虚构数据说明集中在桌面侧栏及手机导航抽屉。** 手机顶栏使用 Marketing Tools。主内容、顶部身份菜单、页脚、表单、弹窗、页面标题、图片替代文本和无障碍标签都遵循这一文案约定。
- 就地保留影响判断的信息，包括来源、合作关系、统计窗口与分母、未来快照日期、是否只读、申请的会话范围，以及奖励的估算、待结算和未支付状态。
- 跨页面导航使用约半秒的轻量内容转场，遵循 reduced-motion。切换同页标签时保持滚动位置。观点深链接应打开 Discussion、清除阻碍定位的筛选并聚焦目标。保留原生滚动、键盘焦点以及 Escape 和外部点击关闭菜单或弹窗的交互。

## 目录与跨页数据

- Discover 默认 Productivity。Productivity、AI、Finance **各有 10 个产品和 10 位公开创作者**。三个领域共用搜索、筛选、排序和详情组件。目录档案数量与可切换身份数量分别管理。
- [lib/data.ts](lib/data.ts) 是固定数据源。产品、创作者、观点、作品、任务和活动通过稳定 ID 关联。目录、详情和工作区复用同一条记录的作者、点赞数、合作关系、状态和奖励。产品图与头像按 ID 从 `public/art/products` 和 `public/art/people` 读取，列表用缩略图，详情可放大。
- 产品详情使用 Overview、Discussion、Mindshare、Opportunities。Overview 按点赞数显示最多三条观点，数量不足时按实际条数展示。产品和创作者的观点列表支持按时间或点赞数倒序排列。
- 每个领域的周 Mindshare 固定比较 **3 款基准产品**。三条趋势线共用 0–100% 坐标和当日分母。其余 7 款展示讨论量、独立作者数及本周未纳入基准的说明。Discover 按 Mindshare 排序时，基准产品在前，其余按 Trending 顺序展示。
- 创作者详情分为 Product viewpoints 和 Platform contributions。外部影响力按同领域排名，Smart Followers 指该领域 Inner Circle 中的粉丝。平台贡献展示具体合格作品、合作产品和任务进度，作品支持按产品筛选。有外部观点但无平台贡献的创作者仍可查看档案，并显示相应空态。
- 内部保留 `MOCK-*` 来源引用。界面使用只读来源详情、Viewpoint ID 或 Work ID，不将这些引用包装成真实社媒原帖、视频或外链。

## 身份与业务操作

- 身份菜单仅有 Visitor、Luna Chen、Nova Labs。Discover、Creators 和 Opportunities 对所有身份开放。
- **My Hub 和 My products 的导航入口对三种身份都可见。** 只有 Luna 能查看 My Hub 私有内容，只有 Nova Labs 能查看 My products 品牌数据。其他身份进入时在原页提示并提供切换按钮。品牌产品链接到共用产品详情。写观点和填写报名表仅限 Luna，失去权限时回到 Discover。
- 只有 Luna 保存 Nova 大使申请会新增业务记录。按用户 ID 与计划 ID 在前端内存中去重，列表、计划详情与 My Hub 同步显示待审核。切换身份保留，刷新清空。按钮使用 Save application，说明仅保存于当前会话，不发送给品牌。历史合作、履约和奖励单独读取。
- 观点编辑器允许临时输入，发布禁用，离开丢弃。UGC 作品、审核和奖励均只读。项目无需认证、业务 API、数据库、持久化存储或支付。

## 验收相关改动

- **目录与观点**：切换三个领域，核对产品和创作者各 10 条。沿 Finance → Nova Wallet → 具体观点 → 创作者档案 → 原观点检查作者、点赞数和锚点。检查图片放大、筛选空态及标签切换时的滚动位置。
- **Mindshare**：2026 年 11 月 24–30 日，Nova Wallet 为 900/2,000 = 45%，较上周增加 5 个百分点。抽查一个非基准产品，确认其讨论量可见且未计入上述分母。
- **身份与报名**：检查 My Hub、My products 的身份提示和原页切换。用 Luna 打开 Nova 两周计划，验证空白必填、重复保存、身份切换与刷新。Nova 一个月计划独立。Orbit 三个月历史合作仍显示 10/12、5/6、72/90，周期奖励为每名大使 $3,000，待履约。
- **内容奖励**：按 2026 年 12 月 31 日未来快照区分开放活动和已关闭待结算活动。Nova 教程挑战有 5 件作品，3 件合格、1 件待审、1 件未通过。按 5,000/3,000/2,000 合格播放分配 $1,000 共享池，估算为 $500/$300/$200，均未支付。Luna 的四件合格作品中，仅本活动作品计入 $500 估算。
- 运行 `npm run check:data`、`npm run typecheck` 和 `npm run build`。涉及 UI 或交互时，在桌面和手机实际渲染中检查相关流程，包括展开的菜单、弹窗及身份切换后的状态。本次检查已获用户授权。
- 原 GitHub 仓库仅推 `feat/modern-demo-v2`；不合并 main、不强推、不替换 Vercel 生产版本。
