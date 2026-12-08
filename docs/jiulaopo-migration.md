# 救老婆迁移记录

## 原版入口和玩法

基线为地下城母工程的 `c281a7b8d70a74aead7a1f9a96bf7ef6c5123548`。项目配置为 Cocos Creator 2.4.11，对照运行使用 Creator 2.4.15 的 Web Mobile 构建。

`StagePanel.prefab` 里的「救老婆」是 `BtnStone`，由 `SubGamesBtn` 加载 `assets/MScene/stone.fire` 并发出 `START_BATTLE('stone', 0)`。迁移范围按这个入口实际可进入的唯一关卡确定。棋盘每局随机生成，为 11 行 × 10 列的红、黄、紫三色螺丝。交换只发生在相邻位置，未形成三消时复位。消除后没有补格，动画播放到第 9/14 秒撤掉对应支撑。

| 项目 | 原版数据和 3.8.8 对应实现 |
| --- | --- |
| 倒计时与结算 | 60 秒，200 块石头中落下 160 块通关，结算显示 50 金币 |
| 石头 | 三种尺寸 0.6、0.75、0.9 轮流生成，初始半径 24，重力倍率 2，出生在 y=1500、x=50 至 660，低于 y=100 计数 |
| 挡板 | 推板从 x=10 向右以每秒 8 像素移动至 490，角色挡板从 x=485 向左以每秒 6 像素移动至 149 |
| 物理 | 原版脚本为物理管理器实例写入 0.1 秒和 5/5 次迭代，运行中的 Box2D 从构造器读取 1/60 秒和 10/10 次迭代。3.8.8 绑定实测值，重力 y=-320 |
| 资源 | 搬迁原背景、挡板、宝石、落石、进度条、呼救提示、角色 Spine、BGM 和音效。角色节点比例合并原 Spine 导入比例 0.6 |
| 场景 | `assets/scenes/JiuLaoPo.scene` 绑定关卡和 UI，`assets/prefabs/` 保留螺丝、支撑和三种落石。棋盘规则和互动分别由 `RescueBoard.ts` 和 `JiuLaoPoGame.ts` 维护 |

## 独立版差异

- 母工程「更多玩法」、解锁条件、账号、金币余额和渠道接入由外部系统管理。独立版提供开始、暂停、继续、重开、返回和声音开关。50 金币在通关面板显示。
- 采用独立的开始和结算面板。结算后冻结倒计时、场景和计分，原版面板弹出后剩余石头可以继续下落。两版在达到阈值时均判定成功。
- 保留原盘面生成器的候选方向和配色约束。部分随机组合会留下缺色位置，独立版显示空螺丝帽并保留支撑，缺色位置不参与拖动。
- 物理分布受帧调度、石头实际生成间隔和 Box2D 版本影响。固定种子用于复现棋盘和输入顺序，动态落石按阶段行为和结算阈值验收。

## 可复跑命令

在仓库根目录执行。需要 Node.js 22 或以上、TypeScript 以及 Chrome。默认读取 Windows 上的全局 TypeScript，并从 Chrome 默认安装位置启动，也可以设置 `TYPESCRIPT_PATH` 和 `CHROME_BIN`。用于核对旧文件的本地 `v2.4-original` 分支可以通过 `git branch v2.4-original origin/v2.4-original` 创建。

```powershell
node scripts/verify-stage.cjs
node scripts/verify-rules.cjs
tsc -p tsconfig.json
node scripts/verify-web.cjs build/web-mobile touch 24 --win
node scripts/verify-web.cjs build/web-mobile desktop 24 --win
node scripts/verify-web.cjs build/web-mobile touch 24 --settle
node scripts/verify-web.cjs <旧版-Web-Mobile-目录> original 24 --win
node scripts/verify-web.cjs <旧版-Web-Mobile-目录> original 24 --settle
```

Web Mobile 先由 Creator 3.8.8 构建，再运行浏览器脚本。原版脚本使用母工程构建加载真实场景的同名事件。触控模式为 390 × 844，桌面为 1024 × 800。截图输出到系统临时目录的 `jiulaopo-smoke`。

## 验收结果

| 项目 | 结果 |
| --- | --- |
| 来源与数据 | 通过。真实入口为 `stone / 0`。校验 100 个固定种子的原版开局与 3.8.8 盘面，并逐个检查盘面上的相邻交换。校对挡板和碰撞尺寸、三种落石、角色资源与原始数据 |
| 正常参数通关 | 通过。种子 24，以真实触控拖动走完相同的 17 次交换。原版与 3.8.8 均达到 160，结算 50 金币。3.8.8 桌面鼠标也通过 |
| 超时和返回 | 通过。种子 24 无消除时两版均在 60 秒到时失败，计数为 0。3.8.8 验证无效交换复位、暂停继续、通关重开、超时重开和返回。暂停期间倒计时、落石位置和 BGM 状态稳定 |
| 工程与浏览器 | Creator 3.8.8 可构建 Web Mobile，TypeScript 检查通过。验证竖屏位置、触控、桌面鼠标和 Spine 播放，3.8.8 浏览器运行期间未捕获异常或 console.error |
| 真机和渠道 | 待验证。验收范围为 Web Mobile 的 Chrome 模拟触控及桌面鼠标 |
