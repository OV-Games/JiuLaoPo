# v2.4-original —— 地下城（tunnel）原始 2.4 版本

本分支保存从 `resource/xxbhs` 原样复制的 Cocos Creator **2.4.11** 项目文件
（`assets/`、`settings/`、`packages/`、`project.json` 等，未做任何修改）。

- 地下城游戏入口场景：`assets/MScene/tunnel.fire`
- 地下城按钮：`assets/ui/prefabs/MoreGamePanel.prefab`（`stageType: "tunnel"`）
- 核心脚本：`assets/subBattle/_script/Tunnel*.js`、`assets/character/_script/TunnelHeroAI.js`、
  `assets/character/_script/TunnelMonsterAI.js`
- 关卡/房间资源：`assets/subBattle/tunnel/`、`assets/config/_script/RoomConfig.js`

用 Cocos Creator 2.4.11 打开本分支根目录即可运行原版。
`library/`、`temp/`、`local/` 为编辑器生成的缓存，未纳入本分支。

可玩的三八重写版在 `main` 分支。
