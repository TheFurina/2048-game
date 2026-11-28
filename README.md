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
  - 卸载插件（刷新页面后彻底移除）

## 插件系统

项目提供第三方插件机制：插件以独立模块运行，可向设置页添加自己的分区与设置项，并监听游戏与模块事件。插件有两种形态：

- **目录插件**：放在 `plugins/` 目录，并在 `plugins/manifest.js` 中声明
- **单文件插件**：在「设置 → 插件 → 管理插件」中直接导入一个 `.js` 文件，无需修改任何源码或清单

### 插件管理

**入口**：设置 → 插件 → 管理插件

- **插件列表**: 每个第三方插件显示名称、版本与状态（已加载 / 未加载 / 已禁用 / 加载失败）
- **启用/禁用**: 通过开关即时启停插件；禁用会执行 `onDisable` 与 `destroy`，并隐藏插件添加的设置分区
- **卸载**: 单文件插件可点击「卸载」移除，刷新页面后彻底删除
- **安装插件文件**: 导入本地的单文件插件
- **安全提示**: 插件代码拥有页面完整权限，仅安装可信来源的插件

插件显示名按以下优先级解析：`settingsSection.titleKey` 的译文 → `settingsSection.title` → `displayName` → `name`。

### 安装插件

#### 方式一：单文件导入（推荐）

1. 打开「设置 → 插件 → 管理插件」
2. 点击「安装插件文件」，选择 `.js` 文件
3. 安装成功后插件立即注册并出现在列表中

单文件插件的源码会保存到本地存储（`2048-installed-plugins`），下次打开页面时自动加载。导入时脚本会先执行一次用于校验，因此插件文件顶层应只做定义与导出，避免产生副作用。

#### 方式二：目录 + 清单

1. 在 `plugins/` 下创建插件目录，例如 `plugins/my-plugin/`
2. 在 `plugins/manifest.js` 的 `modules` 数组中追加模块声明
3. 刷新页面

```js
window.__pluginManifest = {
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
| `i18n` | 插件文案脚本路径，可传字符串或数组 |
| `styles` | 样式表列表，元素为 `{ name, href, required }` |
| `export` / `check` | 导出对象名；`check` 用于脚本加载后的可用性校验 |
| `domMode` | `unified`（由加载器注入 DOM）/ `self` / `none` |
| `domMounts` | DOM 模板注入的挂载点选择器 |
| `domIds` | 插件依赖的 DOM id，用于就绪校验 |
| `init` | 初始化函数名，默认 `init` |
| `settingsSection` | 在设置页创建的分区，见下表 |
| `moduleApiVersion` | 模块 API 版本，当前为 `2` |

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
| `version` | 否 | 版本号，默认 `1.0` |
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

### 生命周期与 API

加载顺序：

1. 加载脚本，注册 i18n 与样式
2. 将 `domTemplates` 注入 `domMounts`
3. 校验 `check` / `domIds` / `isDomReady`
4. 调用 `init`
5. 禁用时调用 `onDisable` → `destroy`；重新启用时调用 `onEnable`

插件可直接使用的全局 API：

- `window.i18n.t(key, params)`：读取翻译
- `window.i18n.registerPluginTranslations(name, { zh, en, ja })`：注册插件文案
- `window.StorageSchema.read(key)` / `write(key, value)`：带格式版本号的本地存储读写
- `window.ModuleHooks.on(event, handler)` / `emit(event, payload)`：模块事件，如 `settings:reset`、`plugin:enabled`
- `window.settingsDividers.refresh()`：DOM 变化后刷新设置页分隔线
- `window.showModal(id)` / `hideModal(id)`：打开/关闭弹窗，自动处理弹窗栈与返回键
- `window.PluginManager`：`list` / `enable` / `disable` / `register` / `registerMany`
- `window.ModuleLoader.registerPlugin(entry)`：运行时注册一个模块或插件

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
- 单文件插件保存在浏览器本地存储中，清除站点数据会一并移除
- 插件名与已注册模块重名时会被拒绝；卸载后需刷新页面才能彻底移除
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
- **本地存储**: 使用 LocalStorage 保存游戏状态与设置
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
- **插件系统**: 运行时模块注册（`ModuleLoader.registerPlugin`）+ 单文件导入（Blob 模块），支持启停、设置分区合并与插件 i18n 动态注册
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
    ├── custom-theme-boot.js    # 首屏主题预应用（避免主题闪烁）
    ├── pwa.js                  # PWA 清单切换与 Service Worker 注册
    ├── i18n.js                 # 国际化多语言支持（zh / en / ja）
    ├── tile-font.js            # 滑块字体切换、按需加载与失败回退
    ├── sound-effects.js        # 声音合成、音量、分项开关与自定义音频
    ├── custom-page-title.js    # 自定义网页标题（占位符替换）
    ├── custom-select.js        # 自定义下拉选择器组件
    ├── custom-theme.js         # 自定义主题颜色、主题导入/导出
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
    └── plugin-installer.js     # 单文件插件导入、持久化与卸载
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
