# 2048 Game

一个功能丰富的 2048 游戏实现，支持多种网格大小、难度级别、自定义主题、滑块字体、声音效果、算法/AI 双模式分析、AI 自动操作、跨设备同步与可扩展的插件系统。

> **注意**：项目采用模块化结构（`index.html` + `css/` + `features/` + `plugins/` + `fonts/` + `manifest/`），请保持目录完整后运行，不要只下载 `index.html`。部分浏览器在 `file://` 协议下可能无法加载外部 JavaScript，建议使用本地 HTTP 服务或[在线体验](https://thefurina.github.io/2048-game/)。

## 目录

- [项目介绍](#项目介绍)
- [游戏截图](#游戏截图)
- [主要功能](#主要功能)
- [快速开始](#快速开始)
- [游戏玩法](#游戏玩法)
- [功能详情](#功能详情)
  - [游戏模式](#游戏模式)
  - [网格大小](#网格大小)
  - [难度级别](#难度级别)
  - [AI游戏分析](#ai游戏分析)
  - [AI自动操作](#ai自动操作)
  - [自定义主题](#自定义主题)
  - [多设备同步](#多设备同步)
  - [振动反馈](#振动反馈)
  - [全屏模式](#全屏模式)
  - [多语言支持](#多语言支持)
  - [声音效果](#声音效果)
  - [滑块字体](#滑块字体)
  - [分享战绩](#分享战绩)
  - [自定义网页标题](#自定义网页标题)
  - [PWA 与离线](#pwa-与离线)
  - [数据管理](#数据管理)
  - [设置选项](#设置选项)
- [插件系统](#插件系统)
  - [插件管理](#插件管理)
  - [安装插件](#安装插件)
  - [插件文件格式](#插件文件格式)
  - [开发指南](#开发指南)
  - [生命周期与 API](#生命周期与-api)
  - [插件示例](#插件示例)
  - [注意事项](#注意事项)
- [键盘快捷键](#键盘快捷键)
- [技术特性](#技术特性)
- [浏览器支持](#浏览器支持)
- [项目结构](#项目结构)
- [贡献指南](#贡献指南)
- [致谢](#致谢)

## 项目介绍

这是一个基于 HTML5、CSS3 和原生 JavaScript（ES6+）的 2048 游戏实现。游戏采用模块化架构，界面响应式适配桌面与移动设备，并提供丰富的自定义选项和增强功能。

## 游戏截图

<details>
  <summary>点击展开游戏截图</summary>

  <table align="center" style="border: none; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 10px; border: none;">
        <img src="https://i.stardots.io/443298972/StarDots-2026072523303823086.jpg" alt="浅色主题截图" style="display: block;">
        <p style="font-size: 13px; color: #999; margin-top: 6px; text-align: center;">浅色</p>
      </td>
      <td align="center" style="padding: 10px; border: none;">
        <img src="https://i.stardots.io/443298972/StarDots-2026072600075352625.jpg" alt="深色主题截图" style="display: block;">
        <p style="font-size: 13px; color: #999; margin-top: 6px; text-align: center;">深色</p>
      </td>
    </tr>
  </table>
</details>

## 主要功能

- 🎮 **多种游戏模式**: 标准模式和无尽模式
- 📐 **可变网格大小**: 支持3×3到10×10的自定义网格
- 🎯 **难度级别**: 简单、中等、困难三种难度
- 🧠 **AI游戏分析**: 本地算法分析与大模型分析双模式，实时评估最佳移动方向与游戏状态
- 🤖 **AI自动操作**: 根据当前分析模式自动游玩，可暂停、继续、停止，支持屏幕常亮
- 🎨 **主题定制**: 支持浅色、深色、跟随浏览器以及完全自定义主题，支持主题导入/导出
- 📲 **跨设备同步**: 基于 WebRTC 的局域网同步，6 位连接码快速配对并实时同步
- 📳 **振动反馈**: 合并、获胜、失败等关键时刻触觉反馈，可分项开关
- 🔊 **声音效果**: 移动、合并、获胜、失败四类音效，支持音量调节与自定义上传，默认关闭
- 🔤 **滑块字体**: 系统字体、Inter、Nunito、Press Start 2P、JetBrains Mono 五种数字字体，按需加载
- 🖥️ **全屏模式**: 一键全屏沉浸游玩，自动隐藏次要UI
- 🌐 **多语言支持**: 中文、英文与日文界面，可跟随浏览器自动选择
- 🖼️ **分享战绩**: 获胜后可生成战绩图片，支持系统分享或下载
- ✏️ **自定义网页标题**: 使用占位符组合动态标题，包含模式、难度、网格与分数
- 📦 **PWA 与离线**: 可安装到桌面，Service Worker 预缓存应用外壳，二次访问离线可用
- ⌨️ **自定义快捷键**: 除方向键与 Esc 外均可重新绑定，支持冲突检测
- 💾 **数据管理**: 自动保存、导入/导出、链接分享、文件导入/导出、多步撤销
- 🧩 **插件系统**: 第三方插件可在运行时启停，支持导入单文件插件，无需修改源码或清单
- 📱 **响应式设计**: 完美适配桌面和移动设备
- ⚡ **性能优化**: GPU加速、出现/移动/合并/分数跳字动画独立开关
- 🔧 **丰富设置**: 多种可配置选项提升游戏体验

## 快速开始

1. **直接在线游玩**
   - 访问[项目页面](https://thefurina.github.io/2048-game/)即可开始游戏

2. **本地运行**
   - 解压完整项目，保持 `index.html`、`css/`、`features/` 的相对目录结构不变
   - 推荐通过本地 HTTP 服务运行：

   ```bash
   # 在项目根目录执行
   python3 -m http.server 8000
   # 浏览器打开 http://localhost:8000
   ```

   - 也可以直接用现代浏览器打开 `index.html`，但部分浏览器会限制 `file://` 下的外部脚本加载

3. **部署到服务器**
   - 将整个项目目录上传到任意支持静态文件的 Web 服务器
   - 页面依赖 Tailwind CSS 与 Font Awesome 的 CDN 资源；使用局域网同步时会按需加载 PeerJS。如需完全离线部署，请自行本地化这些资源
   - 滑块字体已自托管在 `fonts/`，不依赖外部字体服务；PWA 离线依赖 HTTPS 或 localhost 环境

## 游戏玩法

### 基本规则
- 使用 **方向键** 或 **WASD** 键移动方块
- 相同数字的方块碰撞时会合并，数字相加
- 每次移动后，会在空白位置生成新的方块（2或4）
- 标准模式：达到2048即获胜并结算
- 无尽模式：没有获胜目标，尽可能获得高分

### 触摸控制
- 在移动设备上支持触摸滑动操作
- 向左/右/上/下滑动屏幕移动方块

## 功能详情

### 游戏模式
- **标准模式**: 目标达到2048，达成后弹出获胜结算，可重新开始或切换到无尽模式继续挑战
- **无尽模式**: 没有获胜目标，直到无法移动为止

### 网格大小
- **预设尺寸**: 3×3、4×4、5×5
- **自定义尺寸**: 支持3×3到10×10的任意矩形网格
- **正方形锁定**: 可选择保持网格为正方形
- **全尺寸支持**: AI 分析与 AI 自动操作适用于所有网格尺寸

### 难度级别
- **简单**: 4出现的概率40%，得分乘数1
- **中等**: 4出现的概率10%，得分乘数1（默认）
- **困难**: 4出现的概率5%，得分乘数1.5

### AI游戏分析
- **算法分析（默认）**: 本地启发式搜索，无需联网即可推荐最佳移动
- **AI分析**: 调用兼容 OpenAI Chat Completions 的接口，返回最佳移动、合并机会、状态评估、得分潜力与文字建议
- **最佳移动方向**: 分析当前棋盘，推荐最佳移动方向，可隐藏/显示
- **合并机会评估**: 识别潜在的合并机会
- **游戏状态评估**: 评估当前游戏状态（安全/警告/危险）
- **得分潜力分析**: 预测未来得分潜力
- **重新生成**: AI 分析模式下可重新请求结果
- **模式记忆**: 分析模式选择会被保存，下次打开自动沿用
- **API自定义**: 在设置中配置 Base URL、API Key、模型，并支持获取模型列表与检查可用性
- **优化选项**:
  - **仅请求最佳移动方向**: 跳过详细分析，响应更快
  - **允许推荐撤销**: AI 可建议撤销上一步来挽回失误

### AI自动操作
- **自动游玩**: 根据当前分析模式（算法分析 / AI分析）连续执行最佳移动
- **运行控制**: 支持开始、暂停、继续、停止，并在状态下显示已执行步数
- **状态徽标**: 页面内显示自动操作状态，可直接暂停或关闭
- **游戏联动**: 游戏暂停时自动暂停，继续游戏后自动恢复；游戏结束或无法移动时自动停止
- **屏幕常亮**: 可选在自动操作期间通过 Wake Lock API 阻止屏幕休眠（不支持时自动忽略）
- **撤销支持**: 开启“允许推荐撤销”后，自动操作可以执行撤销
- **快捷入口**: AI 分析面板中的“自动操作”按钮，或默认快捷键 `T`

### 自定义主题
- **预设主题**: 浅色、深色、跟随浏览器
- **完全自定义**:
  - 基础颜色（背景、主色调、次色调、网格、空单元格、滚动条）
  - 滑块颜色（每个数字对应的背景色和文字颜色，含 2048 以上的超大数字）
  - 模态框颜色
  - 颜色透明度（基础颜色与模态框颜色）
- **实时预览**: 自定义时可实时预览效果
- **保存/加载**: 自定义主题可保存到本地
- **导入/导出**: 可将选定主题项导出为 JSON 文件，或从 JSON 文件导入主题

### 多设备同步
- **6 位连接码**: 通过 PeerJS / WebRTC 快速配对，创建方生成 6 位连接码，另一台设备输入后即可连接
- **手动模式**: 信令服务器不可用时，可展开手动模式，双方互换压缩后的长连接码完成点对点连接
- **实时同步**: 连接保持期间，游戏状态与设置更改会自动同步
- **包含设置**: 可选择是否同步设置数据
- **同步指示器**: 顶部状态条实时显示连接状态，可点击查看详情或断开
- **纯点对点数据**: 信令仅用于建立连接，游戏数据通过 WebRTC Data Channel 在设备间直连传输
- **兼容提示**: 不支持的浏览器会显示提示

### 振动反馈
- **总开关**: 一键启用/关闭振动
- **分项控制**: 合并振动、获胜振动、失败振动独立开关
- **能力检测**: 自动检测浏览器是否支持振动 API，不支持时显示提示

### 全屏模式
- **一键全屏**: 调用浏览器原生全屏 API（兼容 webkit / ms 前缀）
- **沉浸UI**: 进入全屏时自动隐藏标题、按钮、模式说明等次要元素
- **方向锁定**: 在支持的设备上尝试锁定竖屏以获得最佳体验

### 多语言支持
- **支持语言**: 简体中文（zh）、英文（en）、日文（ja）
- **自动跟随**: 默认跟随浏览器语言
- **手动切换**: 设置中可手动选择语言，所有界面文案实时更新

### 声音效果
- **默认关闭**: 首次进入不会播放任何声音，需要时在设置中开启
- **场景开关**: 移动、合并、获胜、失败四类音效独立开关
- **音量调节**: 0–100% 滑块，实时生效
- **试听**: 每个场景可单独试听当前音效
- **内置音效**: 使用 Web Audio API 实时合成，无需下载音频文件
- **自定义音频**: 每个场景可上传本地音频替换内置音效（不超过 1MB）
- **仅存本机**: 自定义音频保存在浏览器本地，不参与数据导出，避免分享数据体积膨胀
- **恢复默认**: 可一键恢复为内置音效
- **状态记忆**: 总开关、音量、分项开关与自定义音频都会自动保存
- **展开动画**: 关闭时子项与分隔线同步收起，不留残余间距

### 滑块字体
- **五种选择**: 系统字体、Inter（默认）、Nunito、Press Start 2P、JetBrains Mono
- **仅作用于数字**: 字体只影响滑块上的数字，不改变其他界面文本
- **按需加载**: 首次选择某个字体时才请求对应文件，已加载不会重复请求，首屏不请求字体
- **自托管数字子集**: `fonts/` 下的 woff2 仅包含 0–9，单个文件约 1.3–3.2 KB
- **加载反馈**: 显示「加载中 / 已应用」，失败时提示并自动回退系统字体
- **持久化**: 选择会保存，刷新或导入设置后自动恢复
- **不溢出**: 宽字体与 5、6 位数字自动缩放，保持滑块内居中不溢出
- **键盘可用**: 选择器支持方向键、Enter 与 Esc 操作，并与其他下拉框互斥展开

### 分享战绩
- **获奖结算**: 标准模式达成目标后，结算弹窗显示「分享战绩」
- **图片生成**: 通过 Canvas 生成 1080×1350 竖版战绩图，包含棋盘、分数与文案
- **系统分享**: 支持 Web Share API 时直接调用系统分享面板
- **自动下载**: 不支持系统分享时自动下载图片
- **失败提示**: 图片生成失败会给出提示，方便重试

### 自定义网页标题
- **入口**: 设置 → 外观 → 网页标题
- **占位符**: 支持 `{pageTitle}`、`{mode}`、`{difficulty}`、`{gridRows}`、`{gridCols}`、`{grid}`、`{score}`
- **默认回退**: 留空时使用内置的动态标题规则
- **实时更新**: 游戏模式、难度、网格或分数变化后标题同步刷新

### PWA 与离线
- **可安装**: 提供 manifest 与图标，可安装到桌面或移动主屏
- **多语言清单**: 根据当前语言切换 `manifest/` 下的中文、英文、日文清单
- **离线缓存**: Service Worker 预缓存应用外壳，二次访问可离线启动
- **安全环境**: Service Worker 需要 HTTPS 或 localhost

### 数据管理
- **自动保存**: 游戏进度自动保存到本地存储
- **文本导出/导入**: 支持 Base64 与 Base91 两种编码方式
- **导出为文件**: 将当前游戏状态导出为 `.txt` 文件
- **导出为链接**: 生成包含压缩数据的分享链接，打开链接后会提示自动导入
- **从文件导入**: 选择本地数据文件恢复游戏状态
- **包含设置**: 导出或链接分享时可选择是否携带设置数据
- **数据复制**: 一键复制导出数据到剪贴板
- **撤销功能**: 支持最多10步撤销（可通过 `Ctrl/⌘+Z` 触发）
- **数据清除**: 清除所有本地数据

### 设置选项
- **游戏性能**:
  - GPU加速（提升动画性能）
  - 滑块出现动画开关
  - 滑块移动动画开关
  - 滑块合并动画开关
  - 分数跳字动画开关
- **触觉反馈**:
  - 振动总开关
  - 合并 / 获胜 / 失败振动分项开关
- **外观设置**:
  - 主题选择（自动/浅色/深色/自定义）
  - 自定义网页标题（支持占位符）
  - 界面语言（自动/中文/English/日本語）
  - 滑块字体（系统字体/Inter/Nunito/Press Start 2P/JetBrains Mono）
  - 自定义主题配置入口
- **声音**:
  - 声音总开关（默认关闭）
  - 音量调节
  - 移动 / 合并 / 获胜 / 失败分项开关
  - 试听、上传自定义音频、恢复默认音效
- **数据管理**:
  - 数据导入/导出/链接分享
  - 局域网同步
  - 清除所有数据
- **AI**:
  - API Base URL / Key / 模型 配置
  - 获取模型列表与检查可用性
  - 仅请求最佳移动方向
  - 允许推荐撤销
  - 自动操作时保持屏幕常亮
- **操作**:
  - 快捷键自定义（支持任意按键重新绑定与冲突检测）
  - 重置所有设置
- **插件**:
  - 管理插件（查看状态、启用/禁用第三方插件）
  - 安装插件文件（单文件 `.js`，导入即用）
  - 卸载插件（在插件卡片内直接卸载，立即生效）

## 插件系统

插件系统为 **v3.5.0** 版本新增的功能：第三方插件以独立模块运行，可向设置页添加自己的分区与设置项，并监听游戏与模块事件。插件有两种形态：

- **目录插件**：放在 `plugins/` 目录，并在 `plugins/manifest.js` 中声明
- **单文件插件**：在「设置 → 插件 → 管理插件」中直接导入一个 `.js` 文件，无需修改任何源码或清单

| 对比项 | 单文件插件 | 目录插件 |
|--------|-----------|---------|
| 安装方式 | 设置页导入 `.js` | 放入 `plugins/` 并声明清单 |
| 是否需要改源码 | 否 | 是（`plugins/manifest.js`） |
| 多文件（独立 i18n / CSS） | 不支持，需内联 | 支持 |
| 用户端卸载 | 支持 | 不支持 |
| 适合场景 | 分享给他人、快速试用 | 随仓库分发、正式内置 |

首次开发建议直接写单文件插件，调通后再按需拆成目录插件。

### 插件管理

**入口**：设置 → 插件 → 管理插件

- **插件列表**: 每个第三方插件显示名称、版本与状态（已加载 / 未加载 / 已禁用 / 加载失败）；声明了 `version` 的插件显示版本号，未声明则不显示版本号
- **禁用状态**: 禁用插件在刷新页面后仍保留在列表中并继续显示名称与版本，便于随时重新启用
- **启用/禁用**: 通过开关即时启停插件；禁用会执行 `onDisable` 与 `destroy`，并隐藏插件添加的设置分区
- **卸载**: 单文件插件的卡片内提供「卸载」按钮，确认后立即执行 `onDisable` / `destroy`、移除设置分区与 DOM，无需刷新；目录插件不显示该按钮
- **更新**: 重新导入同名插件文件即可原地升级，无需先卸载
- **安装插件文件**: 导入本地的单文件插件，或直接把 `.js` 文件拖入页面任意位置
- **拖拽安装**: 文件拖入页面时会显示全屏虚线遮罩，松开即可安装，无需先打开插件管理窗口；非 `.js` 文件会提示不支持，可一次拖入多个文件依次安装
- **安全提示**: 插件代码拥有页面完整权限，仅安装可信来源的插件

插件显示名按以下优先级解析：`settingsSection.titleKey` 的译文 → `settingsSection.title` → `displayName` → `name`。

### 安装插件

#### 方式一：单文件导入（推荐）

1. 打开「设置 → 插件 → 管理插件」
2. 点击「安装插件文件」，选择 `.js` 文件；或把 `.js` 文件拖到页面任意位置
3. 安装成功后插件立即注册并出现在列表中，版本号即时更新，无需刷新

单文件插件的源码优先保存到 IndexedDB，不可用时回退到 `localStorage`（`2048-installed-plugins`），下次打开页面时自动加载。导入时脚本会先执行一次用于校验，因此插件文件顶层应只做定义与导出，避免产生副作用。

再次导入相同 `name` 的文件会识别为**更新**：确认后执行旧版本的 `onDisable` / `destroy`，注销旧模块并加载新版本，插件位置、启用状态与设置分区保持不变。

#### 方式二：目录 + 清单

1. 在 `plugins/` 下创建插件目录，例如 `plugins/my-plugin/`
2. 在 `plugins/manifest.js` 的 `modules` 数组中追加模块声明
3. 刷新页面

```js
window.__pluginManifest = {
    manifestVersion: 1,
    modules: [
        {
            name: 'myPlugin',
            src: 'my-plugin/plugin.js',
            i18n: 'my-plugin/i18n.js',
            styles: [
                { name: 'myPluginCss', href: 'my-plugin/style.css', required: false }
            ],
            export: 'myPlugin',
            check: 'myPlugin',
            domMode: 'unified',
            domMounts: ['#settings-module-myPlugin'],
            domIds: ['my-plugin-button'],
            init: 'init',
            settingsSection: {
                id: 'myPlugin',
                titleKey: 'myPluginSection',
                icon: 'fa-solid fa-puzzle-piece',
                order: 20
            },
            moduleApiVersion: 2
        }
    ]
};
```

模块声明的常用字段：

| 字段 | 说明 |
|------|------|
| `name` | 唯一模块名，同时作为默认导出名 |
| `src` | 插件脚本路径（相对 `plugins/`） |
| `i18n` | 插件文案脚本路径，可传字符串或数组，按顺序加载 |
| `styles` | 样式表列表，元素为 `{ name, href, required, versionVar }` |
| `export` / `check` | 导出对象名；`check` 用于脚本加载后的可用性校验 |
| `domMode` | `unified`（加载器注入 DOM）/ `self`（插件自建 DOM，仅注入附加模板）/ `none` |
| `domMounts` | DOM 模板注入的挂载点选择器；导出对象提供 `getTemplate(mount)` 时按挂载点取模板 |
| `domIds` | 插件依赖的 DOM id，用于就绪校验 |
| `init` | 初始化函数名，默认 `init` |
| `settingsSection` | 在设置页创建的分区，见下表 |
| `moduleApiVersion` | 模块 API 版本，当前为 `2`；高于加载器版本会给出警告 |
| `required` | 是否必需，插件应设为 `false`，避免加载失败拖垮启动 |
| `displayName` | 无 `settingsSection` 时的显示名 |
| `deferred` | 延迟加载，`true` 时不在首屏加载 |
| `loadOn` | 延迟加载触发点：`[{ anchor, event }]`，`anchor` 对应元素的 `data-module-lazy-anchor`，`event` 为 DOM 事件名 |
| `dependsOn` | 强依赖模块名数组，缺失会导致加载失败 |
| `optionalDependsOn` | 可选依赖，缺失不影响加载 |
| `template` | 单一挂载点的 HTML 模板字符串，`domTemplates` 的简化写法 |

`settingsSection` 字段：

| 字段 | 说明 |
|------|------|
| `id` | 分区 id，设置项挂载点为 `#settings-module-<id>` |
| `titleKey` | 分区标题的 i18n key（优先） |
| `title` | 分区标题文本（无 `titleKey` 时使用） |
| `icon` | Font Awesome 图标类名，如 `fa-solid fa-sliders` |
| `order` | 分区排序值，默认 `90`，越小越靠前 |

### 插件文件格式

单文件插件需要把定义挂到 `window.__installedPluginDefinition`：

```js
window.__installedPluginDefinition = {
    name: 'helloPlugin',
    displayName: '示例插件',
    version: '1.0.0',
    domTemplates: {
        '#settings-module-helloPlugin': `
            <div class="px-2 py-2 text-left">
                <p class="text-xs text-gray-500 dark:text-dark-muted" data-i18n="helloPluginDesc"></p>
                <button id="hello-plugin-button" class="mt-2 px-3 py-1 bg-primary text-white rounded-md text-xs" data-i18n="helloPluginButton"></button>
            </div>`
    },
    domIds: ['hello-plugin-button'],
    settingsSection: {
        id: 'helloPlugin',
        titleKey: 'helloPluginSection',
        icon: 'fa-solid fa-puzzle-piece',
        order: 20
    },
    i18n: {
        zh: {
            helloPluginSection: '示例插件',
            helloPluginDesc: '这是一个单文件插件示例',
            helloPluginButton: '点我'
        },
        en: {
            helloPluginSection: 'Example Plugin',
            helloPluginDesc: 'A single-file plugin example',
            helloPluginButton: 'Click me'
        }
    },
    css: '#hello-plugin-button { letter-spacing: .02em; }',
    init: function () {
        var button = document.getElementById('hello-plugin-button');
        if (!button) return;
        button.addEventListener('click', function () {
            button.textContent = window.i18n.t('helloPluginButton') + ' ✓';
        });
    },
    onDisable: function () {},
    destroy: function () {}
};
```

字段说明：

| 字段 | 必填 | 说明 |
|------|------|------|
| `name` | 是 | 需匹配 `^[A-Za-z][A-Za-z0-9_-]{0,49}$` 且唯一 |
| `displayName` | 否 | 无设置分区时使用的显示名 |
| `version` | 否 | 版本号；未声明时不在插件列表中显示版本 |
| `domTemplates` | 否 | `选择器 → HTML 字符串`，键需以 `#` 开头 |
| `domIds` | 否 | 插件依赖的 DOM id |
| `settingsSection` | 否 | 设置页分区，字段同上 |
| `i18n` | 否 | `{ zh, en, ja }` 文案对象，注册后可用 `data-i18n` |
| `css` | 否 | 内联样式字符串，安装时注入 `<style>` |
| `init` | 否 | 插件加载完成后调用一次 |
| `onEnable` | 否 | 被重新启用时调用 |
| `onDisable` | 否 | 被禁用时调用 |
| `destroy` | 否 | 被卸载或销毁时调用 |
| `isDomReady` | 否 | 返回布尔值，供加载器校验 DOM 是否就绪 |

目录插件的导出对象（`window.<export>`，如 `window.difficultyTuner`）使用同样的字段与生命周期。

单文件插件只读取上表字段：`dependsOn`、`optionalDependsOn`、`styles`、`deferred`、`loadOn`、`template` 等清单级能力仅目录插件（或 `ModuleLoader.registerPlugin` 的完整条目）支持。

### 开发指南

插件就是一个普通脚本，不需要构建工具和依赖安装。下面按“写一个能用的插件”的顺序说明约定与坑点。

#### 快速开始

1. 新建 `my-plugin.js`
2. 按下面的骨架填写定义（单文件插件用 `window.__installedPluginDefinition`，目录插件改为 `window.myPlugin`）
3. 打开「设置 → 插件 → 管理插件」，点击「安装插件文件」选择该文件，或把文件拖到页面任意位置
4. 在设置页底部找到新分区，验证交互与多语言

```js
(function () {
    var NAME = 'myPlugin';
    var STORAGE_KEY = '2048-plugin-my-plugin';

    function readState() {
        if (window.StorageSchema) {
            var stored = window.StorageSchema.read(STORAGE_KEY);
            if (stored.ok && stored.data) return stored.data;
        }
        return {};
    }

    function saveState(state) {
        if (window.StorageSchema) window.StorageSchema.write(STORAGE_KEY, state);
    }

    function init() {
        var input = document.getElementById('my-plugin-input');
        if (!input || input.dataset.bound === '1') return;
        input.dataset.bound = '1';
        input.value = readState().value || '';
        input.addEventListener('change', function () {
            saveState({ value: input.value });
        });
    }

    function destroy() {
        var input = document.getElementById('my-plugin-input');
        if (input) input.dataset.bound = '';
    }

    window.__installedPluginDefinition = {
        name: NAME,
        displayName: '我的插件',
        version: '1.0.0',
        domTemplates: {
            '#settings-module-myPlugin': [
                '<div class="px-2 py-2 text-left">',
                '    <label class="text-xs text-gray-500 dark:text-dark-muted" data-i18n="myPluginLabel"></label>',
                '    <input id="my-plugin-input" type="text" class="mt-1 w-full px-2 py-1 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm">',
                '</div>'
            ].join('')
        },
        domIds: ['my-plugin-input'],
        settingsSection: {
            id: 'myPlugin',
            titleKey: 'myPluginSection',
            icon: 'fa-solid fa-puzzle-piece',
            order: 50
        },
        i18n: {
            zh: { myPluginSection: '我的插件', myPluginLabel: '示例输入' },
            en: { myPluginSection: 'My Plugin', myPluginLabel: 'Sample input' },
            ja: { myPluginSection: 'マイプラグイン', myPluginLabel: 'サンプル入力' }
        },
        init: init,
        onEnable: init,
        onDisable: destroy,
        destroy: destroy
    };
})();
```

#### 能力范围与限制

插件可以做的事：

- 在设置页新增独立分区，插入输入框、按钮、开关、下拉框等任意 HTML 控件
- 打开自己的弹窗，复用页面弹窗的样式、动画、Esc 与返回键处理
- 读写本地存储，保存插件自己的配置
- 读取并修改 `gameState`、`config.difficultySettings`，影响后续开局、方块生成与计分
- 订阅游戏与设置事件，注册可拦截的钩子
- 复用内置能力：播放音效、读取/切换主题、导出导入数据、调用 AI 分析等
- 目录插件还可以注册自己的延迟加载触发点

需要遵守的限制：

- 插件是普通脚本（classic script），不能使用 `import` / `export` 等 ES Module 语法
- 单文件插件无法通过相对路径加载图片、字体、额外 CSS，需内联或使用绝对地址
- 单文件插件不能修改加载清单；需要多文件与清单声明时使用目录插件
- 插件发起的网络请求受浏览器 CORS 限制
- 直接修改 `gameState.grid` 不会自动重绘棋盘，应优先调用 `move()` / `initGame()`；改完状态记得 `saveGameState()`
- 修改后调用 `renderAllTiles()` 即可全量重绘（含补建新增格子的 DOM）
- 修改 `config` 只影响之后的生成与计分，不会重算当前棋盘，且不会自动持久化
- 禁用或卸载后必须停止所有副作用（定时器、观察者、全局事件监听）

#### 命名与隔离

- `name` 必须匹配 `^[A-Za-z][A-Za-z0-9_-]{0,49}$`，且不能与已注册模块重名，否则安装直接失败
- DOM id、CSS 类名、i18n key、存储 key 全部加插件名前缀（如 `my-plugin-`、`myPlugin`、`2048-plugin-<name>`），避免与内置模块冲突
- 顶层只做定义赋值，**不要**在顶层执行副作用：导入校验会用 `new Function` 执行一次文件，之后还会作为脚本再执行一次
- 单文件插件最终以 Blob 脚本加载，顶层 `const` / `let` / `class` 会形成全局词法声明，重复安装同名插件会报重复声明。统一用 IIFE 包裹即可避免
- 不要在插件里覆盖已有全局对象（如 `window.i18n`、`window.ModuleLoader`）；需要扩展时新增自己的命名空间

#### 设置分区与排序

声明 `settingsSection` 后，加载器会自动生成「标题 + 卡片 + 挂载点」结构，挂载点为 `#settings-module-<id>`，插件只需把内容注入该挂载点。

自动生成的结构：

```html
<div class="setting-category" data-settings-section="myPlugin" data-settings-order="50">
    <h3 class="... category-title"><i class="fa-solid fa-puzzle-piece mr-2"></i><span data-i18n="myPluginSection"></span></h3>
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-2 shadow-sm">
        <div id="settings-module-myPlugin"><!-- 插件模板注入到这里 --></div>
    </div>
</div>
```

- 分区之间的分隔线由 `settings-dividers` 按可见性自动插入；不希望某元素上方出现分隔线时加 `data-divider="none"`
- 分区内边距与分隔线间距由全局样式统一控制，插件内容不要再自行加大的 `margin-top` / `margin-bottom`

内置分区的 `order` 如下，插件建议取 1–99 之间的未被占用值：

| order | 分区 |
|-------|------|
| 0 | 游戏与动画 |
| 10 | 外观 |
| 15 | 声音与振动 |
| 20 | AI 辅助 |
| 30 | 数据与同步 |
| 40 | 操作 |
| 100 | 插件 |

- 分区按 `order` 升序排列，值相同时顺序取决于加载顺序，**不要**与内置分区取相同值
- 未声明或非法 `order` 时按 `90` 处理
- 禁用插件时其分区自动隐藏，启用后恢复；分区标题取 `titleKey` 译文，缺失时回退 `title`、`displayName`、`name`
- 没有设置界面的插件可以不声明 `settingsSection`，此时用 `displayName` 作为列表显示名

#### DOM 模板约定

- `domTemplates` 的键必须是 `#` 开头的选择器，且该选择器在注入时已存在；否则会被记入 `missingMounts` 而不注入
- 单文件插件的 `domMounts` 自动取自 `domTemplates` 的键；不声明 `domTemplates` 时插件以 `domMode: 'none'` 运行
- 注入完成后才校验 `domIds`，最后调用 `init`。`init` 中可以直接 `document.getElementById`
- 每次“禁用 → 启用”都会重新注入模板，旧节点已销毁。事件监听不要只绑在 `init`，应把绑定逻辑抽成函数并在 `onEnable` 中复用（或改用挂载容器上的事件委托）
- 插件内容只能写进自己的挂载点，不要直接操作 `#settings-modal` 内的其他结构

#### 常用开发范式

**配置的读取、保存与重置**

```js
(function () {
    var KEY = '2048-plugin-my-plugin';
    var DEFAULT_STATE = { threshold: 1024, enabled: true };
    var state = Object.assign({}, DEFAULT_STATE);

    function loadState() {
        var stored = window.StorageSchema.read(KEY);
        if (stored.ok && stored.data) state = Object.assign({}, DEFAULT_STATE, stored.data);
    }

    function saveState() {
        window.StorageSchema.write(KEY, state);
    }

    function applyState() {
        var input = document.getElementById('my-plugin-threshold');
        if (input) input.value = String(state.threshold);
    }

    function handleReset() {
        state = Object.assign({}, DEFAULT_STATE);
        saveState();
        applyState();
    }

    function init() {
        loadState();
        applyState();
        if (window.ModuleHooks) window.ModuleHooks.on('settings:reset', handleReset);
    }

    window.myPlugin = {
        name: 'myPlugin',
        version: '1.0.0',
        domTemplates: {
            '#settings-module-myPlugin':
                '<input id="my-plugin-threshold" type="number" class="w-20 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs">'
        },
        domIds: ['my-plugin-threshold'],
        settingsSection: { id: 'myPlugin', title: 'My Plugin', icon: 'fa-solid fa-sliders', order: 50 },
        init: init,
        onEnable: init
    };
})();
```

`settings:reset` 是全局“恢复默认设置”的入口，插件应把自身配置也重置，避免用户重置后仍保留插件修改。

**自定义弹窗**

弹窗模板挂在 `#module-dom-root`，根节点用 `role="dialog"`，内层第一个子元素必须带 `scale-95 opacity-0`，否则 `showModal` 没有过渡动画：

```js
domTemplates: {
    '#module-dom-root': [
        '<div id="my-plugin-modal" role="dialog" aria-modal="true" class="fixed inset-0 flex items-center justify-center bg-black/50 z-50 hidden">',
        '  <div class="relative bg-gray-50 dark:bg-dark-surface rounded-lg p-6 w-full max-w-md shadow-xl transform transition-all duration-300 scale-95 opacity-0">',
        '    <h2 class="text-xl font-bold text-secondary dark:text-dark-text mb-3" data-i18n="myPluginTitle"></h2>',
        '    <p class="text-sm text-gray-600 dark:text-dark-muted" data-i18n="myPluginBody"></p>',
        '    <div class="flex justify-end mt-5">',
        '      <button id="my-plugin-close" type="button" class="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-md text-sm" data-i18n="done"></button>',
        '    </div>',
        '  </div>',
        '</div>'
    ].join('')
}
```

```js
function openMyModal() {
    if (typeof window.showModal === 'function') window.showModal('my-plugin-modal');
}

function closeMyModal() {
    if (typeof window.hideModal === 'function') window.hideModal('my-plugin-modal');
}

function setupModal() {
    var button = document.getElementById('my-plugin-close');
    if (button) button.addEventListener('click', closeMyModal);
    if (typeof window.registerModuleModal === 'function') {
        window.registerModuleModal('my-plugin-modal', {
            isOpen: function (modal) { return !modal.classList.contains('hidden'); },
            close: closeMyModal,
            lockScroll: true,
            blocksMove: true
        });
    }
}
```

注册 `blocksMove: true` 后，弹窗打开时方向键不会移动棋盘，Esc 与浏览器返回键会自动走 `close`。

**事件订阅与钩子**

```js
var scope = null;

function bindEvents() {
    if (scope) return;
    scope = window.ModuleHooks.createScope();
    scope.on('game:merge', function (payload) {
        if (payload && payload.value >= 1024) { /* 大数合并时做点什么 */ }
    });
    scope.on('game:init', function () { /* 新开局时重置插件 UI */ });
    scope.registerHook('game:allowModalMove', function () {
        var modal = document.getElementById('my-plugin-modal');
        return !!(modal && !modal.classList.contains('hidden'));
    });
}

function unbindEvents() {
    if (scope) {
        scope.dispose();
        scope = null;
    }
}
```

- `emit` 同步调用订阅者，单个处理器抛错会被捕获并打印警告，不影响其他订阅
- `on(name, handler, { replay: true })` 可立即拿到最近一次带 `retain` 的事件载荷（如 `game:message`）
- 钩子按 `priority` 从大到小执行，返回首个非 `undefined` 值

**复用内置能力**

```js
if (window.soundEffects) window.soundEffects.play('win');

var rows = window.gameState.grid.length;
var chance = (typeof config !== 'undefined' && config.difficultySettings)
    ? config.difficultySettings.easy.fourProbability
    : null;

window.ModuleLoader.loadOnDemand('dataTransfer').then(function () {
    if (window.dataTransfer) window.dataTransfer.exportGameData();
});
```

延迟加载的内置模块先 `loadOnDemand` 再使用，并用 `if (window.xxx)` 守卫。

**调用 AI（`window.GameAPI.ai`）**

无需关心 `aiRequest` 是否已经加载，接口会按需加载并复用设置页中的 API 地址、密钥和模型：

```js
var ai = window.GameAPI.ai;

ai.getStatus();

ai.ask('用一句话说明当前棋局应该优先防守哪里', {
    system: '你是 2048 游戏助手，回答不超过 50 字。',
    temperature: 0.3,
    maxTokens: 200,
    timeout: 30000
}).then(function (result) {
    if (!result.success) {
        console.warn('AI 调用失败', result.error, result.message);
        return;
    }
    console.log(result.content);
});

ai.chat([
    { role: 'system', content: '只输出 JSON。' },
    { role: 'user', content: '给出下一步建议。' }
], {
    json: true,
    signal: controller.signal
});
```

- `ai.ask(prompt, options)`：单轮提问；`options.messages` 可携带历史消息，`system` 可附加系统提示
- `ai.chat(messages, options)`：直接传入 `{ role, content }[]`，支持 `system` / `user` / `assistant`
- `options` 还支持 `temperature`、`maxTokens`、`topP`、`presencePenalty`、`frequencyPenalty`、`responseFormat`、`json`、`timeout`、`signal`
- 返回 `{ success, content, message, data, usage, model, finishReason }`；失败时为 `{ success: false, error, message?, status? }`，`error` 是 i18n key（如 `aiApiNetworkError`、`aiApiRequestFailed`、`aiApiKeyEmpty`）
- `ai.getStatus()` 同步返回 `{ loaded, configured, errors, model, baseUrl, hasApiKey }`；`ai.ready()` 返回 Promise，可提前预加载
- `ai.analyze({ bestMoveOnly })` 复用内置棋局分析，返回 `{ success, analysis, bestMove, rawAnalysis }`；需要 `aiAnalysis` 模块
- `window.GameAPI.getGameState()` 可读取当前棋盘快照：`grid` 为数字矩阵（空格为 `0`），另含分数、难度、模式与结束状态
- 不要把密钥写进插件；统一使用用户在「设置 → AI 辅助」中配置的信息

**与设置页风格保持一致**

```html
<div class="flex flex-wrap items-center justify-between gap-2 px-2 py-2 text-left">
    <span class="text-sm text-gray-700 dark:text-dark-muted" data-i18n="myPluginLabel"></span>
    <input type="number" class="w-20 px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 text-xs">
    <button type="button" class="px-3 py-1 bg-primary hover:bg-primary/90 text-white rounded-md text-xs transition-colors" data-i18n="myPluginButton"></button>
</div>
```

- 文本色：`text-gray-700 dark:text-dark-muted`；辅助说明：`text-xs text-gray-500 dark:text-dark-muted`
- 输入框：`bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md`
- 主按钮：`bg-primary hover:bg-primary/90 text-white rounded-md`；次要按钮：`bg-gray-300 dark:bg-gray-700`
- 下拉框优先用原生 `<select>`；若复用页面已有的 `.custom-select` 结构，插入后需调用 `window.customSelect.init()` 绑定事件，并通过 `window.customSelect.refresh(customSelect)` 或 `window.customSelect.refreshByNative(nativeSelect)` 同步选中项
- 需要分隔线时给元素加 `data-divider="none"` 可跳过自动分隔线

#### 多语言

- `i18n` 字段支持 `zh` / `en` / `ja`，注册时会立即刷新页面上所有 `data-i18n` 节点，无需手动调用
- 静态文案优先用属性：`<span data-i18n="myPluginLabel"></span>`
- `data-i18n-mode` 可控制写入方式：默认 `text`（替换整个元素文本）、`span-text`（写入内部 `<span>`）、`icon+text`（保留图标，只替换文本）
- 动态文本用 `window.i18n.t('key')`，缺失时返回 `[key]` 形式，便于发现漏翻
- 回退顺序：当前语言 → 插件当前语言 → 内置 `zh` → 插件 `zh` → `[key]`；`t(key, params)` 按 `{name}` 形式替换，同名占位符只替换第一处
- 目录插件的文案文件是普通脚本，直接调用 `window.i18n.registerPluginTranslations('<name>', { zh, en, ja })`，加载器会在插件脚本之前执行它
- 单文件插件把同样的对象放进 `i18n` 字段即可，不加载额外文件
- 语言切换没有对外事件；由 JS 生成并缓存的文本需要自行在切换后重新渲染，静态 `data-i18n` 节点会自动更新

#### 数据持久化

- 优先使用 `StorageSchema.read(key)` / `write(key, value)`：写入会自动附加格式版本字段，读取返回 `{ ok, data, reason }`
- `read` 未命中时 `ok` 为 `false`、`reason` 为 `missing`，不要直接当作空对象使用
- 旧数据没有版本字段时返回 `legacy: true`，可据此做迁移；`reason: 'future'` 表示数据来自更高版本，不要强行覆盖
- 存储 key 用 `2048-plugin-<name>` 前缀，避免与游戏设置（`2048-setting-*`）和插件安装记录（`2048-installed-plugins`，IndexedDB 不可用时的回退）混淆
- 只存可 JSON 序列化的数据（不存函数、DOM、循环引用）；`localStorage` 容量有限，大对象应自行裁剪
- 不要整表清空 `localStorage`，也不要覆盖其他 key

#### 监听游戏事件

通过 `ModuleHooks` 订阅游戏与设置事件：

| 事件 | 触发时机 | payload |
|------|---------|---------|
| `game:move` | 每次有效移动 | `{ direction }` |
| `game:merge` | 发生合并 | `{ value }` |
| `game:win` / `game:loss` | 达成 2048 / 无路可走 | 无 |
| `game:message` | 结算与提示浮层显示/隐藏 | `{ visible, shareVisible }` |
| `game:pause` / `game:resume` | 暂停 / 继续 | 无 |
| `game:init` / `game:restart` | 初始化 / 重新开始 | 无 |
| `settings:reset` | 用户重置所有设置 | 无 |
| `theme:changed` | 主题切换完成 | 无 |
| `plugin:enabled` / `plugin:disabled` | 插件启停 | `{ name }` |

- 描述见上表；`emit` 同步执行所有订阅者，单个订阅者抛错会被捕获并打印警告，不影响其他订阅
- `on(name, handler, { replay: true })` 会立即收到最近一次带 `retain` 的事件载荷（如 `game:message`）
- 需要清理多个订阅时用 `var scope = ModuleHooks.createScope()`，在 `destroy` 中调用 `scope.dispose()`
- `settings:reset` 是插件恢复默认值的统一入口，建议都监听
- 可用钩子：`input:action`（`ctx = { action, event }`，返回 `true` 表示已处理）、`theme:apply`（`ctx = { theme, silent }`）、`game:allowModalMove`（返回 `true` 允许弹窗打开时移动）

#### 弹窗与样式

需要自己的弹窗时，复用页面现有结构即可：

- 根节点 `role="dialog"`，内层第一个子元素带 `scale-95 opacity-0`，`showModal(id)` / `hideModal(id)` 才有过渡效果
- 弹窗挂在 `#module-dom-root`，根节点建议 `z-50`、背景 `bg-black/50`
- `data-modal-layout` 控制布局重构：`manual` 由插件自行控制、`none` / `off` 跳过自动处理、`scroll` / `fixed` / `force` 强制「固定标题 + 滚动区」、缺省时只处理带 `overflow-y-auto` 的卡片
- 需要固定标题 + 独立滚动区时，在根节点加 `data-modal-layout="manual"` 并手动写 `.modal-header` 与 `[data-modal-body]`
- 标题下不需要分隔线时给根节点加 `data-modal-divider="none"`
- 需要接入 Esc、浏览器返回键与滚动锁时，调用 `registerModuleModal(id, { isOpen, close, lockScroll, blocksMove })`
- 单文件插件用 `css` 字段写内联样式（会注入 `<style data-installed-plugin="<name>">`）；目录插件用 `styles: [{ name, href, required, versionVar }]` 引用独立 CSS，并在样式首行写 `:root { --module-css-<name>-version: 1.0; }` 配合 `versionVar` 做版本校验
- 深色模式用 Tailwind 的 `dark:` 前缀；配色优先使用 `primary` / `secondary` / `dark-surface` / `dark-muted` 等既有色板
- 可用颜色：`primary`（#faa31b）、`secondary`（#8f7a66）、`easy` / `medium` / `hard`，深色对应 `dark-bg` / `dark-surface` / `dark-primary` / `dark-secondary` / `dark-text` / `dark-muted`
- 字体族 `font-game` 为游戏主字体，正文默认继承页面字体
- 避免全局通配选择器与 `!important`，样式尽量收敛到插件挂载点内

#### 调试与排错

| 现象 | 常见原因 | 处理 |
|------|---------|------|
| 安装提示无效 | 未赋值 `__installedPluginDefinition`、`name` 不合法、脚本报错 | 看控制台异常，核对 `name` 规则 |
| 提示重复 | `name` 与内置模块或目录插件重名 | 换名；已安装的单文件插件同名会走更新流程 |
| 列表中显示「加载失败」 | 语法错误、导出名与 `check` 不一致 | 修正后重新加载页面 |
| 设置分区空白 | `domTemplates` 键不是 `#` 选择器，或 `settingsSection.id` 与挂载点不一致 | 挂载点必须是 `#settings-module-<id>` |
| 禁用后再启用按钮无响应 | 事件绑定在已被移除的旧节点上 | 把绑定抽成函数并在 `onEnable` 重新执行 |
| 更新后界面仍是旧内容 | 新版 `init` 依赖旧节点，或未重新渲染 | 确保 `onEnable` 可独立初始化；必要时在更新确认后重新打开设置页 |
| 语言切换后文案不变 | 文本由 JS 生成并缓存 | 改用 `data-i18n`，或在切换后重新渲染 |

可用调试入口：

- `window.debugMode = true`：输出模块加载日志
- `window.PluginManager.list()`：查看插件的启用 / 加载 / 状态
- `window.ModuleLoader.getStatus(name)`：查看单个模块的加载状态
- `window.ModuleLoader.getFailure(name)` / `getFailures()`：读取加载失败原因
- `window.ModuleLoader.getStyleFailures()`：查看样式加载失败项
- `window.ModuleLoader.getResult()`：最近一次完整加载结果
- `window.ModuleLoader.isDomInjected(name)` / `getDomInfo(name)`：检查 DOM 模板是否注入成功
- `window.PluginInstaller.listInstalled()`：查看已安装的单文件插件
- `PluginManager.list()` 中 `status` 为 `pending` 表示尚未加载，`failed` 表示加载失败，`success` 表示运行中

#### 性能与清理

- 禁用或卸载时清除所有 `setTimeout` / `setInterval` / `requestAnimationFrame`，以及 `MutationObserver`、`ResizeObserver`
- 全局事件监听（`document` / `window`）必须在 `destroy` 中移除，否则会随每次启停不断累积
- 不要在插件里轮询游戏状态，优先订阅 `game:move` / `game:merge` 等事件
- 批量插入节点时先用 `DocumentFragment` 组装，再一次性挂载
- 频繁更新 UI 时合并到一帧内完成（`requestAnimationFrame`），避免布局抖动
- 避免修改 `#settings-modal`、`#game-container` 等核心节点的结构，只在自身挂载点内操作

#### 版本与更新

- `version` 会显示在插件管理列表中，建议使用语义化版本，功能变更后递增
- 单文件插件按 `name` 识别：同名导入视为更新，会提示确认并从旧版本切换到新版本；更新时旧版本的 `onDisable` / `destroy` 会先执行
- 更新只替换插件定义与源码，启用/禁用状态保持不变；若新版本改了 `settingsSection.id`，旧分区会被移除并新建
- 目录插件更新直接改文件并提升脚本内的版本常量；重名模块仍会被拒绝
- 卸载单文件插件会执行 `onDisable` / `destroy`，删除本地记录、释放 Blob 并注销模块，立即生效

### 生命周期与 API

#### 首次加载

1. 加载脚本，注册 i18n，加载样式
2. 将 `domTemplates` 注入 `domMounts`
3. 校验 `check` / `domIds` / `isDomReady`
4. 调用 `init`

#### 禁用与启用

- 禁用：调用 `onDisable` → `destroy` → 移除注入的 DOM → 隐藏设置分区 → 把禁用状态写入本地存储（刷新后也不会加载）
- 启用（脚本已加载）：重新注入 DOM → 调用 `onEnable`（不会再调用 `init`）
- 启用（刷新后处于禁用状态）：按需重新加载脚本，完整走一遍“首次加载”
- 因此 `onEnable` 必须能独立完成 UI 初始化，不能依赖 `init` 里一次性的绑定

#### 生命周期钩子

| 钩子 | 调用时机 | 典型用途 |
|------|---------|---------|
| `init` | 首次加载、DOM 注入完成 | 读取状态、渲染、绑定事件 |
| `onEnable` | 被重新启用 | 重建 UI 绑定、恢复状态 |
| `onDisable` | 被禁用 | 解绑事件、还原对游戏的修改 |
| `destroy` | 禁用或卸载 | 释放订阅、清理定时器 |
| `isDomReady` | 注入后校验 | 返回布尔值，判断依赖节点是否齐全 |

#### 可用 API 一览

以下接口都挂在 `window` 上，插件脚本加载完成后即可直接调用；标注返回 `Promise` 的接口需要 `await` 或 `.then`。

**模块与插件管理：`window.ModuleLoader`**

| 方法 | 说明 |
|------|------|
| `load(name)` | 加载指定模块，返回 `Promise` |
| `loadOnDemand(name, force)` | 按需加载模块，`force` 可忽略禁用状态；返回 `Promise` |
| `loadAll()` | 加载清单内全部模块，返回 `Promise` |
| `registerPlugin(entry)` | 运行时注册插件，返回规范化条目；`entry` 字段见[模块声明的常用字段](#安装插件) |
| `registerPlugins(entries)` | 批量注册，返回成功注册的条目数组 |
| `unregisterPlugin(name)` | 注销第三方插件，返回布尔值；内置模块不可注销 |
| `injectDom(name)` | 重新注入模块的 DOM 模板，返回 `Promise<boolean>` |
| `removeDom(name)` | 移除模块注入的 DOM，返回移除数量 |
| `isLoaded(name)` | 脚本是否已加载并初始化 |
| `getStatus(name)` | 模块状态：`success` / `failed` / `pending` / `not-found` 等（插件是否禁用看 `isPluginDisabled`） |
| `isModuleAvailable(name)` | 模块是否可用（含降级判断） |
| `getModuleInfo(name)` | 单个模块的详细信息 |
| `getManifestEntries()` | 当前清单条目（含运行时注册的插件） |
| `getRuntimePlugins()` | 仅运行时注册的插件条目 |
| `getManifestInfo()` / `getResult()` / `isLoadAllSettled()` | 清单版本、最近一次加载结果、是否已完成首次加载 |
| `getInjectedModules()` / `isDomInjected(name)` / `getDomInfo(name)` | DOM 注入情况 |
| `getFailure(name)` / `getFailures()` / `getRequiredFailures()` / `getOptionalFailures()` / `getStyleFailures()` | 各类失败信息 |
| `getUnavailableModules()` | 不可用模块列表 |
| `setPluginDisabled(name, disabled)` / `isPluginDisabled(name)` / `getDisabledPlugins()` | 插件启停状态，写入 `2048-disabled-plugins` |
| `registerFallback(name, value)` / `getOrFallback(name, fallback)` | 模块不可用时的降级实现 |
| `getLoadOnModules(anchor, eventName)` | 查询某个延迟加载触发点绑定的模块 |
| `getPluginBaseUrl()` | 插件目录的绝对地址 |
| `currentLoading` | 当前正在加载的模块名，空闲为 `null` |

**插件管理：`window.PluginManager`**

| 方法 | 说明 |
|------|------|
| `list()` | 返回第三方插件数组：`{ name, displayName, export, enabled, loaded, status, settingsSection }` |
| `enable(name)` | 启用插件，返回 `Promise<boolean>`；已加载时重新注入 DOM 并调用 `onEnable` |
| `disable(name)` | 禁用插件，返回布尔值；依次调用 `onDisable`、`destroy`，移除 DOM 并隐藏分区 |
| `isEnabled(name)` | 是否为已启用的第三方插件 |
| `register(entry)` / `registerMany(entries)` | 注册插件（等同 `ModuleLoader.registerPlugin` / `registerPlugins`） |
| `refreshSections()` | 刷新设置页分隔线 |
| `version` | 当前版本号 |

**插件安装：`window.PluginInstaller`**

| 方法 | 说明 |
|------|------|
| `installFromSource(source)` | 从源码字符串安装或更新插件，返回 `Promise<name>` |
| `uninstall(name, options)` | 卸载单文件插件，默认二次确认，`options.confirm === false` 可跳过；立即注销模块并移除分区，返回布尔值 |
| `listInstalled()` | 返回已安装记录：`[{ name, version }]` |
| `version` / `init()` | 版本号与初始化入口 |

**插件面板：`window.pluginPanel`**

| 方法 | 说明 |
|------|------|
| `open()` / `close()` | 打开/关闭插件管理弹窗 |
| `render()` | 重新渲染插件列表（保留现有节点，用于就地同步状态） |
| `version` / `init()` | 版本号与初始化入口 |

**国际化：`window.i18n`**

| 方法 | 说明 |
|------|------|
| `t(key, params)` | 读取翻译；`params` 用于替换 `{name}` 这类占位符；缺失返回 `[key]` |
| `getLang()` | 当前语言：`zh` / `en` / `ja`（`auto` 会解析为实际语言） |
| `setLang(lang)` | 切换语言并刷新页面文本，返回布尔值 |
| `registerPluginTranslations(name, data)` | 注册插件文案（`{ zh, en, ja }`），注册后立即刷新 `data-i18n` 节点 |
| `updateAllTranslations()` | 手动重新应用所有 `data-i18n` 文本 |
| `updateDynamicContent()` | 刷新模式、难度、分数等动态文案 |
| `clearTranslationCache()` | 清空翻译缓存 |
| `registerModule(name)` | 注册 i18n 内置模块表，仅供内置模块使用，插件请用 `registerPluginTranslations` |
| `version` / `init()` | 版本号与初始化入口 |

**事件总线：`window.ModuleHooks`**

| 方法 | 说明 |
|------|------|
| `on(name, handler, options)` | 订阅事件，返回取消函数；`options.replay === true` 时立即收到最近一次带 `retain` 的载荷 |
| `off(name, handler)` | 取消订阅 |
| `emit(name, payload, options)` | 派发事件；`options.retain === true` 会保留最后一次载荷 |
| `getLast(name)` | 读取被保留的载荷 |
| `registerHook(name, handler, priority)` | 注册可拦截的钩子，数值越大越优先，返回取消函数 |
| `invokeHook(name, ctx, fallback)` | 依次调用钩子，首个非 `undefined` 返回值生效 |
| `reduce(name, initial, ctx)` | 依次归约钩子返回值 |
| `createScope()` | 创建订阅作用域：`scope.on` / `scope.registerHook` / `scope.emit` / `scope.invokeHook` / `scope.dispose()` |
| `version` | 当前版本号 |

事件名与载荷见上一节「监听游戏事件」。内置钩子包括 `input:action`、`theme:apply`、`game:allowModalMove`。

**本地存储：`window.StorageSchema` 与 `window.SettingStore`**

| API | 说明 |
|-----|------|
| `StorageSchema.read(key)` | 返回 `{ ok, data, reason }`；`reason` 可能为 `missing`、`empty`、`parse`、`shape`、`version`、`future`、`unavailable`；旧数据无版本字段时返回 `legacy: true` |
| `StorageSchema.write(key, value)` | 对对象写入 `JSON.stringify` 并附加格式版本字段（数组等非对象值原样写入） |
| `StorageSchema.FORMAT_VERSION` / `VERSION_FIELD` | 当前格式版本与版本字段名 |
| `StorageSchema.notifySaveCorrupted(reason, version)` | 弹出存档损坏提示 |
| `SettingStore.get(key)` / `set(key, value)` | 读写单个游戏设置；键名需带 `2048-setting-` 前缀，旧键名（如 `2048-theme`）会自动映射，值按字符串原样存储 |
| `SettingStore.getAll()` / `keys()` | 读取全部设置键值（键为完整存储键） |
| `SettingStore.remove(key)` / `removeAll()` | 删除单个或全部设置 |
| `SettingStore.resolveKey(key)` / `migrate()` | 旧键名映射与迁移 |
| `window.SETTING_PREFIX` | 设置键前缀 `2048-setting-`，设置值以字符串存储 |

**弹窗、模块加载与设置页**

| API | 说明 |
|-----|------|
| `showModal(id)` / `hideModal(id)` | 打开/关闭弹窗，处理弹窗栈、焦点与过渡动画 |
| `registerModuleModal(id, options)` | 注册弹窗行为：`{ isOpen, close, lockScroll, blocksMove }` |
| `getModuleModal(id)` | 读取已注册的弹窗配置 |
| `isBlockingModuleModalOpen()` | 是否有声明 `blocksMove: true` 的弹窗处于打开状态，游戏移动会据此拦截 |
| `ensureModules(names)` | 确保指定模块已加载，返回 `Promise` |
| `ensureSettingsModules()` | 加载所有在设置页点击时触发的延迟模块 |
| `modulesReadyPromise` | 首次模块加载完成的 `Promise` |
| `settingsDividers.refresh()` | DOM 变化后重算设置页分隔线与间距 |
| `settingsDividers.init()` | 重新初始化分隔线监听 |
| `debugMode` | 设为 `true` 后模块加载过程输出日志 |

弹窗结构约定：根节点为 `role="dialog"`，内层第一个子元素带 `scale-95 opacity-0`；`data-modal-layout="manual"` 表示自行控制布局，`data-modal-layout="none"` 跳过自动重构，`data-modal-divider="none"` 去掉标题下划线。

**游戏状态与控制**

`window.gameState` 是游戏运行状态，修改后需调用 `window.saveGameState()` 才会持久化：

| 字段 | 说明 |
|------|------|
| `grid` | 二维数组。空格为 `null`（不是 `0`），非空格为 `{ value: number, id?: number }` 对象，`id` 用于 DOM 对齐，手动写入时保留 `id` 或交由 `renderTile` 分配。 |
| `gridSize` / `gridRows` / `gridCols` | 网格尺寸（正方形时三者一致） |
| `score` / `bestScore` | 当前分数 / 最高分 |
| `gameOver` / `gameWon` / `isPaused` / `isEndlessMode` | 结束、胜利、暂停、无尽模式标记 |
| `difficulty` | `easy` / `medium` / `hard` |
| `history` | 撤销栈，最多保存 `config.maxUndoSteps` 步 |
| `gpuAccelerationEnabled` / `tileAnimationEnabled` / `tileAppearAnimationEnabled` / `tileMoveAnimationEnabled` / `tileMergeAnimationEnabled` / `scorePopAnimationEnabled` | 动画开关 |
| `vibrationEnabled` / `vibrationMergeEnabled` / `vibrationWinEnabled` / `vibrationLossEnabled` | 振动开关 |

其他游戏入口：

| API | 说明 |
|-----|------|
| `config` | 游戏配置对象（内联脚本顶层 `const`，**不是** `window` 属性）。用 `typeof config !== 'undefined'` 守卫后访问 |
| `config.difficultySettings` | `{ easy, medium, hard }`，每项含 `fourProbability`、`scoreMultiplier` |
| `config.winningValue` / `initialTiles` / `maxUndoSteps` / `touchThreshold` / `animationDuration` | 胜利目标、初始方块数、最大撤销步数、触摸阈值、动画时长 |
| `saveGameState()` | 保存当前状态到本地存储 |
| `move(direction)` | 执行一次移动，`direction` 为 `up` / `down` / `left` / `right` |
| `togglePause()` | 暂停 / 继续游戏 |
| `initGame(isEndlessMode, gridRows, gridCols)` | 按指定参数重新开局 |
| `window.elements` | 常用 DOM 节点映射（`gridContainer`、`tileContainer`、`scoreDisplay`、`bestScoreDisplay`、`gameMessage`、`pauseMenu` 等） |
| `gameVersions` | 只读属性，在控制台输出所有模块版本 |

**内置模块的公开对象**

这些对象随模块加载可用。其中 `customTheme`、`dataTransfer`、`aiRequest`、`webrtcSync`、`pluginPanel` 属于延迟加载模块，首次使用前需 `ModuleLoader.loadOnDemand(name)` 或 `ensureModules([name])`，并做存在性判断；`bluetooth-sync.js` 未在清单中注册，默认不会加载。内部实现可能随版本调整，不建议依赖未列出的成员。

| 对象 | 常用成员 |
|------|---------|
| `window.customTheme` | `setupThemeCustomizer` / `loadCustomTheme` / `resetCustomTheme` / `activate` / `clearApplied` / `resetAll` / `updatePaletteRow` |
| `window.customSelect` | `init` / `refresh` / `refreshByNative` / `closeAll` / `close` / `expand` / `collapse` / `fallbackToNative` |
| `window.soundEffects` | `play(scene)` / `sync` / `reset`，`scene` 为 `move` / `merge` / `win` / `loss` |
| `window.tileFont` | `sync` / `reset` |
| `window.keybindings` | `resolveAction` / `render` / `reset` / `isCapturing` |
| `window.fullscreenMode` | `init` |
| `window.dataTransfer` | `exportGameData` / `importGameData` / `exportGameDataAsLink` / `exportGameDataAsFile` / `copyDataToClipboard` / `autoImportFromUrl` |
| `window.aiRequest` | `getConfig` / `saveConfig` / `validateConfig` / `sendRequest` / `setupSettings` |
| `window.aiAnalysis` | `setupAiAnalysis` / `analyzeGameState` / `requestGameAnalysis` |
| `window.webrtcSync` | `instance`（连接实例）、`init` |

内置模块会额外暴露 `window.<模块名>Version` 版本字符串，便于插件做兼容性判断；单文件插件可通过 `window.<name>.version` 或 `PluginInstaller.listInstalled()` 获取自身版本。

两种形态都运行在页面主上下文中，可直接使用上述任何全局 API。区别在于单文件插件会被 Blob 化加载，不能用相对路径引用图片、字体等附属资源，需要内联成 data URI 或使用绝对地址。

### 插件示例

仓库内置「难度调节器」插件（`plugins/difficulty-tuner/`），可调整各难度出 4 的概率与得分倍率，修改即时生效并持久化。它演示了：

- 通过 `domTemplates` 向 `#settings-module-difficultyTuner` 注入设置项
- 通过 `i18n.js` 注册中文、英文、日文文案
- 使用 `StorageSchema` 持久化插件状态
- 监听 `ModuleHooks` 的 `settings:reset` 事件恢复默认值
- 实现 `init` / `onEnable` / `onDisable` / `destroy` 生命周期

### 注意事项

- 插件拥有页面完整权限（可读写本地存储、发起网络请求），请仅安装可信插件
- 插件脚本与页面共享全局作用域，建议使用 IIFE 包裹或使用唯一变量名，避免与其他模块冲突
- 目录插件的顶层声明应可重复执行（使用 `var` 而非 `const` / `let`）：本地 `file://` 打开时，为在禁用状态下显示版本号，会额外加载一次插件脚本
- 单文件插件保存在 IndexedDB（不可用时回退 LocalStorage），清除站点数据会一并移除
- 插件名与已注册的目录模块重名时会被拒绝；单文件插件重名导入会走更新流程
- 禁用状态会被持久化，刷新后仍保持禁用，需在插件管理中手动启用
- 插件加载失败不会影响游戏本体，列表中会显示「加载失败」

## 键盘快捷键

下表为默认快捷键，除方向键与 Esc 固定可用外，其余按键均可在「设置 → 操作 → 快捷键设置」中重新绑定，并支持冲突检测。

| 快捷键 | 功能 |
|--------|------|
| **方向键 / WASD** | 移动方块 |
| **P / ESC** | 暂停 / 继续游戏 |
| **Ctrl / ⌘ + Z** | 撤销上一步（最多10步） |
| **R** | 重新开始游戏 |
| **N** | 切换到标准模式 |
| **E** | 切换到无尽模式 |
| **G** | 循环切换网格大小（3 / 4 / 5） |
| **L** | 打开AI分析面板 |
| **T** | 开始 / 暂停 / 继续 AI 自动操作 |

> 弹窗（设置、AI 分析、快捷键等）支持按 **Esc** 或浏览器返回键关闭最上层弹窗；若同时打开了多个弹窗，返回键会逐层关闭。

## 技术特性

- **前端技术**: HTML5、CSS3、原生JavaScript（ES6+）
- **样式框架**: Tailwind CSS（CDN）
- **图标库**: Font Awesome 6
- **响应式设计**: 媒体查询和Clamp函数
- **模块化架构**: 模块加载器 + Manifest 模块清单，支持按需加载、依赖校验、DOM 注入、模块 API 校验、样式校验与失败降级
- **样式模块化**: 功能样式拆分到 `css/modules/`，按模块按需加载
- **本地存储**: LocalStorage 保存游戏状态与设置；插件源码优先存入 IndexedDB，不可用时回退 LocalStorage
- **动画效果**: CSS transitions和keyframes
- **GPU加速**: 使用translateZ提升性能
- **跨设备通信**: WebRTC Data Channel + PeerJS（公共信令服务器，数据点对点）
- **数据压缩**: CompressionStream / DecompressionStream 用于分享链接与手动连接码
- **设备能力**: Wake Lock API、Vibration API、Fullscreen API、Web Share API
- **声音**: Web Audio API 实时合成内置音效，自定义音频解码后经 AudioBufferSourceNode 播放
- **字体加载**: FontFace API 按需加载自托管的数字子集 woff2，未加载时自动回退系统字体
- **分享图生成**: Canvas 2D 绘制战绩图片
- **PWA**: Service Worker 预缓存应用外壳，多语言 manifest 可安装到桌面
- **国际化**: i18n 模块化翻译（zh / en / ja），支持运行时切换
- **插件系统**: 运行时模块注册（`ModuleLoader.registerPlugin`）+ 单文件导入（Blob 模块），支持全页拖拽安装、启停、禁用后保留名称与版本、插件数据 IndexedDB 持久化、设置分区合并与插件 i18n 动态注册
- **弹窗导航**: 模态框栈 + History 守卫，Esc 与浏览器返回键都能关闭最上层弹窗
- **无障碍**: ARIA标签和键盘导航支持

## 浏览器支持

- ✅ Chrome 99+
- ✅ Edge 99+
- ✅ Firefox 97+
- ✅ Safari 15.4+
- ✅ iOS Safari 15.4+
- ✅ Android Chrome 99+

> 游戏启动时会检测 Promise、Fetch、CSS `@layer`、可选链等特性，不满足时会显示浏览器兼容提示。局域网同步需要支持 WebRTC 的浏览器，并需要能够访问 PeerJS 公共信令服务器；屏幕常亮依赖 Wake Lock API，不支持时会自动忽略；振动反馈需要支持 Vibration API 的设备；分享链接的压缩导出依赖 CompressionStream / DecompressionStream，不支持时会回退或提示。
>
> 声音效果依赖 Web Audio API，不支持时不会播放且不影响游戏；滑块字体依赖 FontFace API，加载失败会自动回退系统字体；PWA 离线缓存与系统分享需要 HTTPS（或 localhost）环境。

## 项目结构

```
2048-game/
├── index.html                  # 主HTML文件（游戏入口、UI结构与核心游戏逻辑）
├── favicon.ico                 # 网站图标
├── sw.js                       # Service Worker（离线缓存与预缓存清单）
├── manifest/                   # PWA 清单（中文 / 英文 / 日文）
│   ├── manifest.webmanifest
│   ├── manifest.en.webmanifest
│   └── manifest.ja.webmanifest
├── icons/                      # PWA 图标
├── fonts/                      # 滑块数字字体（自托管、仅含 0-9 的子集）
│   ├── Inter-700.woff2
│   ├── Nunito-700.woff2
│   ├── PressStart2P-400.woff2
│   └── JetBrainsMono-700.woff2
├── css/
│   ├── 2048.css                # 主样式表
│   └── modules/                # 功能模块样式（按需加载）
│       ├── ai-analysis.css
│       ├── custom-select.css
│       ├── custom-theme.css
│       └── webrtc-sync.css
├── features/                   # 功能模块目录（由 module-loader.js 统一加载）
    ├── manifest.js             # 模块清单（声明模块、依赖、DOM 挂载与样式）
    ├── module-loader.js        # 模块加载器（按需加载、依赖校验、DOM 注入、失败降级）
    ├── module-bridge.js        # 加载器桥接与模块就绪状态
    ├── custom-theme-boot.js    # 首屏主题与加载屏主题预应用（避免主题闪烁，提供共用颜色工具）
    ├── pwa.js                  # PWA 清单切换与 Service Worker 注册
    ├── i18n.js                 # 国际化多语言支持（zh / en / ja）
    ├── tile-font.js            # 滑块字体切换、按需加载与失败回退
    ├── sound-effects.js        # 声音合成、音量、分项开关与自定义音频
    ├── custom-page-title.js    # 自定义网页标题（占位符替换）
    ├── custom-select.js        # 自定义下拉选择器组件与控件行响应式自动标记
    ├── custom-theme.js         # 自定义主题颜色、实时预览、主题导入/导出
    ├── data-transfer.js        # 数据导入/导出（Base64 / Base91 / 链接 / 文件）
    ├── fullscreen-mode.js      # 全屏模式切换
    ├── keybindings.js          # 快捷键设置弹窗与入口（DOM 模板）
    ├── share-victory.js        # 获胜战绩分享图生成与分享
    ├── ai-analysis.js          # AI/算法分析（最佳移动、合并机会、状态评估）
    ├── ai-autoplay.js          # AI 自动操作（运行控制、状态徽标、屏幕常亮）
    ├── ai-request.js           # AI API 请求与 API 设置管理
    ├── webrtc-sync.js          # 局域网同步（WebRTC Data Channel + PeerJS）
    ├── storage-schema.js       # 带格式版本号的本地存储读写
    ├── module-events.js        # 模块事件总线与钩子（ModuleHooks）
    ├── settings-dividers.js    # 设置页分隔线按可见性自动刷新
    ├── modal-layout.js         # 模态框“固定标题 + 独立滚动区”布局统一
    ├── plugin-manager.js       # 第三方插件启停与状态查询
    ├── plugin-panel.js         # 插件管理弹窗与插件列表
    ├── plugin-storage.js       # 插件持久化（IndexedDB 优先，localStorage 回退）
    └── plugin-installer.js     # 单文件插件导入、全页拖拽安装、持久化与卸载
├── plugins/                    # 第三方插件目录
│   ├── manifest.js             # 插件清单（声明目录插件）
│   └── difficulty-tuner/       # 示例插件：难度调节器
│       ├── plugin.js           # 插件逻辑、DOM 模板与生命周期
│       ├── i18n.js             # 插件多语言文案
│       └── style.css           # 插件样式
```

## 贡献指南

欢迎对项目进行改进和扩展！

1. **报告问题**
   - 使用GitHub Issues报告bug或提出建议
   - 请提供详细的复现步骤和预期行为

2. **提交改进**
   - Fork项目仓库
   - 创建特性分支
   - 提交清晰的提交信息
   - 创建Pull Request

3. **代码规范**
   - 保持代码清晰
   - 遵循现有的代码风格
   - 新增功能模块时，请在 `features/manifest.js` 中注册模块、依赖、DOM 挂载与样式，并遵循现有的模块加载器约定
   - 新增非核心功能请新建独立 js 文件；开发插件可参考[插件系统](#插件系统)章节
   - 确保新功能在主流浏览器上正常工作

## 致谢

感谢所有贡献者和测试者！

---

享受游戏吧！滑动之间，数字新生 🎮
