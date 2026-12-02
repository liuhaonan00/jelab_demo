# JE Labs Demo

本文件适用于整个仓库。JE Labs 是一个以产品为入口的纯前端演示：浏览者发现产品和讨论，创作者查看贡献与合作机会，品牌方了解谁在讨论自己的产品。

## 开始修改前

- 功能、角色权限、样例数值和时间窗口以 [Demo PRD](https://docs.google.com/document/d/1TWVOlISiL_ZZtE-kmWA3ScIR_e7f5jXo8HsaCKHskKI/edit) 为准。
- 本次 v2 的现代界面规范见 [DESIGN.md](DESIGN.md)，已替代初版编辑式特写、朱红强调及覆盖转场。`design/scroll-study` 是旧阅读小样，不是 v2 实施约束。

## 视觉与交互

- 使用 Geist、浅色画布、白色面板、深墨文字和墨绿强调色，Lucide 线性图标。桌面固定侧栏与顶部身份菜单；手机抽屉导航，不让整个页面横向溢出。
- 产品详情按 Overview、Discussion、Mindshare、Opportunities 分区。观点旁分开显示作者、来源和合作关系。产品与创作者通过稳定观点 ID 双向链接，锚点打开正确标签并定位目标。
- 图表旁给出分母、比较范围和统计窗口。同领域三条曲线使用共同 0–100% 坐标。合作机会区分短期 Content Rewards 与长期大使计划，金额旁说明共享池或每名大使的周期奖励。
- 原生滚动、明显键盘焦点、Escape/外部点击关闭菜单和只读弹窗，遵循 reduced-motion。

## 数据与角色

- 使用固定 mock 数据，产品、人物、观点、计划和申请通过稳定 ID 关联。Productivity、AI、Finance 各 3 个产品和 3 名 KOL，默认 Productivity。Nova Wallet 与 Orbit 承载完整合作样例，其余产品复用基础详情。
- Discover、Creators、Opportunities 是公共入口。右上角切换浏览者、Luna Chen 或 Nova Labs。My Hub 仅 Luna；My products 仅 Nova Labs，并跳转到共用产品详情。尽量保留当前页面，失去权限时回公共页。
- 唯一能新增业务记录的操作是 Luna 模拟报名 Nova 大使计划。按用户 ID + 计划 ID 在前端内存中去重；列表、详情、My Hub 同步模拟待审核。切换保留、刷新清空。历史履约和奖励独立读取。无需认证、业务 API、数据库、持久化存储或支付。
- 观点页允许临时输入但提交禁用，离开丢弃。UGC 作品、审核和奖励只读。外部影响力按同领域示例分数排名；平台贡献列出具体作品、合作、任务，不合成总分。
- `MOCK-*` 引用不是实际社媒原帖、文章、视频或背书；不得伪造真实外链。

## 验收相关改动

- 产品与人物：Finance → Nova Wallet → Luna 具体观点与档案 → 关联产品。Nova 周 Mindshare 为 900/2,000=45%，较上周增加 5pp；仅同领域三个产品有效 X 讨论进入分母。
- 报名：Luna → Nova 两周计划，检查空白必填、重复提交、身份切换与刷新。Nova 一个月计划独立，Orbit 三个月历史合作仍显示 10/12、5/6、72/90，$3,000 待履约。
- 内容奖励：2026-12-31 未来模拟快照；5 作品、3 合格/1 待审/1 未通过。5,000/3,000/2,000 合格播放分配 $1,000 共享池的 $500/$300/$200 估算，未支付。Luna 总共四件合格作品，仅本活动作品有 $500 估算。
- 运行 `npm run typecheck` 和 `npm run build`。本次桌面/手机真实渲染与关键交互检查已获用户授权。
- 原 GitHub 仓库仅推 `feat/modern-demo-v2`；不合并 main、不强推、不替换 Vercel 生产版本。
