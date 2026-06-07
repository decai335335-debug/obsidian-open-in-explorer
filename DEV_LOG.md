# DEV_LOG —— Obsidian Open in Explorer 插件开发日志

---

## 1. 项目起源

**原始需求：**
在 Obsidian 中写笔记时，经常需要跳转到笔记所在的本地文件夹去查看、整理附件或做批量操作。Obsidian 自带了「在系统资源管理器中显示」的右键菜单选项，但没有快捷键支持，每次都要右键 → 找菜单项 → 点击，非常打断心流。

**核心目标：**
做一个极简的 Obsidian 插件，给一个全局快捷键，一键在系统文件管理器中定位到当前笔记。

---

## 2. 迭代时间线

| 时间 | 版本 | 事件 |
|------|------|------|
| 2026-06-07 | v0.1 | 初始化项目，创建 `manifest.json` 和 `main.js` 基础框架 |
| 2026-06-07 | v0.2 | 加入 `require('obsidian')` 导入修复，解决 `obsidian is not defined` 报错 |
| 2026-06-07 | v0.3 | 加入三层兼容方案（`window.require('electron')` → `require('electron')` → `child_process`） |
| 2026-06-07 | v0.4 | 改为 `key: 'E'` 大写规范；加入调试日志排查执行链路 |
| 2026-06-07 | v1.0.0 | 最终定版：直接使用 `child_process.exec` 调用系统原生命令，最稳定可靠 |

---

## 3. 踩坑记录

| 问题 | 根因 | 解决方案 | 涉及版本 |
|------|------|----------|----------|
| 插件加载失败：`obsidian is not defined` | 直接用全局 `obsidian` 对象，但 Obsidian 插件沙箱中不存在全局 `obsidian` | 改为 `const { Plugin, Notice } = require('obsidian')` 显式导入 | v0.1 → v0.2 |
| 按快捷键没反应，Console 无日志 | `key: 'e'` 小写不符合 Obsidian API 规范，快捷键未正确注册 | 改为 `key: 'E'` 大写 | v0.3 → v0.4 |
| 命令触发但资源管理器未弹出 | `electron.shell.showItemInFolder()` 在部分 Windows 环境/长路径/特殊字符下静默失败 | 弃用 Electron API，改用 Node.js `child_process.exec('explorer.exe /select,"..."')` 直接调用系统命令 | v0.4 → v1.0.0 |

---

## 4. 设计决策

### 决策一：为什么不用 `electron.shell.showItemInFolder()`？
- **初期方案**：使用 `window.require('electron').shell.showItemInFolder(path)`，代码更"Electron 原生"
- **问题**：在 Windows 上，当文件路径包含中文、空格或特殊符号时，该 API 有一定概率静默失败，且没有任何报错信息，极难排查
- **最终选择**：直接使用 `child_process.exec` 调用 `explorer.exe /select,"path"`。
  - 优点：稳定、跨平台可预测、失败时能在 Node.js 层捕获错误
  - 缺点：代码看起来没那么"高级"
- **结论**：工具插件的第一原则是**可靠**，而非代码优雅

### 决策二：为什么不做设置面板？
- 考虑过让用户选择「打开文件目录」vs「仅打开目录不选中文件」
- 当前版本保持极简，因为核心需求非常单一，增加设置面板会提高维护成本
- 未来如果功能扩展（如增加「打开 Vault 根目录」等选项），再引入设置面板

### 决策三：为什么不支持移动端？
- `child_process.exec` 是 Node.js 桌面端 API，移动端没有文件资源管理器概念
- `manifest.json` 中显式声明 `isDesktopOnly: true`，避免在移动端加载时报错

---

## 5. 实际测试数据

| 测试项 | 结果 |
|--------|------|
| Windows 11 + Obsidian v1.8.10 | ✅ 正常弹出资源管理器并选中文件 |
| 中文路径 | ✅ 支持 |
| 含空格路径 | ✅ 支持 |
| 含特殊符号路径 `【】()` | ✅ 支持 |
| 命令面板手动触发 | ✅ 正常 |
| 快捷键 `Ctrl + Shift + E` 触发 | ✅ 正常 |
| 无活动笔记时触发 | ✅ 弹出 Notice 提示 "No active note" |

---

## 6. 文件位置

```
obsidian-open-in-explorer/
├── main.js          # 插件主入口
│   └── 导出 OpenInExplorerPlugin 类
│   └── onload() 中注册命令和快捷键
│   └── callback 中使用 child_process.exec 调用系统命令
├── manifest.json    # 插件身份证
│   └── id: "open-in-explorer"
│   └── minAppVersion: "0.15.0"
│   └── isDesktopOnly: true
├── README.md        # 面向用户的文档
└── DEV_LOG.md       # 本文件，面向开发者与协作者
```
