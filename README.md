# Obsidian Open in Explorer

**按一个快捷键，直接在系统文件资源管理器中定位到当前笔记所在的文件夹。** 不用手动翻目录、不用记路径，写笔记时随时跳转到文件系统。

---

## 解决什么痛点

以前是这样的：
- 想给笔记配一张图，得先最小化 Obsidian，手动打开 `E:\Obsidian\主仓库\xx\xx`，层层翻目录找到当前文件
- 想批量整理附件，不知道当前笔记到底躺在哪个深层文件夹里
- 想在外部编辑器里打开同目录下的其他文件，得先右键笔记 → 复制路径 → 粘贴到地址栏

现在是这样的：
- 按 **`Ctrl + Shift + E`**，资源管理器瞬间弹出，并且自动**选中当前笔记文件**
- 支持 Windows、macOS、Linux 三大平台
- 零配置，安装即生效

**适合谁用：**
- **资料整理党** —— 经常需要在 Obsidian 和本地文件夹之间来回搬运文件
- **附件管理强迫症** —— 想随时查看笔记同目录下的图片、PDF、音频
- **多工具协作用户** —— 习惯用外部编辑器、终端、脚本处理笔记相关文件

---

## 核心功能

| 功能 | 解决什么问题 |
|------|-------------|
| **快捷键直达文件夹** | 省去层层翻目录的时间，一键定位 |
| **自动选中当前文件** | 资源管理器打开后，当前笔记处于高亮选中状态，一眼找到 |
| **跨平台支持** | Windows 用 `explorer.exe`，macOS 用 `open -R`，Linux 用 `xdg-open` |
| **桌面端专用** | 只加载于桌面版 Obsidian，不干扰移动端体验 |

---

## 安装方法

### 方式一：手动安装（推荐，当前唯一方式）

1. 下载本仓库的 `main.js` 和 `manifest.json`
2. 进入你的 Obsidian Vault 目录，找到 `.obsidian/plugins/`
3. 新建文件夹 `open-in-explorer`
4. 把 `main.js` 和 `manifest.json` 复制进去
5. 重启 Obsidian
6. 进入 **设置 → 第三方插件**，关闭安全模式，找到 **Open in Explorer** 并启用

### 方式二：BRAT / 社区插件市场（未来支持）

等待上架 Obsidian 社区插件市场后，可直接在设置中搜索安装。

---

## 使用方法

### 场景一：快速定位当前笔记的文件夹
**什么时候用：**写完笔记后，想在同目录下放一张配图或整理附件。

1. 确保当前处于某篇笔记的编辑状态
2. 按 **`Ctrl + Shift + E`**
3. 系统文件资源管理器（Windows）/ Finder（macOS）弹出，并自动选中该笔记文件

### 场景二：批量处理同目录下的多个文件
**什么时候用：**想对某一主题的多个笔记做批量重命名、移动或备份。

1. 在 Obsidian 中打开该主题下的任意一篇笔记
2. 按 **`Ctrl + Shift + E`**
3. 在资源管理器里对该文件夹内的所有文件进行批量操作

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 运行环境 | Obsidian 桌面版（Electron + Node.js） |
| 前端框架 | Obsidian Plugin API |
| 系统调用 | Node.js `child_process.exec` |
| 平台命令 | `explorer.exe` (Win) / `open -R` (Mac) / `xdg-open` (Linux) |

**依赖库：**
- 无第三方依赖，纯 Obsidian API + Node.js 原生模块

---

## 文件结构

```
obsidian-open-in-explorer/
├── main.js          # 插件主代码，注册命令与系统调用
├── manifest.json    # 插件元数据（ID、版本、最小Obsidian版本）
├── README.md        # 项目说明文档
└── DEV_LOG.md       # 开发迭代日志与踩坑记录
```

---

## 常见问题

**Q: 按快捷键后资源管理器没有弹出？**  
A: 先确认插件已启用，然后检查 **设置 → 快捷键** 中是否给该命令绑定了 `Ctrl + Shift + E`。如果仍无反应，按 `Ctrl + Shift + I` 打开 Console，查看是否有红色报错。

**Q: 支持移动端吗？**  
A: 不支持。`manifest.json` 中标记了 `isDesktopOnly: true`，该插件只在桌面版加载。

**Q: 可以修改快捷键吗？**  
A: 可以。进入 **设置 → 快捷键**，搜索 `Open current note folder in Explorer`，点击后按你想要的组合键即可。

**Q: 文件路径里有中文或特殊字符会出错吗？**  
A: 不会。`explorer.exe /select,"路径"` 对中文和常见特殊字符均兼容。

---

## 未来开发路线图 (Roadmap)

**当前状态：**稳定版 v1.0.0

### 近期（下个版本）
- 增加命令面板选项 `Open vault root in Explorer` —— 用户反馈有时想直接打开 Vault 根目录而非当前文件目录
- 支持自定义快捷键默认值 —— 避免与部分用户的其他插件快捷键冲突

### 中期（未来 3-6 个月）
- 上架 Obsidian 社区插件市场 —— 降低安装门槛，让更多用户一键安装
- 增加设置面板 —— 允许用户选择「打开文件目录」还是「仅打开目录不选中文件」

### 长期愿景
- 成为 Obsidian 与本地文件系统之间的「快速通道」工具集，未来可能扩展「在终端中打开当前目录」等衍生功能
- 与视频学习工作流深度整合 —— 结合 [bilibili-sub-md](https://github.com/decai335335-debug/bilibili-sub-md) 字幕下载工具，实现「笔记 ↔ 字幕源文件 ↔ 视频资源」的三向快速跳转

**相关项目：**
- [bilibili-sub-md](https://github.com/decai335335-debug/bilibili-sub-md) —— 一键批量下载 Bilibili 视频字幕，输出 Markdown / SRT / TXT，Obsidian 友好

**如何参与：**
- 有需求？提交 Issue
- 想贡献？Fork 后提 PR

---

## 更新日志

### v1.0.0
- 初始发布
- 支持 `Ctrl + Shift + E` 快捷键打开当前笔记所在文件夹
- 支持 Windows / macOS / Linux 三平台
