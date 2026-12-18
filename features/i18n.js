const i18nVersion = '2.5.0';
window.i18nVersion = i18nVersion;
const TILE_LEVELS = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384, 32768];
function buildTileKeys(lang) {
    const result = {};
    for (let i = 0; i < TILE_LEVELS.length; i++) {
        const n = TILE_LEVELS[i];
        if (lang === 'en') {
            result['tile' + n + 'Bg'] = 'Tile ' + n + ' Background';
            result['tile' + n + 'Text'] = 'Tile ' + n + ' Text Color';
        } else if (lang === 'ja') {
            result['tile' + n + 'Bg'] = 'タイル ' + n + ' 背景色';
            result['tile' + n + 'Text'] = 'タイル ' + n + ' 文字色';
        } else {
            result['tile' + n + 'Bg'] = '数字 ' + n + ' 背景色';
            result['tile' + n + 'Text'] = '数字 ' + n + ' 文字颜色';
        }
    }
    return result;
}
const translations = {
    zh: {
        ...buildTileKeys('zh'),
        gameTitle: '2048',
        pageTitle: '2048 游戏',
        customPageTitle: '网页标题',
        customPageTitleHelp: '查看可用占位符',
        customPageTitlePlaceholder: '留空则显示默认动态标题',
        customPageTitlePlaceholders: '{pageTitle}：游戏名称\n{mode}：当前模式\n{difficulty}：当前难度\n{gridRows}：网格行数\n{gridCols}：网格列数\n{grid}：网格尺寸，如 4×4\n{score}：当前分数',
        gameDescription: '滑动合并方块，创建2048！',
        newGame: '标准模式',
        endlessMode: '无尽模式',
        undo: '撤销',
        pause: '暂停',
        resume: '继续游戏',
        continueGame: '继续游戏',
        restart: '重新开始',
        settings: '设置',
        gridSize: '网格大小:',
        difficulty: '难度选择:',
        easy: '简单',
        medium: '中等',
        hard: '困难',
        custom: '自定义',
        score: '分数',
        bestScore: '最高分',
        modeDescription: '当前模式：',
        difficultyDescription: '当前难度：',
        standardMode: '标准模式 - 达到2048获胜',
        endlessModeDesc: '无尽模式 - 尽可能获得高分',
        grid: '网格',
        gameWon: '恭喜你获胜！',
        gameWonText: '你达到了2048分，继续游戏将自动切换为无尽模式，也可以重新开始。',
        shareVictory: '分享战绩',
        shareVictoryText: '我在 2048 中获得了 {score} 分，快来挑战我吧！',
        shareVictoryFailed: '生成分享图片失败，请稍后重试',
        gameOver: '游戏结束！',
        gameOverText: '无法进行任何移动。',
        tryAgain: '再玩一次',
        toggleControls: '收起控制',
        expandControls: '展开控制',
        rotateHintTitle: '请旋转至竖屏以获得最佳体验',
        exitFullscreen: '退出全屏',
        gameAndAnimation: '游戏',
        gpuAcceleration: 'GPU加速',
        vibration: '振动反馈',
        tileAnimation: '滑块动画',
        scorePopAnimation: '分数跳字动画',
        appearanceAndSound: '外观',
        sound: '声音与振动',
        theme: '主题',
        dataAndSync: '数据与同步',
        pluginManagerSection: '插件',
        pluginManagerOpen: '管理插件',
        pluginPanelClose: '关闭插件管理',
        pluginPanelEmpty: '未发现第三方插件',
        pluginPanelHint: '可直接导入单文件插件，或放到 plugins 目录并在 manifest 中声明',
        pluginStatusLoaded: '已加载',
        pluginStatusDisabled: '已禁用',
        pluginStatusFailed: '加载失败',
        pluginStatusPending: '未加载',
        pluginInstallButton: '安装插件文件',
        pluginInstallHint: '仅安装可信插件：插件代码拥有页面完整权限。也可将 .js 文件拖到窗口内的高亮区域安装',
        pluginDropHint: '拖到此处松开以安装插件',
        pluginDropInvalidType: '仅支持 .js 插件文件',
        pluginInstalling: '正在安装插件…',
        pluginInstallSuccess: '已安装 {name}',
        pluginInstallInvalid: '不是有效的插件文件',
        pluginInstallDuplicate: '该插件已存在，请刷新页面后重试',
        pluginUpdateConfirm: '已安装 {name} v{from}，是否更新到 v{to}？',
        pluginUpdateSuccess: '已更新 {name} 至 v{version}',
        pluginUninstallButton: '卸载',
        pluginUninstallConfirm: '确定卸载插件 {name}？刷新页面后彻底移除',
        pluginUninstallDone: '已卸载 {name}',
        pluginStorageWriteError: '插件数据保存失败，本次安装、更新或卸载未生效。请检查浏览器存储权限后重试。',
        pluginStorageQuotaError: '插件存储空间已满或被浏览器阻止，本次更改未生效。请清理浏览器存储空间或检查隐私模式后重试。',
        pluginStorageMigrationError: '旧插件数据迁移失败，原数据仍保留在浏览器存储中。请清理存储空间后重新加载页面重试。',
        pluginStorageReadError: '插件数据读取失败，请检查浏览器存储权限或可用空间后重新加载页面。',
        dataTransfer: '数据管理',
        exportData: '导出数据',
        importData: '导入数据',
        dataTextareaPlaceholder: '在此复制导出的数据或输入要导入的数据...',
        customGrid: '自定义网格大小',
        gridSizeInput: '请输入网格大小 (3-10):',
        squareGrid: '正方形网格 (锁定宽高比)',
        apply: '应用',
        cancel: '取消',
        confirm: '确认',
        resetSettings: '重置所有设置',
        versionInfo: '2048 v{version} | by TheFurina',
        github: 'Github',
        footer: '滑动之间 数字新生',
        customTheme: '自定义主题',
        save: '保存',
        reset: '重置',
        language: '语言',
        auto: '跟随浏览器',
        chinese: '中文',
        english: 'English',
        japanese: '日本語',
        confirmReset: '确定要重置所有设置吗？',
        confirmRestart: '重新开始将重置当前游戏进度，确定要继续吗？',
        confirmModeSwitch: '切换到{mode}将重置当前游戏进度，确定要继续吗？',
        confirmGridChange: '切换棋盘大小将重置当前游戏进度，确定要继续吗？',
        confirmImport: '确定要导入数据吗？这将覆盖当前游戏状态。',
        confirmImportSettings: '导入的数据包含设置信息，是否覆盖当前设置？',
        storageCorruptedTitle: '存档损坏',
        storageCorruptedText: '检测到本地存档已损坏，已为你开始新游戏。',
        storageVersionUnsupported: '存档版本（v{version}）高于当前支持版本，已为你开始新游戏。',
        exportFailed: '导出游戏数据失败:',
        importFailed: '导入失败：',
        importSuccess: '数据导入成功！',
        noUndo: '无法撤销（没有历史记录）',
        undoSteps: '撤销上一步（可撤销 {steps} 步）',
        vibrationWarning: '当前浏览器不支持振动功能',
        mergeVibration: '合并振动',
        winVibration: '获胜振动',
        lossVibration: '失败振动',
        appearAnimation: '新滑块出现动画',
        moveAnimation: '滑块移动动画',
        mergeAnimation: '滑块合并动画',
        loading: '加载中...',
        moduleLoading: '正在加载资源...',
        loadingFailed: '资源加载失败',
        loadingFailedDetail: '请检查网络连接后刷新页面',
        moduleLoaderFailedDetail: '模块加载器加载失败，请检查网络连接后刷新页面',
        reloadPage: '重新加载',
        error: '错误',
        success: '成功',
        warning: '警告',
        gamePaused: '游戏暂停',
        notAvailable: '不可用',
        followBrowser: '跟随浏览器',
        lightTheme: '浅色',
        darkTheme: '深色',
        done: '完成',
        notSet: '未设置'
    },
    en: {
        ...buildTileKeys('en'),
        gameTitle: '2048',
        pageTitle: '2048 Game',
        customPageTitle: 'Page Title',
        customPageTitleHelp: 'View available placeholders',
        customPageTitlePlaceholder: 'Leave blank to use the default dynamic title',
        customPageTitlePlaceholders: '{pageTitle}: Game name\n{mode}: Current mode\n{difficulty}: Current difficulty\n{gridRows}: Grid rows\n{gridCols}: Grid columns\n{grid}: Grid size, e.g. 4×4\n{score}: Current score',
        gameDescription: 'Swipe to merge tiles and create 2048!',
        newGame: 'Standard Mode',
        endlessMode: 'Endless Mode',
        undo: 'Undo',
        pause: 'Pause',
        resume: 'Resume Game',
        continueGame: 'Continue Game',
        restart: 'Restart',
        settings: 'Settings',
        gridSize: 'Grid Size:',
        difficulty: 'Difficulty:',
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard',
        custom: 'Custom',
        score: 'Score',
        bestScore: 'Best Score',
        modeDescription: 'Current Mode: ',
        difficultyDescription: 'Current Difficulty: ',
        standardMode: 'Standard Mode - Reach 2048 to win',
        endlessModeDesc: 'Endless Mode - Get as high a score as possible',
        grid: 'grid',
        gameWon: 'Congratulations!',
        gameWonText: 'You reached 2048! Continuing will automatically switch to Endless Mode, or you can start over.',
        shareVictory: 'Share Result',
        shareVictoryText: 'I scored {score} points in 2048! Can you beat me?',
        shareVictoryFailed: 'Failed to generate the share image. Please try again later.',
        gameOver: 'Game Over!',
        gameOverText: 'No more moves available.',
        tryAgain: 'Play Again',
        toggleControls: 'Hide Controls',
        expandControls: 'Show Controls',
        rotateHintTitle: 'Please rotate to portrait for the best experience',
        exitFullscreen: 'Exit Fullscreen',
        gameAndAnimation: 'Game',
        gpuAcceleration: 'GPU Acceleration',
        vibration: 'Vibration Feedback',
        tileAnimation: 'Tile Animation',
        scorePopAnimation: 'Score Pop Animation',
        appearanceAndSound: 'Appearance',
        sound: 'Sound & Vibration',
        theme: 'Theme',
        dataAndSync: 'Data & Sync',
        pluginManagerSection: 'Plugins',
        pluginManagerOpen: 'Manage plugins',
        pluginPanelClose: 'Close plugin manager',
        pluginPanelEmpty: 'No third-party plugins found',
        pluginPanelHint: 'Import a single-file plugin here, or place it in the plugins folder and declare it in the manifest',
        pluginStatusLoaded: 'Loaded',
        pluginStatusDisabled: 'Disabled',
        pluginStatusFailed: 'Failed',
        pluginStatusPending: 'Not loaded',
        pluginInstallButton: 'Install plugin file',
        pluginInstallHint: 'Only install trusted plugins: plugin code has full page privileges. You can also drag a .js file onto the highlighted area to install',
        pluginDropHint: 'Drop here to install the plugin',
        pluginDropInvalidType: 'Only .js plugin files are supported',
        pluginInstalling: 'Installing plugin…',
        pluginInstallSuccess: 'Installed {name}',
        pluginInstallInvalid: 'Not a valid plugin file',
        pluginInstallDuplicate: 'This plugin already exists. Refresh the page and try again',
        pluginUpdateConfirm: 'Update {name} from v{from} to v{to}?',
        pluginUpdateSuccess: 'Updated {name} to v{version}',
        pluginUninstallButton: 'Uninstall',
        pluginUninstallConfirm: 'Uninstall plugin {name}? It is fully removed after a page refresh',
        pluginUninstallDone: 'Uninstalled {name}',
        pluginStorageWriteError: 'Plugin data could not be saved. This install, update, or uninstall was not applied. Check browser storage permission and try again.',
        pluginStorageQuotaError: 'Plugin storage is full or blocked by the browser. This change was not applied. Free storage space or check privacy mode and try again.',
        pluginStorageMigrationError: 'Legacy plugin data could not be migrated. The original data is still kept in browser storage. Free space and reload to try again.',
        pluginStorageReadError: 'Plugin data could not be read. Check browser storage permission or available space and reload the page.',
        dataTransfer: 'Data Management',
        exportData: 'Export Data',
        importData: 'Import Data',
        dataTextareaPlaceholder: 'Copy exported data here or paste data to import...',
        customGrid: 'Custom Grid Size',
        gridSizeInput: 'Please enter grid size (3-10):',
        squareGrid: 'Square Grid (Lock aspect ratio)',
        apply: 'Apply',
        cancel: 'Cancel',
        confirm: 'Confirm',
        resetSettings: 'Reset All Settings',
        versionInfo: '2048 v{version} | by TheFurina',
        github: 'Github',
        footer: 'Numbers reborn with each swipe',
        customTheme: 'Custom Theme',
        save: 'Save',
        reset: 'Reset',
        language: 'Language',
        auto: 'Follow Browser',
        chinese: '中文',
        english: 'English',
        japanese: '日本語',
        confirmReset: 'Are you sure you want to reset all settings?',
        confirmRestart: 'Restarting will reset your current game progress. Are you sure you want to continue?',
        confirmModeSwitch: 'Switching to {mode} will reset your current game progress. Are you sure you want to continue?',
        confirmGridChange: 'Changing grid size will reset your current game progress. Are you sure you want to continue?',
        confirmImport: 'Are you sure you want to import data? This will overwrite your current game state.',
        confirmImportSettings: 'The imported data contains settings information. Do you want to overwrite your current settings?',
        storageCorruptedTitle: 'Save Data Corrupted',
        storageCorruptedText: 'Your local save data is corrupted. A new game has been started.',
        storageVersionUnsupported: 'Your save version (v{version}) is newer than this game supports. A new game has been started.',
        exportFailed: 'Failed to export game data:',
        importFailed: 'Import failed: ',
        importSuccess: 'Data imported successfully!',
        noUndo: 'Cannot undo (no history)',
        undoSteps: 'Undo last move (can undo {steps} steps)',
        vibrationWarning: 'Vibration is not supported in this browser',
        mergeVibration: 'Merge Vibration',
        winVibration: 'Win Vibration',
        lossVibration: 'Loss Vibration',
        appearAnimation: 'New Tile Appear Animation',
        moveAnimation: 'Tile Move Animation',
        mergeAnimation: 'Tile Merge Animation',
        loading: 'Loading...',
        moduleLoading: 'Loading resources...',
        loadingFailed: 'Failed to load resources',
        loadingFailedDetail: 'Check your network connection and refresh the page',
        moduleLoaderFailedDetail: 'The module loader failed to load. Check your network and refresh the page',
        reloadPage: 'Reload',
        error: 'Error',
        success: 'Success',
        warning: 'Warning',
        gamePaused: 'Game Paused',
        notAvailable: 'Not Available',
        followBrowser: 'Follow Browser',
        lightTheme: 'Light',
        darkTheme: 'Dark',
        done: 'Done',
        notSet: 'Not set'
    },
    ja: {
        ...buildTileKeys('ja'),
        gameTitle: '2048',
        pageTitle: '2048 ゲーム',
        customPageTitle: 'ページタイトル',
        customPageTitleHelp: '使用可能なプレースホルダーを表示',
        customPageTitlePlaceholder: '空欄の場合はデフォルトの動的タイトルを使用',
        customPageTitlePlaceholders: '{pageTitle}：ゲーム名\n{mode}：現在のモード\n{difficulty}：現在の難易度\n{gridRows}：グリッドの行数\n{gridCols}：グリッドの列数\n{grid}：グリッドサイズ（例：4×4）\n{score}：現在のスコア',
        gameDescription: 'スワイプしてタイルをマージし、2048を作ろう！',
        newGame: 'スタンダードモード',
        endlessMode: 'エンドレスモード',
        undo: '元に戻す',
        pause: '一時停止',
        resume: 'ゲームを続ける',
        continueGame: 'ゲームを続ける',
        restart: '最初から',
        settings: '設定',
        gridSize: 'グリッドサイズ:',
        difficulty: '難易度:',
        easy: '簡単',
        medium: '普通',
        hard: '難しい',
        custom: 'カスタム',
        score: 'スコア',
        bestScore: 'ハイスコア',
        modeDescription: '現在のモード：',
        difficultyDescription: '現在の難易度：',
        standardMode: 'スタンダードモード - 2048に到達して勝利',
        endlessModeDesc: 'エンドレスモード - できるだけ高いスコアを目指す',
        grid: 'グリッド',
        gameWon: 'おめでとうございます！',
        gameWonText: '2048に到達しました！続けると自動的にエンドレスモードに切り替わります。最初からやり直すこともできます。',
        shareVictory: '結果を共有',
        shareVictoryText: '2048で{score}点を獲得しました！挑戦してみてください！',
        shareVictoryFailed: '共有画像の生成に失敗しました。しばらくしてから再試行してください。',
        gameOver: 'ゲームオーバー！',
        gameOverText: 'これ以上移動できません。',
        tryAgain: 'もう一度プレイ',
        toggleControls: 'コントロールを隠す',
        expandControls: 'コントロールを表示',
        rotateHintTitle: '最適な体験のため、縦向きに回転してください',
        exitFullscreen: 'フルスクリーンを終了',
        gameAndAnimation: 'ゲーム',
        gpuAcceleration: 'GPUアクセラレーション',
        vibration: 'バイブレーション',
        tileAnimation: 'タイルアニメーション',
        scorePopAnimation: 'スコアポップアニメーション',
        appearanceAndSound: '外観',
        sound: 'サウンドと振動',
        theme: 'テーマ',
        dataAndSync: 'データと同期',
        pluginManagerSection: 'プラグイン',
        pluginManagerOpen: 'プラグインを管理',
        pluginPanelClose: 'プラグイン管理を閉じる',
        pluginPanelEmpty: 'サードパーティ製プラグインはありません',
        pluginPanelHint: 'ここから単一ファイルのプラグインを読み込むか、plugins フォルダに置いて manifest で宣言します',
        pluginStatusLoaded: '読み込み済み',
        pluginStatusDisabled: '無効',
        pluginStatusFailed: '読み込み失敗',
        pluginStatusPending: '未読み込み',
        pluginInstallButton: 'プラグインファイルをインストール',
        pluginInstallHint: '信頼できるプラグインのみインストールしてください：プラグインはページの完全な権限を持ちます。.js ファイルをウィンドウ内のハイライト領域にドロップしてもインストールできます',
        pluginDropHint: 'ここにドロップしてインストール',
        pluginDropInvalidType: '.js プラグインファイルのみ対応しています',
        pluginInstalling: 'プラグインをインストール中…',
        pluginInstallSuccess: '{name} をインストールしました',
        pluginInstallInvalid: '有効なプラグインファイルではありません',
        pluginInstallDuplicate: 'このプラグインは既に存在します。ページを更新して再試行してください',
        pluginUpdateConfirm: '{name} を v{from} から v{to} に更新しますか？',
        pluginUpdateSuccess: '{name} を v{version} に更新しました',
        pluginUninstallButton: 'アンインストール',
        pluginUninstallConfirm: 'プラグイン {name} をアンインストールしますか？ページ更新後に完全に削除されます',
        pluginUninstallDone: '{name} をアンインストールしました',
        pluginStorageWriteError: 'プラグインデータを保存できませんでした。今回のインストール、更新、アンインストールは適用されていません。ブラウザのストレージ権限を確認して再試行してください。',
        pluginStorageQuotaError: 'プラグインの保存領域がいっぱいか、ブラウザによってブロックされています。今回の変更は適用されていません。空き容量を確保するか、プライベートモードを確認して再試行してください。',
        pluginStorageMigrationError: '旧プラグインデータを移行できませんでした。元のデータはブラウザのストレージに残っています。空き容量を確保してからページを再読み込みしてください。',
        pluginStorageReadError: 'プラグインデータを読み込めませんでした。ブラウザのストレージ権限と空き容量を確認してページを再読み込みしてください。',
        dataTransfer: 'データ管理',
        exportData: 'データをエクスポート',
        importData: 'データをインポート',
        dataTextareaPlaceholder: 'エクスポートしたデータをここにコピーするか、インポートするデータを貼り付けてください...',
        customGrid: 'カスタムグリッドサイズ',
        gridSizeInput: 'グリッドサイズを入力してください (3-10):',
        squareGrid: '正方形グリッド (アスペクト比を固定)',
        apply: '適用',
        cancel: 'キャンセル',
        confirm: '確認',
        resetSettings: 'すべての設定をリセット',
        versionInfo: '2048 v{version} | by TheFurina',
        github: 'Github',
        footer: 'スワイプのたびに数字が生まれ変わる',
        customTheme: 'カスタムテーマ',
        save: '保存',
        reset: 'リセット',
        language: '言語',
        auto: 'ブラウザに従う',
        chinese: '中文',
        english: 'English',
        japanese: '日本語',
        confirmReset: 'すべての設定をリセットしますか？',
        confirmRestart: '最初からやり直すと現在のゲームの進行状況がリセットされます。続行しますか？',
        confirmModeSwitch: '{mode}に切り替えると現在のゲームの進行状況がリセットされます。続行しますか？',
        confirmGridChange: 'グリッドサイズを変更すると現在のゲームの進行状況がリセットされます。続行しますか？',
        confirmImport: 'データをインポートしますか？現在のゲーム状態が上書きされます。',
        confirmImportSettings: 'インポートするデータに設定情報が含まれています。現在の設定を上書きしますか？',
        storageCorruptedTitle: 'セーブデータが破損しています',
        storageCorruptedText: 'ローカルのセーブデータが破損しているため、新しいゲームを開始しました。',
        storageVersionUnsupported: 'セーブデータのバージョン（v{version}）がこのゲームでサポートされているバージョンより新しいため、新しいゲームを開始しました。',
        exportFailed: 'ゲームデータのエクスポートに失敗しました:',
        importFailed: 'インポートに失敗しました: ',
        importSuccess: 'データのインポートに成功しました！',
        noUndo: '元に戻せません（履歴がありません）',
        undoSteps: '直前の手を元に戻す（{steps} 手戻せます）',
        vibrationWarning: 'このブラウザはバイブレーションに対応していません',
        mergeVibration: 'マージ時バイブレーション',
        winVibration: '勝利時バイブレーション',
        lossVibration: '敗北時バイブレーション',
        appearAnimation: '新タイル出現アニメーション',
        moveAnimation: 'タイル移動アニメーション',
        mergeAnimation: 'タイルマージアニメーション',
        loading: '読み込み中...',
        moduleLoading: 'リソースを読み込んでいます...',
        loadingFailed: 'リソースの読み込みに失敗しました',
        loadingFailedDetail: 'ネットワーク接続を確認してページを更新してください',
        moduleLoaderFailedDetail: 'モジュールローダーの読み込みに失敗しました。ネットワーク接続を確認してページを更新してください',
        reloadPage: '再読み込み',
        error: 'エラー',
        success: '成功',
        warning: '警告',
        gamePaused: 'ゲーム一時停止中',
        notAvailable: '利用不可',
        followBrowser: 'ブラウザに従う',
        lightTheme: 'ライト',
        darkTheme: 'ダーク',
        done: '完了',
        notSet: '未設定'
    }
};
const MODULE_TRANSLATIONS = {
    sound: {
        zh: {
            soundEffects: '音效',
            soundVolume: '音量',
            soundMove: '移动音效',
            soundMerge: '合并音效',
            soundWin: '获胜音效',
            soundLoss: '失败音效',
            soundPreview: '试听',
            soundUpload: '上传音频',
            soundRestore: '恢复默认',
            soundFileTooLarge: '音频文件过大，请选择不超过 1MB 的文件',
            soundInvalidFile: '无法读取该音频文件',
            soundUploaded: '已应用自定义音效',
            soundRestored: '已恢复默认音效'
        },
        en: {
            soundEffects: 'Sound Effects',
            soundVolume: 'Volume',
            soundMove: 'Move Sound',
            soundMerge: 'Merge Sound',
            soundWin: 'Win Sound',
            soundLoss: 'Loss Sound',
            soundPreview: 'Preview',
            soundUpload: 'Upload Audio',
            soundRestore: 'Restore Default',
            soundFileTooLarge: 'Audio file is too large. Please choose a file under 1MB.',
            soundInvalidFile: 'Unable to read this audio file',
            soundUploaded: 'Custom sound applied',
            soundRestored: 'Default sound restored'
        },
        ja: {
            soundEffects: 'サウンド効果',
            soundVolume: '音量',
            soundMove: '移動音',
            soundMerge: 'マージ音',
            soundWin: '勝利音',
            soundLoss: '敗北音',
            soundPreview: '試聴',
            soundUpload: '音声をアップロード',
            soundRestore: 'デフォルトに戻す',
            soundFileTooLarge: '音声ファイルが大きすぎます。1MB 以下のファイルを選択してください。',
            soundInvalidFile: 'この音声ファイルを読み込めません',
            soundUploaded: 'カスタム音声を適用しました',
            soundRestored: 'デフォルト音声に戻しました'
        }
    },
    tileFont: {
        zh: {
            tileFont: '滑块数字字体',
            tileFontSystem: '系统字体',
            tileFontInterDefault: 'Inter（默认）',
            tileFontLoading: '加载中',
            tileFontLoaded: '已应用',
            tileFontFailed: '加载失败，已回退系统字体'
        },
        en: {
            tileFont: 'Tile Number Font',
            tileFontSystem: 'System',
            tileFontInterDefault: 'Inter (Default)',
            tileFontLoading: 'Loading',
            tileFontLoaded: 'Applied',
            tileFontFailed: 'Load failed, using system font'
        },
        ja: {
            tileFont: 'タイル数字フォント',
            tileFontSystem: 'システム',
            tileFontInterDefault: 'Inter（デフォルト）',
            tileFontLoading: '読み込み中',
            tileFontLoaded: '適用済み',
            tileFontFailed: '読み込みに失敗しました。システムフォントを使用します'
        }
    },
    theme: {
        zh: {
            customThemeButton: '自定义主题设置',
            preview: '预览',
            baseColors: '基础颜色',
            modalColors: '模态框颜色',
            tileColors: '滑块颜色',
            bgColor: '主背景色',
            mainBg: '主背景色',
            primaryColor: '主色调',
            secondaryColor: '次色调',
            gridColor: '网格颜色',
            cellEmptyColor: '空单元格颜色',
            scrollbarColor: '滚动条颜色',
            modalBgColor: '模态框背景色',
            modalTextColor: '模态框文字颜色',
            modalBg: '模态框背景色',
            modalText: '模态框文字颜色',
            opacity: '不透明度',
            tileSuperBg: '更大数字 背景色',
            tileSuperText: '更大数字 文字颜色',
            exportTheme: '导出主题',
            importTheme: '导入主题',
            themeSaved: '主题保存成功！',
            unsavedThemeCloseConfirm: '自定义主题有未保存的修改，确定放弃修改并关闭吗？',
            themeImported: '主题导入成功！',
            invalidThemeFile: '无效的主题文件',
            customThemeModuleMissing: '自定义主题模块未找到，请确保 features/custom-theme.js 文件存在。',
            exportThemeModal: '导出主题',
            selectThemeItems: '选择要导出的主题项',
            selectThemeMode: '选择主题模式',
            selectAtLeastOneThemeMode: '请至少选择一种主题模式（浅色或深色）',
            selectAll: '全选',
            export: '导出'
        },
        en: {
            customThemeButton: 'Custom Theme Settings',
            preview: 'Preview',
            baseColors: 'Base Colors',
            modalColors: 'Modal Colors',
            tileColors: 'Tile Colors',
            bgColor: 'Main Background',
            mainBg: 'Main Background',
            primaryColor: 'Primary Color',
            secondaryColor: 'Secondary Color',
            gridColor: 'Grid Color',
            cellEmptyColor: 'Empty Cell Color',
            scrollbarColor: 'Scrollbar Color',
            modalBgColor: 'Modal Background',
            modalTextColor: 'Modal Text',
            modalBg: 'Modal Background',
            modalText: 'Modal Text',
            opacity: 'Opacity',
            tileSuperBg: 'Larger Tiles Background',
            tileSuperText: 'Larger Tiles Text Color',
            exportTheme: 'Export Theme',
            importTheme: 'Import Theme',
            themeSaved: 'Theme saved successfully!',
            unsavedThemeCloseConfirm: 'You have unsaved custom theme changes. Discard them and close?',
            themeImported: 'Theme imported successfully!',
            invalidThemeFile: 'Invalid theme file',
            customThemeModuleMissing: 'Custom theme module not found. Please ensure features/custom-theme.js file exists.',
            exportThemeModal: 'Export Theme',
            selectThemeItems: 'Select theme items to export',
            selectThemeMode: 'Select Theme Modes',
            selectAtLeastOneThemeMode: 'Please select at least one theme mode (light or dark)',
            selectAll: 'Select All',
            export: 'Export'
        },
        ja: {
            customThemeButton: 'カスタムテーマ設定',
            preview: 'プレビュー',
            baseColors: '基本色',
            modalColors: 'モーダル色',
            tileColors: 'タイル色',
            bgColor: 'メイン背景色',
            mainBg: 'メイン背景色',
            primaryColor: 'プライマリカラー',
            secondaryColor: 'セカンダリカラー',
            gridColor: 'グリッド色',
            cellEmptyColor: '空セルの色',
            scrollbarColor: 'スクロールバーの色',
            modalBgColor: 'モーダル背景色',
            modalTextColor: 'モーダル文字色',
            modalBg: 'モーダル背景色',
            modalText: 'モーダル文字色',
            opacity: '不透明度',
            tileSuperBg: '大きい数字 背景色',
            tileSuperText: '大きい数字 文字色',
            exportTheme: 'テーマをエクスポート',
            importTheme: 'テーマをインポート',
            themeSaved: 'テーマを保存しました！',
            unsavedThemeCloseConfirm: 'カスタムテーマに未保存の変更があります。変更を破棄して閉じますか？',
            themeImported: 'テーマをインポートしました！',
            invalidThemeFile: '無効なテーマファイルです',
            customThemeModuleMissing: 'カスタムテーマモジュールが見つかりません。features/custom-theme.js ファイルが存在することを確認してください。',
            exportThemeModal: 'テーマをエクスポート',
            selectThemeItems: 'エクスポートするテーマ項目を選択',
            selectThemeMode: 'テーマモードを選択',
            selectAtLeastOneThemeMode: '少なくとも1つのテーマモード（ライトまたはダーク）を選択してください',
            selectAll: 'すべて選択',
            export: 'エクスポート'
        }
    },
    dataTransfer: {
        zh: {
            exportAsLink: '导出为链接',
            exportAsFile: '导出为文件',
            importFromFile: '从文件导入',
            linkCopied: '链接已复制到剪贴板',
            linkExportSuccess: '链接已生成',
            encoding: '编码方式:',
            importFailedEmpty: '数据为空',
            importFailedDecode: '数据格式错误，无法解码',
            importFailedObject: '数据不是有效的对象',
            importFailedFields: '缺少必要字段: {fields}',
            importFailedGrid: '网格数据无效',
            importFailedSize: '网格尺寸不匹配',
            importFailedTiles: '网格中包含无效的方块值',
            importDecompressUnsupported: '当前浏览器不支持解析压缩链接，请更换或升级浏览器后重试。',
            consoleDataEmpty: '数据验证失败: 数据为空',
            consoleBase64Failed: 'Base64解码失败',
            consoleBase91Failed: 'Base91解码失败',
            consoleInvalidObject: '数据验证失败: 数据不是有效的对象',
            consoleMissingFields: '数据验证失败: 缺少必要字段',
            consoleInvalidGrid: '数据验证失败: 网格数据无效',
            consoleSizeMismatch: '数据验证失败: 网格尺寸不匹配',
            consoleInvalidTiles: '数据验证失败: 网格中包含无效的方块值',
            consoleImportFailed: '导入失败',
            consoleErrorDetails: '错误详情',
            dataTransferModuleMissing: '数据传输模块未找到，请确保 features/data-transfer.js 文件存在。'
        },
        en: {
            exportAsLink: 'Export as Link',
            exportAsFile: 'Export as File',
            importFromFile: 'Import from File',
            linkCopied: 'Link copied to clipboard',
            linkExportSuccess: 'Link generated',
            encoding: 'Encoding:',
            importFailedEmpty: 'Data is empty',
            importFailedDecode: 'Data format error, cannot decode',
            importFailedObject: 'Data is not a valid object',
            importFailedFields: 'Missing required fields: {fields}',
            importFailedGrid: 'Invalid grid data',
            importFailedSize: 'Grid size mismatch',
            importFailedTiles: 'Grid contains invalid tile values',
            importDecompressUnsupported: 'Current browser cannot decompress this link, please use an up-to-date browser and retry.',
            consoleDataEmpty: 'Data validation failed: Data is empty',
            consoleBase64Failed: 'Base64 decode failed',
            consoleBase91Failed: 'Base91 decode failed',
            consoleInvalidObject: 'Data validation failed: Data is not a valid object',
            consoleMissingFields: 'Data validation failed: Missing required fields',
            consoleInvalidGrid: 'Data validation failed: Invalid grid data',
            consoleSizeMismatch: 'Data validation failed: Grid size mismatch',
            consoleInvalidTiles: 'Data validation failed: Grid contains invalid tile values',
            consoleImportFailed: 'Import failed',
            consoleErrorDetails: 'Error details',
            dataTransferModuleMissing: 'Data transfer module not found. Please ensure features/data-transfer.js file exists.'
        },
        ja: {
            exportAsLink: 'リンクとしてエクスポート',
            exportAsFile: 'ファイルとしてエクスポート',
            importFromFile: 'ファイルからインポート',
            linkCopied: 'リンクをクリップボードにコピーしました',
            linkExportSuccess: 'リンクを生成しました',
            encoding: 'エンコード方式:',
            importFailedEmpty: 'データが空です',
            importFailedDecode: 'データ形式エラー、デコードできません',
            importFailedObject: 'データが有効なオブジェクトではありません',
            importFailedFields: '必須フィールドが不足しています: {fields}',
            importFailedGrid: '無効なグリッドデータです',
            importFailedSize: 'グリッドサイズが一致しません',
            importFailedTiles: 'グリッドに無効なタイル値が含まれています',
            importDecompressUnsupported: '現在のブラウザはこの圧縮リンクを解凍できません。最新のブラウザを使用して再試行してください。',
            consoleDataEmpty: 'データ検証失敗: データが空です',
            consoleBase64Failed: 'Base64デコードに失敗しました',
            consoleBase91Failed: 'Base91デコードに失敗しました',
            consoleInvalidObject: 'データ検証失敗: データが有効なオブジェクトではありません',
            consoleMissingFields: 'データ検証失敗: 必須フィールドが不足しています',
            consoleInvalidGrid: 'データ検証失敗: 無効なグリッドデータです',
            consoleSizeMismatch: 'データ検証失敗: グリッドサイズが一致しません',
            consoleInvalidTiles: 'データ検証失敗: グリッドに無効なタイル値が含まれています',
            consoleImportFailed: 'インポートに失敗しました',
            consoleErrorDetails: 'エラー詳細',
            dataTransferModuleMissing: 'データ転送モジュールが見つかりません。features/data-transfer.js ファイルが存在することを確認してください。'
        }
    },
    ai: {
        zh: {
            aiAnalysis: 'AI分析',
            aiGameAnalysis: 'AI游戏分析',
            currentBestMove: '当前最佳移动方向',
            limitedMergeOpportunities: '合并机会有限',
            bestMove: '最佳移动',
            mergeOpportunities: '合并机会',
            scorePotential: '得分潜力',
            good: '良好',
            average: '一般',
            danger: '危险',
            high: '高',
            mediumScore: '中',
            low: '低',
            mergeOpportunitiesLabel: '潜在合并机会',
            gameStateAssessment: '游戏状态评估',
            scorePotentialLabel: '得分潜力分析',
            noMergeOpportunities: '无',
            mergeOpportunitiesSuffix: '处',
            safe: '安全',
            scorePotentialHigh: '预计可合并多个高价值方块',
            scorePotentialMedium: '有一定合并机会',
            hideBestMove: '隐藏最佳移动方向',
            showBestMove: '显示最佳移动方向',
            up: '向上',
            down: '向下',
            left: '向左',
            right: '向右',
            aiAnalysisModuleMissing: 'AI分析模块未找到，请确保 features/ai-analysis.js 文件存在。',
            aiAlgorithmAnalysis: '算法分析',
            aiAiAnalysis: 'AI分析',
            aiSuggestionLabel: 'AI建议',
            regenerate: '重新生成',
            regenerating: '重新生成中...',
            aiAssist: 'AI 辅助',
            aiApiSettingsItem: 'API设置',
            aiBestMoveOnly: '仅请求最佳移动方向',
            aiBestMoveOnlyHint: '自动操作时跳过详细分析，响应更快',
            aiAllowUndo: '允许推荐撤销',
            aiAllowUndoHint: 'AI 可以推荐撤销上一步来挽回失误',
            aiApiBaseUrl: 'API Base URL',
            aiApiKey: 'API Key',
            aiApiModel: '模型',
            aiApiSaved: '已保存',
            aiApiSettingsSaveFailed: 'API设置保存失败！',
            aiApiConfirmReset: '确定要重置AI设置吗？',
            aiApiBaseUrlEmpty: 'API Base URL不能为空',
            aiApiBaseUrlInvalid: 'API Base URL格式无效',
            aiApiKeyEmpty: 'API Key不能为空',
            aiApiModelEmpty: '模型不能为空',
            aiApiRequestFailed: 'AI请求失败',
            aiApiInvalidMessages: 'AI消息格式无效',
            aiApiRequestAborted: 'AI请求已取消',
            aiApiParseError: 'AI响应解析失败',
            aiApiNetworkError: '网络错误',
            aiApiModuleMissing: 'AI API模块未找到，请确保 features/ai-api.js 文件存在。',
            aiApiLoading: '加载中...',
            aiApiModelsFailed: '无法获取模型列表',
            aiApiCheck: '检查可用性',
            aiApiChecking: '检查中...',
            aiApiAvailable: 'API可用',
            aiApiUnavailable: 'API不可用',
            aiApiMissingConfig: '缺少必要配置'
        },
        en: {
            aiAnalysis: 'AI Analysis',
            aiGameAnalysis: 'AI Game Analysis',
            currentBestMove: 'Current Best Move Direction',
            limitedMergeOpportunities: 'Limited Merge Opportunities',
            bestMove: 'Best Move',
            mergeOpportunities: 'Merge Opportunities',
            scorePotential: 'Score Potential',
            good: 'Good',
            average: 'Average',
            danger: 'Danger',
            high: 'High',
            mediumScore: 'Medium',
            low: 'Low',
            mergeOpportunitiesLabel: 'Potential Merge Opportunities',
            gameStateAssessment: 'Game State Assessment',
            scorePotentialLabel: 'Score Potential Analysis',
            noMergeOpportunities: 'None',
            mergeOpportunitiesSuffix: '',
            safe: 'Safe',
            scorePotentialHigh: 'Multiple high-value tiles can be merged',
            scorePotentialMedium: 'Some merge opportunities available',
            hideBestMove: 'Hide Best Move Direction',
            showBestMove: 'Show Best Move Direction',
            up: 'Up',
            down: 'Down',
            left: 'Left',
            right: 'Right',
            aiAnalysisModuleMissing: 'AI analysis module not found. Please ensure features/ai-analysis.js file exists.',
            aiAlgorithmAnalysis: 'Algorithm Analysis',
            aiAiAnalysis: 'AI Analysis',
            aiSuggestionLabel: 'AI Suggestion',
            regenerate: 'Regenerate',
            regenerating: 'Regenerating...',
            aiAssist: 'AI Assist',
            aiApiSettingsItem: 'API Settings',
            aiBestMoveOnly: 'Request best move only',
            aiBestMoveOnlyHint: 'Skip detailed analysis during auto play for faster responses',
            aiAllowUndo: 'Allow undo recommendation',
            aiAllowUndoHint: 'AI may recommend undoing the last move to recover from a mistake',
            aiApiBaseUrl: 'API Base URL',
            aiApiKey: 'API Key',
            aiApiModel: 'Model',
            aiApiSaved: 'Saved',
            aiApiSettingsSaveFailed: 'Failed to save API settings!',
            aiApiConfirmReset: 'Are you sure you want to reset AI settings?',
            aiApiBaseUrlEmpty: 'API Base URL cannot be empty',
            aiApiBaseUrlInvalid: 'Invalid API Base URL format',
            aiApiKeyEmpty: 'API Key cannot be empty',
            aiApiModelEmpty: 'Model cannot be empty',
            aiApiRequestFailed: 'AI request failed',
            aiApiInvalidMessages: 'Invalid AI message format',
            aiApiRequestAborted: 'AI request aborted',
            aiApiParseError: 'AI response parse error',
            aiApiNetworkError: 'Network error',
            aiApiModuleMissing: 'AI API module not found. Please ensure features/ai-api.js file exists.',
            aiApiLoading: 'Loading...',
            aiApiModelsFailed: 'Failed to fetch models',
            aiApiCheck: 'Check Availability',
            aiApiChecking: 'Checking...',
            aiApiAvailable: 'API Available',
            aiApiUnavailable: 'API Unavailable',
            aiApiMissingConfig: 'Missing required configuration'
        },
        ja: {
            aiAnalysis: 'AI分析',
            aiGameAnalysis: 'AIゲーム分析',
            currentBestMove: '現在の最適な移動方向',
            limitedMergeOpportunities: 'マージの機会が限られています',
            bestMove: '最適な手',
            mergeOpportunities: 'マージの機会',
            scorePotential: 'スコアの潜在性',
            good: '良好',
            average: '普通',
            danger: '危険',
            high: '高',
            mediumScore: '中',
            low: '低',
            mergeOpportunitiesLabel: '潜在的なマージの機会',
            gameStateAssessment: 'ゲーム状態の評価',
            scorePotentialLabel: 'スコアの潜在性分析',
            noMergeOpportunities: 'なし',
            mergeOpportunitiesSuffix: 'か所',
            safe: '安全',
            scorePotentialHigh: '複数の高価値タイルをマージできます',
            scorePotentialMedium: 'いくつかのマージの機会があります',
            hideBestMove: '最適な移動方向を非表示',
            showBestMove: '最適な移動方向を表示',
            up: '上',
            down: '下',
            left: '左',
            right: '右',
            aiAnalysisModuleMissing: 'AI分析モジュールが見つかりません。features/ai-analysis.js ファイルが存在することを確認してください。',
            aiAlgorithmAnalysis: 'アルゴリズム分析',
            aiAiAnalysis: 'AI分析',
            aiSuggestionLabel: 'AIの提案',
            regenerate: '再生成',
            regenerating: '再生成中...',
            aiAssist: 'AI アシスト',
            aiApiSettingsItem: 'API設定',
            aiBestMoveOnly: '最適な手のみをリクエスト',
            aiBestMoveOnlyHint: '自動操作時に詳細分析をスキップして応答を高速化',
            aiAllowUndo: '元に戻す推奨を許可',
            aiAllowUndoHint: 'AIがミスを挽回するために直前の手を元に戻すことを推奨できます',
            aiApiBaseUrl: 'API Base URL',
            aiApiKey: 'API Key',
            aiApiModel: 'モデル',
            aiApiSaved: '保存済み',
            aiApiSettingsSaveFailed: 'API設定の保存に失敗しました！',
            aiApiConfirmReset: 'AI設定をリセットしますか？',
            aiApiBaseUrlEmpty: 'API Base URLは空にできません',
            aiApiBaseUrlInvalid: 'API Base URLの形式が無効です',
            aiApiKeyEmpty: 'API Keyは空にできません',
            aiApiModelEmpty: 'モデルは空にできません',
            aiApiRequestFailed: 'AIリクエストに失敗しました',
            aiApiInvalidMessages: 'AIメッセージの形式が無効です',
            aiApiRequestAborted: 'AIリクエストがキャンセルされました',
            aiApiParseError: 'AIレスポンスの解析エラー',
            aiApiNetworkError: 'ネットワークエラー',
            aiApiModuleMissing: 'AI APIモジュールが見つかりません。features/ai-api.js ファイルが存在することを確認してください。',
            aiApiLoading: '読み込み中...',
            aiApiModelsFailed: 'モデルリストの取得に失敗しました',
            aiApiCheck: '可用性を確認',
            aiApiChecking: '確認中...',
            aiApiAvailable: 'API利用可能',
            aiApiUnavailable: 'API利用不可',
            aiApiMissingConfig: '必須設定が不足しています'
        }
    },
    autoPlay: {
        zh: {
            autoPlayTitle: 'AI自动操作',
            autoPlayStart: '自动操作',
            autoPlayPause: '暂停',
            autoPlayResume: '继续',
            autoPlayStop: '停止',
            autoPlayStatusIdle: '未启动',
            autoPlayBadgeRunning: 'AI自动操作中 · 已执行 {steps} 步',
            autoPlayBadgePaused: '自动操作已暂停 · {steps} 步',
            autoPlayRunning: '自动操作中 · 已执行 {steps} 步',
            autoPlayPausedStatus: '已暂停 · 已执行 {steps} 步',
            autoPlayGameEnded: '游戏已结束，自动操作已停止',
            autoPlayMoveBlocked: '无法移动，自动操作已停止',
            autoPlayAiUnavailable: 'AI请求模块不可用，自动操作已停止',
            autoPlayAiFailed: 'AI请求失败，自动操作已停止',
            autoPlayKeepAwake: '自动操作时保持屏幕常亮',
            autoPlayKeepAwakeHint: '自动操作运行期间防止屏幕休眠',
            autoPlayAiSettingsRequired: '请先完成 API 设置',
            aiApiConfigIncomplete: 'API 设置未完成，请点击下方“API设置”进入配置'
        },
        en: {
            autoPlayTitle: 'AI Auto Play',
            autoPlayStart: 'Auto Play',
            autoPlayPause: 'Pause',
            autoPlayResume: 'Resume',
            autoPlayStop: 'Stop',
            autoPlayStatusIdle: 'Not started',
            autoPlayBadgeRunning: 'AI auto play · {steps} moves',
            autoPlayBadgePaused: 'Auto play paused · {steps} moves',
            autoPlayRunning: 'Running · {steps} moves',
            autoPlayPausedStatus: 'Paused · {steps} moves',
            autoPlayGameEnded: 'Game over, auto play stopped',
            autoPlayMoveBlocked: 'Cannot move, auto play stopped',
            autoPlayAiUnavailable: 'AI request module unavailable, auto play stopped',
            autoPlayAiFailed: 'AI request failed, auto play stopped',
            autoPlayKeepAwake: 'Keep screen awake during auto play',
            autoPlayKeepAwakeHint: 'Prevent the screen from sleeping while auto play is running',
            autoPlayAiSettingsRequired: 'Please complete the API settings first',
            aiApiConfigIncomplete: 'API settings are incomplete. Tap "API Settings" below to configure'
        },
        ja: {
            autoPlayTitle: 'AI自動操作',
            autoPlayStart: '自動操作',
            autoPlayPause: '一時停止',
            autoPlayResume: '再開',
            autoPlayStop: '停止',
            autoPlayStatusIdle: '未開始',
            autoPlayBadgeRunning: 'AI自動操作中 · {steps} 手実行済み',
            autoPlayBadgePaused: '自動操作一時停止 · {steps} 手',
            autoPlayRunning: '実行中 · {steps} 手実行済み',
            autoPlayPausedStatus: '一時停止 · {steps} 手実行済み',
            autoPlayGameEnded: 'ゲーム終了、自動操作を停止しました',
            autoPlayMoveBlocked: '移動できないため、自動操作を停止しました',
            autoPlayAiUnavailable: 'AIリクエストモジュールが利用できないため、自動操作を停止しました',
            autoPlayAiFailed: 'AIリクエストに失敗したため、自動操作を停止しました',
            autoPlayKeepAwake: '自動操作中に画面を常時点灯',
            autoPlayKeepAwakeHint: '自動操作の実行中に画面がスリープするのを防ぎます',
            autoPlayAiSettingsRequired: '先にAPI設定を完了してください',
            aiApiConfigIncomplete: 'API設定が未完了です。下の「API設定」をタップして設定してください'
        }
    },
    webrtc: {
        zh: {
            webrtcModalTitle: '局域网同步',
            webrtcSelectDesc: '输入 6 位连接码即可与另一台设备配对同步，游戏数据点对点直连。',
            webrtcCreateConnection: '创建连接',
            webrtcJoinConnection: '加入连接',
            webrtcHostStep1: '第 1 步：将此连接码发给对方',
            webrtcCopyOffer: '复制连接码',
            webrtcHostStep2: '第 2 步：粘贴对方的应答码',
            webrtcFinishConnection: '完成连接',
            webrtcJoinPasteOffer: '粘贴对方的连接码',
            webrtcGenerateAnswer: '生成应答码',
            webrtcJoinStep2: '将此应答码发回给对方',
            webrtcCopyAnswer: '复制应答码',
            webrtcConnected: '已建立连接',
            webrtcSendData: '发送游戏数据',
            webrtcConnectedReady: '已连接，可以发送游戏数据',
            webrtcDisconnected: '连接已断开',
            webrtcGeneratingCode: '正在生成连接码...',
            webrtcHostInstructions: '1. 将连接码发送给对方\n2. 把对方回传的应答码粘贴到下方并点击"完成连接"',
            webrtcGenerateFailed: '生成连接码失败',
            webrtcConnecting: '正在建立连接...',
            webrtcInvalidAnswer: '应答码无效',
            webrtcGeneratingAnswer: '正在生成应答码...',
            webrtcSendAnswerBack: '将应答码发回给对方，等待连接建立...',
            webrtcInvalidOffer: '连接码无效',
            webrtcDataSent: '已发送游戏数据',
            webrtcSendFailed: '发送失败',
            webrtcConfirmApply: '收到对方发来的游戏数据，是否应用？',
            webrtcPasteAnswer: '粘贴对方的应答码',
            webrtcQuickHostTitle: '将此 6 位连接码告诉对方',
            webrtcQuickJoinTitle: '输入对方的 6 位连接码',
            webrtcCopyRoomCode: '复制连接码',
            webrtcRoomRegenerate: '重新生成',
            webrtcConnectRoom: '连接',
            webrtcCopied: '已复制',
            webrtcCreatingRoom: '正在获取连接码...',
            webrtcWaitingForPeer: '等待对方加入...',
            webrtcRoomFailed: '获取连接码失败，请检查网络后重试',
            webrtcCodeInvalid: '请输入 6 位数字连接码',
            webrtcJoiningRoom: '正在连接...',
            webrtcJoinRoomFailed: '连接失败',
            webrtcPeerUnavailable: '未找到该连接码对应的设备，请确认对方已创建连接且连接码正确',
            webrtcServerUnreachable: '无法连接公共信令服务器，请检查网络或展开下方手动模式',
            webrtcBrowserIncompatible: '当前浏览器不支持 WebRTC，请更换浏览器或使用手动模式',
            webrtcManualMode: '手动模式（备用）：互换长连接码',
            webrtcConnectedBadge: '局域网已连接',
            webrtcStateIdle: '未连接',
            webrtcStateWaiting: '等待加入',
            webrtcStateConnecting: '连接中',
            webrtcStateConnected: '已连接',
            syncIndicatorClickTip: '可点击查看',
            syncIndicatorTipClose: '关闭提示',
            ready: '准备就绪',
            connected: '已连接',
            receiving: '接收中',
            receivingBytes: '接收中: {bytes} 字节',
            receivingBytesTotal: '接收中: {bytes} / {total} 字节',
            includeSettings: '包含设置数据',
            disconnectConnection: '断开连接',
            disconnect: '断开',
            syncLiveHint: '连接保持中，游戏状态与设置更改将自动同步',
            liveSyncData: '实时同步数据'
        },
        en: {
            webrtcModalTitle: 'LAN Sync',
            webrtcSelectDesc: 'Enter a 6-digit code to pair and sync with another device. Game data is peer-to-peer.',
            webrtcCreateConnection: 'Create Connection',
            webrtcJoinConnection: 'Join Connection',
            webrtcHostStep1: 'Step 1: Send this code to the other device',
            webrtcCopyOffer: 'Copy Code',
            webrtcHostStep2: 'Step 2: Paste the answer code from the other device',
            webrtcFinishConnection: 'Finish Connection',
            webrtcJoinPasteOffer: 'Paste the connection code',
            webrtcGenerateAnswer: 'Generate Answer Code',
            webrtcJoinStep2: 'Send this answer code back',
            webrtcCopyAnswer: 'Copy Answer Code',
            webrtcConnected: 'Connected',
            webrtcSendData: 'Send Game Data',
            webrtcConnectedReady: 'Connected. You can send game data now',
            webrtcDisconnected: 'Disconnected',
            webrtcGeneratingCode: 'Generating connection code...',
            webrtcHostInstructions: '1. Send the code to the other device\n2. Paste the answer code below and click "Finish Connection"',
            webrtcGenerateFailed: 'Failed to generate code',
            webrtcConnecting: 'Connecting...',
            webrtcInvalidAnswer: 'Invalid answer code',
            webrtcGeneratingAnswer: 'Generating answer code...',
            webrtcSendAnswerBack: 'Send the answer code back and wait for connection...',
            webrtcInvalidOffer: 'Invalid connection code',
            webrtcDataSent: 'Game data sent',
            webrtcSendFailed: 'Send failed',
            webrtcConfirmApply: 'Received game data from the other device. Apply it?',
            webrtcPasteAnswer: 'Paste the answer code',
            webrtcQuickHostTitle: 'Share this 6-digit code with the other device',
            webrtcQuickJoinTitle: 'Enter the 6-digit code',
            webrtcCopyRoomCode: 'Copy Code',
            webrtcRoomRegenerate: 'Regenerate',
            webrtcConnectRoom: 'Connect',
            webrtcCopied: 'Copied',
            webrtcCreatingRoom: 'Getting connection code...',
            webrtcWaitingForPeer: 'Waiting for the other device...',
            webrtcRoomFailed: 'Failed to get connection code. Check your network and retry',
            webrtcCodeInvalid: 'Please enter a 6-digit code',
            webrtcJoiningRoom: 'Connecting...',
            webrtcJoinRoomFailed: 'Connection failed',
            webrtcPeerUnavailable: 'No device found for this code. Make sure the other device has created a connection and the code is correct',
            webrtcServerUnreachable: 'Cannot reach the public signaling server. Check your network or expand manual mode below',
            webrtcBrowserIncompatible: 'This browser does not support WebRTC. Try another browser or use manual mode',
            webrtcManualMode: 'Manual mode (fallback): exchange long codes',
            webrtcConnectedBadge: 'LAN connected',
            webrtcStateIdle: 'Not connected',
            webrtcStateWaiting: 'Waiting',
            webrtcStateConnecting: 'Connecting',
            webrtcStateConnected: 'Connected',
            syncIndicatorClickTip: 'Click to view',
            syncIndicatorTipClose: 'Close tip',
            ready: 'Ready',
            connected: 'Connected',
            receiving: 'Receiving',
            receivingBytes: 'Receiving: {bytes} bytes',
            receivingBytesTotal: 'Receiving: {bytes} / {total} bytes',
            includeSettings: 'Include settings data',
            disconnectConnection: 'Disconnect',
            disconnect: 'Disconnect',
            syncLiveHint: 'Connection active. Game and setting changes sync automatically.',
            liveSyncData: 'Live sync data'
        },
        ja: {
            webrtcModalTitle: 'LAN同期',
            webrtcSelectDesc: '6桁のコードを入力するだけで別のデバイスとペアリングして同期できます。ゲームデータはピアツーピア接続です。',
            webrtcCreateConnection: '接続を作成',
            webrtcJoinConnection: '接続に参加',
            webrtcHostStep1: 'ステップ1: このコードを相手に送信してください',
            webrtcCopyOffer: 'コードをコピー',
            webrtcHostStep2: 'ステップ2: 相手の回答コードを貼り付けてください',
            webrtcFinishConnection: '接続を完了',
            webrtcJoinPasteOffer: '接続コードを貼り付け',
            webrtcGenerateAnswer: '回答コードを生成',
            webrtcJoinStep2: 'この回答コードを相手に送り返してください',
            webrtcCopyAnswer: '回答コードをコピー',
            webrtcConnected: '接続済み',
            webrtcSendData: 'ゲームデータを送信',
            webrtcConnectedReady: '接続済み。ゲームデータを送信できます',
            webrtcDisconnected: '接続が切断されました',
            webrtcGeneratingCode: '接続コードを生成中...',
            webrtcHostInstructions: '1. コードを相手に送信してください\n2. 相手から送られた回答コードを下に貼り付けて「接続を完了」をクリック',
            webrtcGenerateFailed: 'コードの生成に失敗しました',
            webrtcConnecting: '接続中...',
            webrtcInvalidAnswer: '無効な回答コードです',
            webrtcGeneratingAnswer: '回答コードを生成中...',
            webrtcSendAnswerBack: '回答コードを相手に送り返し、接続を待っています...',
            webrtcInvalidOffer: '無効な接続コードです',
            webrtcDataSent: 'ゲームデータを送信しました',
            webrtcSendFailed: '送信に失敗しました',
            webrtcConfirmApply: '相手からゲームデータを受信しました。適用しますか？',
            webrtcPasteAnswer: '回答コードを貼り付け',
            webrtcQuickHostTitle: 'この6桁のコードを相手に伝えてください',
            webrtcQuickJoinTitle: '相手の6桁コードを入力してください',
            webrtcCopyRoomCode: 'コードをコピー',
            webrtcRoomRegenerate: '再生成',
            webrtcConnectRoom: '接続',
            webrtcCopied: 'コピー済み',
            webrtcCreatingRoom: '接続コードを取得中...',
            webrtcWaitingForPeer: '相手の参加を待っています...',
            webrtcRoomFailed: '接続コードの取得に失敗しました。ネットワークを確認して再試行してください',
            webrtcCodeInvalid: '6桁のコードを入力してください',
            webrtcJoiningRoom: '接続中...',
            webrtcJoinRoomFailed: '接続に失敗しました',
            webrtcPeerUnavailable: 'このコードに対応するデバイスが見つかりません。相手が接続を作成し、コードが正しいことを確認してください',
            webrtcServerUnreachable: 'パブリックシグナリングサーバーに接続できません。ネットワークを確認するか、下の手動モードを展開してください',
            webrtcBrowserIncompatible: 'このブラウザはWebRTCに対応していません。別のブラウザを試すか手動モードを使用してください',
            webrtcManualMode: '手動モード（フォールバック）: 長いコードを交換',
            webrtcConnectedBadge: 'LAN接続済み',
            webrtcStateIdle: '未接続',
            webrtcStateWaiting: '参加待ち',
            webrtcStateConnecting: '接続中',
            webrtcStateConnected: '接続済み',
            syncIndicatorClickTip: 'クリックして表示',
            syncIndicatorTipClose: 'ヒントを閉じる',
            ready: '準備完了',
            connected: '接続済み',
            receiving: '受信中',
            receivingBytes: '受信中: {bytes} バイト',
            receivingBytesTotal: '受信中: {bytes} / {total} バイト',
            includeSettings: '設定データを含める',
            disconnectConnection: '接続を切断',
            disconnect: '切断',
            syncLiveHint: '接続中です。ゲーム状態と設定の変更は自動的に同期されます。',
            liveSyncData: 'ライブ同期データ'
        }
    },
    keybind: {
        zh: {
            controlsAndShortcuts: '操作',
            keybindingsSettings: '快捷键设置',
            keybindingsTip: '方向键与 Esc 始终可用；点击按键按钮后按下新键即可修改，按 Esc 取消。',
            resetToDefault: '重置默认',
            pressKey: '按下按键...',
            keybindingConflict: '快捷键冲突，请修改为其他按键',
            kbUp: '向上移动',
            kbDown: '向下移动',
            kbLeft: '向左移动',
            kbRight: '向右移动',
            kbPause: '暂停/继续',
            kbUndo: '撤销',
            kbNewGame: '新游戏',
            kbGrid: '切换网格大小',
            kbAiAutoPlay: 'AI自动操作',
        },
        en: {
            controlsAndShortcuts: 'Controls',
            keybindingsSettings: 'Keyboard Shortcuts',
            keybindingsTip: 'Arrow keys and Esc always work; click a key button then press a new key to rebind, Esc to cancel.',
            resetToDefault: 'Reset Defaults',
            pressKey: 'Press a key...',
            keybindingConflict: 'Shortcut conflict, please choose another key',
            kbUp: 'Move Up',
            kbDown: 'Move Down',
            kbLeft: 'Move Left',
            kbRight: 'Move Right',
            kbPause: 'Pause/Resume',
            kbUndo: 'Undo',
            kbNewGame: 'New Game',
            kbGrid: 'Cycle Grid Size',
            kbAiAutoPlay: 'AI Auto Play',
        },
        ja: {
            controlsAndShortcuts: '操作',
            keybindingsSettings: 'キーボードショートカット',
            keybindingsTip: '方向キーとEscは常に利用可能です。キーボタンをクリックしてから新しいキーを押すと変更できます。Escでキャンセルできます。',
            resetToDefault: 'デフォルトにリセット',
            pressKey: 'キーを押してください...',
            keybindingConflict: 'ショートカットが競合しています。別のキーを選択してください',
            kbUp: '上に移動',
            kbDown: '下に移動',
            kbLeft: '左に移動',
            kbRight: '右に移動',
            kbPause: '一時停止/再開',
            kbUndo: '元に戻す',
            kbNewGame: '新しいゲーム',
            kbGrid: 'グリッドサイズを切り替え',
            kbAiAutoPlay: 'AI自動操作',
        }
    },
    maxTileEgg: {
        zh: {
            maxTileEggTitle: '奇迹方块诞生！',
            maxTileEggText: '你合成了 131072，这是 4×4 棋盘的理论极限！',
            maxTileEggClose: '太棒了',
            maxTileEggShare: '分享成就',
            maxTileEggShareText: '我在 2048 的 4×4 棋盘中合成了理论极限滑块 131072，获得 {score} 分！',
            maxTileEggShareSubtitle: '4×4 棋盘 · 理论极限成就'
        },
        en: {
            maxTileEggTitle: 'Legendary Tile!',
            maxTileEggText: 'You created the 131072 tile — the theoretical limit of a 4×4 board!',
            maxTileEggClose: 'Amazing',
            maxTileEggShare: 'Share Achievement',
            maxTileEggShareText: 'I reached 131072, the theoretical limit of a 4×4 board in 2048, with {score} points!',
            maxTileEggShareSubtitle: '4×4 Board · Theoretical Limit Achievement'
        },
        ja: {
            maxTileEggTitle: '伝説のタイル誕生！',
            maxTileEggText: '131072 を合成しました。これは 4×4 盤面の理論上の限界です！',
            maxTileEggClose: 'すごい',
            maxTileEggShare: '成就を共有',
            maxTileEggShareText: '2048 の 4×4 盤面で理論上の限界タイル 131072 を合成し、{score} 点を獲得しました！',
            maxTileEggShareSubtitle: '4×4 盤面 · 理論限界達成'
        }
    }
};
const PLUGIN_TRANSLATIONS = {};
function registerPluginTranslations(name, data) {
    if (!data || typeof data !== 'object') {
        console.warn('[i18n] registerPluginTranslations: invalid data for "' + name + '"');
        return;
    }
    Object.keys(data).forEach(function (lang) {
        if (!data[lang] || typeof data[lang] !== 'object') return;
        if (!PLUGIN_TRANSLATIONS[lang]) PLUGIN_TRANSLATIONS[lang] = {};
        Object.assign(PLUGIN_TRANSLATIONS[lang], data[lang]);
    });
    clearTranslationCache();
    updateAllTranslations();
}
const REGISTERED_MODULES = new Set();
function registerModule(name) {
    if (!MODULE_TRANSLATIONS[name]) {
        console.warn('[i18n] registerModule: unknown module "' + name + '"');
        return;
    }
    if (REGISTERED_MODULES.has(name)) {
        return;
    }
    const moduleTable = MODULE_TRANSLATIONS[name];
    const langs = Object.keys(moduleTable);
    for (let i = 0; i < langs.length; i++) {
        const lang = langs[i];
        Object.assign(translations[lang], moduleTable[lang]);
    }
    REGISTERED_MODULES.add(name);
    clearTranslationCache();
}
let currentLanguage = localStorage.getItem('2048-setting-language') || 'auto';
function getLang() {
    if (currentLanguage === 'auto') {
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.split('-')[0];
        return translations[langCode] ? langCode : 'zh';
    }
    return currentLanguage;
}
function setLang(lang) {
    if (lang !== 'auto' && !translations[lang]) {
        return false;
    }
    if (lang === currentLanguage) {
        return true;
    }
    currentLanguage = lang;
    localStorage.setItem('2048-setting-language', lang);
    clearTranslationCache();
    updateAllTranslations();
    if (typeof window.updateDocumentTitle === 'function') {
        window.updateDocumentTitle();
    }
    return true;
}
const translationCache = new Map();
function clearTranslationCache() {
    translationCache.clear();
}
function resolveTranslation(key, lang) {
    if (key in translations[lang]) return translations[lang][key];
    if (PLUGIN_TRANSLATIONS[lang] && key in PLUGIN_TRANSLATIONS[lang]) return PLUGIN_TRANSLATIONS[lang][key];
    if (key in translations['zh']) return translations['zh'][key];
    if (PLUGIN_TRANSLATIONS['zh'] && key in PLUGIN_TRANSLATIONS['zh']) return PLUGIN_TRANSLATIONS['zh'][key];
    return '[' + key + ']';
}
function t(key, params = {}) {
    const hasParams = !!params && typeof params === 'object' && Object.keys(params).length > 0;
    if (hasParams) {
        let text = resolveTranslation(key, getLang());
        for (const [param, value] of Object.entries(params)) {
            text = text.replace(`{${param}}`, value);
        }
        return text;
    }
    const lang = getLang();
    const cacheKey = lang + ' ' + key;
    if (translationCache.has(cacheKey)) {
        return translationCache.get(cacheKey);
    }
    const resolved = resolveTranslation(key, lang);
    translationCache.set(cacheKey, resolved);
    return resolved;
}
function updateIconTextElement(element, key) {
    const text = t(key);
    const icon = element.querySelector('i');
    if (!icon) {
        element.textContent = text;
        return;
    }
    let updated = false;
    Array.from(element.childNodes).forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
            if (!updated) {
                node.nodeValue = ' ' + text;
                updated = true;
            } else {
                node.nodeValue = '';
            }
        }
    });
    if (!updated) {
        element.appendChild(document.createTextNode(' ' + text));
    }
}
function updateDecoratedText(container, emoji, iconClass, text) {
    if (!container) return;
    let deco = container.firstElementChild;
    const decoIsEmoji = !!deco && deco.classList && deco.classList.contains('emoji-icon');
    const decoIsIcon = !!deco && deco.tagName === 'I';
    if (emoji) {
        if (decoIsEmoji) {
            deco.textContent = emoji;
        } else {
            if (deco && decoIsIcon) {
                deco.remove();
            }
            deco = document.createElement('span');
            deco.className = 'emoji-icon';
            if (iconClass && iconClass.indexOf('mr-1') !== -1) {
                deco.classList.add('mr-1');
            }
            deco.textContent = emoji;
            container.insertBefore(deco, container.firstChild);
        }
    } else if (iconClass) {
        if (decoIsIcon) {
            deco.className = iconClass;
        } else {
            if (deco && decoIsEmoji) {
                deco.remove();
            }
            deco = document.createElement('i');
            deco.className = iconClass;
            container.insertBefore(deco, container.firstChild);
        }
    } else if (deco && (decoIsIcon || decoIsEmoji)) {
        deco.remove();
        deco = null;
    }
    const textValue = deco ? ' ' + text : text;
    let textNode = null;
    Array.from(container.childNodes).forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
            if (!textNode) {
                textNode = node;
            } else {
                node.remove();
            }
        }
    });
    if (!textNode) {
        textNode = document.createTextNode(textValue);
        container.appendChild(textNode);
    } else {
        textNode.nodeValue = textValue;
    }
}
function updateAllTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (!key) return;
        const mode = element.getAttribute('data-i18n-mode');
        if (mode === 'icon+text') {
            updateIconTextElement(element, key);
        } else if (mode === 'span-text') {
            const span = element.querySelector('span[data-i18n]') || element.querySelector('span');
            if (span) {
                span.textContent = t(key);
            } else {
                element.textContent = t(key);
            }
        } else if (mode === 'text' || mode) {
            element.textContent = t(key);
        } else {
            if (key === 'footer') {
                updateIconTextElement(element, key);
            } else if (element.classList.contains('category-title')) {
                const span = element.querySelector('span[data-i18n]');
                if (span) {
                    span.textContent = t(key);
                }
            } else if (element.tagName === 'BUTTON') {
                const span = element.querySelector('span');
                if (span) {
                    span.textContent = t(key);
                } else {
                    element.textContent = t(key);
                }
            } else {
                element.textContent = t(key);
            }
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (key) {
            element.placeholder = t(key);
        }
    });
    updateDynamicContent();
    updateButtonWidths();
    updateHtmlLangAttribute();
}
function updateButtonWidths() {
    const undoButton = document.getElementById('undo-button');
    const pauseButton = document.getElementById('pause-button');
    const customGridButton = document.getElementById('custom-grid');
    if (undoButton && pauseButton) {
        undoButton.style.width = 'auto';
        pauseButton.style.width = 'auto';
        const maxWidth = Math.max(
            undoButton.offsetWidth, undoButton.scrollWidth,
            pauseButton.offsetWidth, pauseButton.scrollWidth
        );
        const target = maxWidth > 0 ? maxWidth + 'px' : 'auto';
        undoButton.style.width = target;
        pauseButton.style.width = target;
    }
    if (customGridButton) {
        customGridButton.style.width = 'auto';
        const width = Math.max(customGridButton.offsetWidth, customGridButton.scrollWidth);
        if (width > 0) {
            customGridButton.style.width = width + 'px';
        }
    }
}
function updateHtmlLangAttribute() {
    const lang = getLang();
    const langMap = { zh: 'zh-CN', en: 'en', ja: 'ja' };
    document.documentElement.lang = langMap[lang] || 'en';
}
function updateDynamicContent() {
    if (window.elements && window.gameState) {
        const elements = window.elements;
        const gameState = window.gameState;
        if (elements.modeDescription) {
            elements.modeDescription.textContent = t('modeDescription') + (gameState.isEndlessMode ? t('endlessModeDesc') : t('standardMode'));
        }
        if (elements.difficultyDescription) {
            elements.difficultyDescription.textContent = t('difficultyDescription') + t(gameState.difficulty) + ` - ${gameState.gridRows}×${gameState.gridCols}` + t('grid');
        }
        if (elements.gameMessageTitle && elements.gameMessageText) {
            if (gameState.gameOver) {
                elements.gameMessageTitle.textContent = t('gameOver');
                elements.gameMessageText.textContent = t('gameOverText');
            } else if (gameState.gameWon && !gameState.isEndlessMode) {
                elements.gameMessageTitle.textContent = t('gameWon');
                elements.gameMessageText.textContent = t('gameWonText');
            }
        }
        if (elements.undoButton) {
            elements.undoButton.title = gameState.history.length === 0 ? t('noUndo') : t('undoSteps', { steps: gameState.history.length });
        }
        if (elements.toggleText) {
            elements.toggleText.textContent = elements.controlsContainer.classList.contains('collapsed') ? t('expandControls') : t('toggleControls');
        }
        if (elements.versionInfo) {
            elements.versionInfo.textContent = t('versionInfo', { version: gameVersion });
        }
        if (elements.dataTextarea) {
            elements.dataTextarea.placeholder = t('dataTextareaPlaceholder');
        }
        const webrtcAnswerInput = document.getElementById('webrtc-answer-input');
        if (webrtcAnswerInput) {
            webrtcAnswerInput.placeholder = t('webrtcPasteAnswer');
        }
        const webrtcOfferInput = document.getElementById('webrtc-offer-input');
        if (webrtcOfferInput) {
            webrtcOfferInput.placeholder = t('webrtcJoinPasteOffer');
        }
        if (window.renderKeybindingsList && document.getElementById('keybindings-list')) {
            window.renderKeybindingsList();
        }
    }
    if (window.SyncIndicator) {
        window.SyncIndicator.refresh();
    }
    if (window.webrtcSync && typeof window.webrtcSync.refreshStatus === 'function') {
        window.webrtcSync.refreshStatus();
    }
    if (window.aiAutoPlay && typeof window.aiAutoPlay.refresh === 'function') {
        window.aiAutoPlay.refresh();
    }
    updateLanguageSelector();
    updateThemeSelector();
}
function updateLanguageSelector() {
    const languageLabels = document.querySelectorAll('[for="language-toggle"]');
    languageLabels.forEach(label => {
        label.textContent = t('language');
    });
    const langMeta = {
        auto: { text: t('auto'), emoji: '', icon: 'fa-solid fa-globe' },
        zh: { text: t('chinese'), emoji: '🇨🇳', icon: '' },
        en: { text: t('english'), emoji: '🇺🇸', icon: '' },
        ja: { text: t('japanese'), emoji: '🇯🇵', icon: '' }
    };
    const currentMeta = langMeta[currentLanguage] || langMeta.auto;
    const currentLangText = currentMeta.text;
    const selectedEmoji = currentMeta.emoji;
    const selectedIcon = currentMeta.icon;
    const languageSelects = document.querySelectorAll('[data-i18n-select="true"]');
    languageSelects.forEach(select => {
        const selectSelectedDiv = select.querySelector('.select-selected');
        const selectItems = select.querySelectorAll('.select-item');
        if (selectSelectedDiv) {
            const textSpan = selectSelectedDiv.querySelector('span');
            if (textSpan) {
                updateDecoratedText(textSpan, selectedEmoji, selectedIcon, currentLangText);
            }
        }
        selectItems.forEach(item => {
            const value = item.dataset.value;
            const meta = langMeta[value];
            if (meta) {
                updateDecoratedText(item, meta.emoji, meta.icon ? meta.icon + ' mr-1' : '', meta.text);
            }
        });
    });
}
function updateThemeSelector() {
    const themeSelect = document.querySelector('#theme-toggle')?.parentElement;
    if (!themeSelect) return;
    const selectSelectedDiv = themeSelect.querySelector('.select-selected');
    const selectItems = themeSelect.querySelectorAll('.select-item');
    const themeToggle = document.querySelector('#theme-toggle');
    let currentTheme = themeToggle?.value || localStorage.getItem('2048-setting-theme');
    let themeText = '';
    let icon = '';
    let i18nKey = 'followBrowser';
    switch (currentTheme) {
        case 'auto':
            themeText = t('followBrowser');
            icon = 'fa-solid fa-desktop';
            i18nKey = 'followBrowser';
            break;
        case 'light':
            themeText = t('lightTheme');
            icon = 'fa-solid fa-sun';
            i18nKey = 'lightTheme';
            break;
        case 'dark':
            themeText = t('darkTheme');
            icon = 'fa-solid fa-moon';
            i18nKey = 'darkTheme';
            break;
        case 'custom':
            themeText = t('custom');
            icon = 'fa-solid fa-palette';
            i18nKey = 'custom';
            break;
    }
    if (selectSelectedDiv) {
        let wrapper = selectSelectedDiv.querySelector('span');
        if (!wrapper) {
            wrapper = document.createElement('span');
            selectSelectedDiv.insertBefore(wrapper, selectSelectedDiv.firstChild);
        }
        let iconEl = wrapper.querySelector('i');
        if (!iconEl) {
            iconEl = document.createElement('i');
            wrapper.insertBefore(iconEl, wrapper.firstChild);
        }
        iconEl.className = icon + ' mr-1';
        let textSpan = wrapper.querySelector('span[data-i18n]');
        if (!textSpan) {
            textSpan = document.createElement('span');
            wrapper.appendChild(textSpan);
        }
        textSpan.setAttribute('data-i18n', i18nKey);
        textSpan.textContent = themeText;
        if (!selectSelectedDiv.querySelector('i.fa-chevron-down')) {
            const chevron = document.createElement('i');
            chevron.className = 'fa fa-chevron-down text-xs ml-2 text-gray-500 dark:text-gray-400';
            selectSelectedDiv.appendChild(chevron);
        }
    }
    const themeItemConfig = {
        auto: { icon: 'fa-solid fa-desktop mr-1', key: 'followBrowser' },
        light: { icon: 'fa-solid fa-sun mr-1', key: 'lightTheme' },
        dark: { icon: 'fa-solid fa-moon mr-1', key: 'darkTheme' },
        custom: { icon: 'fa-solid fa-palette mr-1', key: 'custom' }
    };
    selectItems.forEach(item => {
        const config = themeItemConfig[item.dataset.value];
        if (!config) return;
        let iconEl = item.querySelector('i');
        if (!iconEl) {
            iconEl = document.createElement('i');
            item.insertBefore(iconEl, item.firstChild);
        }
        iconEl.className = config.icon;
        let textSpan = item.querySelector('span[data-i18n]');
        if (!textSpan) {
            textSpan = document.createElement('span');
            item.appendChild(textSpan);
        }
        textSpan.setAttribute('data-i18n', config.key);
        textSpan.textContent = t(config.key);
    });
}
function setupLanguageSelector() {
    const languageContainer = document.createElement('div');
    languageContainer.className = 'settings-select-row flex items-center justify-between mt-2 mb-2 px-2';
    const label = document.createElement('span');
    label.id = 'language-label';
    label.className = 'text-gray-700 dark:text-dark-muted';
    label.textContent = t('language');
    const customSelect = document.createElement('div');
    customSelect.className = 'custom-select relative w-full max-w-[180px]';
    customSelect.dataset.i18nSelect = 'true';
    const languages = [
        { value: 'auto', text: t('auto'), icon: 'fa-solid fa-globe' },
        { value: 'zh', text: t('chinese'), emoji: '🇨🇳' },
        { value: 'en', text: t('english'), emoji: '🇺🇸' },
        { value: 'ja', text: t('japanese'), emoji: '🇯🇵' }
    ];
    const langTextKey = { auto: 'auto', zh: 'chinese', en: 'english', ja: 'japanese' };
    const nativeSelect = document.createElement('select');
    nativeSelect.id = 'language-select';
    nativeSelect.style.display = 'none';
    languages.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang.value;
        option.setAttribute('data-i18n', langTextKey[lang.value]);
        option.textContent = lang.text;
        nativeSelect.appendChild(option);
    });
    nativeSelect.value = currentLanguage;
    nativeSelect.addEventListener('change', function () {
        const value = this.value;
        if (!setLang(value)) return;
        const picked = languages.find(lang => lang.value === value);
        updateDecoratedText(selectedText, picked && picked.emoji ? picked.emoji : '', picked && picked.icon ? picked.icon : '', t(langTextKey[value] || 'auto'));
        languages.forEach(l => {
            const langItem = selectItems.querySelector(`[data-value="${l.value}"]`);
            if (langItem) langItem.classList.toggle('selected', l.value === value);
        });
        label.textContent = t('language');
    });
    const selectSelected = document.createElement('div');
    selectSelected.className = 'select-selected flex items-center justify-between px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 cursor-pointer transition-all duration-200 hover:border-primary/50';
    selectSelected.setAttribute('aria-labelledby', 'language-label');
    const selectedText = document.createElement('span');
    const currentLangText = t(langTextKey[currentLanguage] || 'auto');
    const autoOption = languages.find(lang => lang.value === 'auto');
    if (currentLanguage === 'auto' && autoOption) {
        selectedText.innerHTML = `<i class="${autoOption.icon}"></i> ${currentLangText}`;
    } else {
        const currentOption = languages.find(lang => lang.value === currentLanguage);
        if (currentOption) {
            if (currentOption.emoji) {
                selectedText.innerHTML = `<span class="emoji-icon">${currentOption.emoji}</span> ${currentLangText}`;
            } else {
                selectedText.innerHTML = `<i class="${currentOption.icon}"></i> ${currentLangText}`;
            }
        } else {
            selectedText.innerHTML = `<i class="fa-solid fa-globe"></i> ${currentLangText}`;
        }
    }
    const arrow = document.createElement('i');
    arrow.className = 'fa fa-chevron-down text-xs ml-2 text-gray-500 dark:text-gray-400';
    selectSelected.appendChild(selectedText);
    selectSelected.appendChild(arrow);
    const selectItems = document.createElement('div');
    selectItems.className = 'select-items absolute mt-1 w-full bg-gray-100 dark:bg-gray-800 rounded-md shadow-lg border border-gray-300 dark:border-gray-600 z-20 max-h-0 opacity-0 overflow-y-auto transition-all duration-300 ease-in-out';
    languages.forEach(lang => {
        const item = document.createElement('div');
        item.className = `select-item px-3 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white cursor-pointer transition-colors ${currentLanguage === lang.value ? 'selected' : ''}`;
        item.dataset.value = lang.value;
        if (lang.emoji) {
            item.innerHTML = `<span class="emoji-icon mr-1">${lang.emoji}</span> ${lang.text}`;
        } else {
            item.innerHTML = `<i class="${lang.icon} mr-1"></i> ${lang.text}`;
        }
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            setLang(lang.value);
            nativeSelect.value = lang.value;
            const newLangText = t(langTextKey[lang.value] || 'auto');
            updateDecoratedText(selectedText, lang.emoji || '', lang.icon || '', newLangText);
            languages.forEach(l => {
                const langItem = selectItems.querySelector(`[data-value="${l.value}"]`);
                if (langItem) {
                    langItem.classList.toggle('selected', l.value === currentLanguage);
                    const updatedText = t(langTextKey[l.value] || 'auto');
                    updateDecoratedText(langItem, l.emoji || '', l.icon ? l.icon + ' mr-1' : '', updatedText);
                }
            });
            label.textContent = t('language');
            window.customSelect.close(selectItems);
        });
        selectItems.appendChild(item);
    });
    selectSelected.addEventListener('click', (e) => {
        e.stopPropagation();
        if (selectItems.style.maxHeight) {
            window.customSelect.close(selectItems);
        } else {
            window.customSelect.closeAll(selectItems);
            window.customSelect.expand(selectItems, selectSelected);
        }
    });
    selectItems.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    document.addEventListener('click', () => {
        if (!selectItems.classList.contains('hidden')) {
            window.customSelect.close(selectItems);
        }
    });
    customSelect.appendChild(selectSelected);
    customSelect.appendChild(selectItems);
    languageContainer.appendChild(label);
    languageContainer.appendChild(customSelect);
    languageContainer.appendChild(nativeSelect);
    const appearanceCategory = document.querySelector('.setting-category:nth-child(2)');
    if (appearanceCategory) {
        const anchor = appearanceCategory.querySelector('#settings-module-appearance') ||
            appearanceCategory.querySelector('#custom-theme-button-container') ||
            appearanceCategory.querySelector('.flex.items-center.justify-between');
        if (anchor) {
            anchor.parentNode.insertBefore(languageContainer, anchor.nextSibling);
        }
    }
}
function initI18n() {
    registerModule('keybind');
    setupLanguageSelector();
    addI18nAttributes();
    updateAllTranslations();
    updateHtmlLangAttribute();
    let widthRaf = 0;
    window.addEventListener('resize', function () {
        if (widthRaf) cancelAnimationFrame(widthRaf);
        widthRaf = requestAnimationFrame(function () {
            widthRaf = 0;
            updateButtonWidths();
        });
    });
    window.addEventListener('load', updateButtonWidths);
    setTimeout(function() {
        if (typeof updateThemeSelector === 'function') {
            updateThemeSelector();
        }
    }, 100);
}
function setI18nAttribute(element, key) {
    if (element) {
        element.setAttribute('data-i18n', key);
    }
}
function setById(id, key, preferSpan = false) {
    const element = document.getElementById(id);
    if (!element) return;
    if (preferSpan) {
        const span = element.querySelector('span');
        setI18nAttribute(span || element, key);
    } else {
        setI18nAttribute(element, key);
    }
}
function setBySelector(selector, key, preferSpan = false) {
    const element = document.querySelector(selector);
    if (!element) return;
    if (preferSpan) {
        const span = element.querySelector('span');
        setI18nAttribute(span || element, key);
    } else {
        setI18nAttribute(element, key);
    }
}
const i18nConfig = {
    simpleIds: [
        ['game-title', 'gameTitle'],
        ['settings-modal-title', 'settings'],
        ['data-transfer-modal-title', 'dataTransfer'],
        ['custom-grid-modal-title', 'customGrid'],
        ['custom-theme-modal-title', 'customTheme'],
        ['export-theme-modal-title', 'exportThemeModal'],
        ['ai-settings-modal-title', 'aiApiSettingsItem'],
        ['easy-mode', 'easy'],
        ['medium-mode', 'medium'],
        ['hard-mode', 'hard'],
        ['custom-grid', 'custom'],
        ['apply-custom-grid', 'apply'],
        ['cancel-custom-grid', 'cancel'],
        ['game-message-button', 'tryAgain'],
        ['custom-theme-button', 'customThemeButton']
    ],
    buttonIds: [
        ['new-game', 'newGame'],
        ['endless-mode', 'endlessMode'],
        ['undo-button', 'undo'],
        ['pause-button', 'pause'],
        ['resume-button', 'resume'],
        ['restart-button', 'restart'],
        ['settings-button', 'settings'],
        ['reset-settings-button', 'resetSettings'],
        ['export-data-button', 'exportData'],
        ['import-data-button', 'importData'],
        ['export-link-button', 'exportAsLink'],
        ['export-file-button', 'exportAsFile'],
        ['import-file-button', 'importFromFile'],
        ['save-custom-theme', 'save'],
        ['reset-custom-theme', 'reset'],
        ['export-custom-theme', 'exportTheme'],
        ['import-custom-theme', 'importTheme'],
        ['confirm-export-theme', 'export'],
        ['cancel-export-theme', 'cancel'],
        ['save-ai-settings', 'save'],
        ['reset-ai-settings', 'reset']
    ],
    selectors: [
        ['#game-header p', 'gameDescription'],
        ['.option-label:nth-child(1)', 'gridSize'],
        ['.option-label:nth-child(2)', 'difficulty'],
        ['.stats-container .text-xs:first-child', 'score'],
        ['.stats-container .text-xs:last-child', 'bestScore'],
        ['label[for="export-settings-checkbox"]', 'includeSettings'],
        ['label[for="grid-size-input"]', 'gridSizeInput'],
        ['label[for="square-grid"]', 'squareGrid'],
        ['label[for="select-all-theme-items"]', 'selectAll'],
        ['footer p', 'footer']
    ]
};
function processBatch(items, handler) {
    items.forEach(([target, key]) => handler(target, key));
}
function processSpecialCases() {
    const toggleText = document.getElementById('toggle-text');
    if (toggleText) {
        const key = elements.controlsContainer.classList.contains('collapsed') ? 'expandControls' : 'toggleControls';
        toggleText.setAttribute('data-i18n', key);
    }
    const themeExportOptions = document.querySelector('#theme-export-options');
    if (themeExportOptions) {
        const h3Element = themeExportOptions.previousElementSibling;
        if (h3Element && h3Element.tagName === 'H3') {
            h3Element.setAttribute('data-i18n', 'selectThemeItems');
        }
    }
}
function addI18nAttributes() {
    processBatch(i18nConfig.simpleIds, (id, key) => setById(id, key));
    processBatch(i18nConfig.buttonIds, (id, key) => setById(id, key, true));
    processBatch(i18nConfig.selectors, (selector, key) => setBySelector(selector, key));
    processSpecialCases();
}
window.i18n = {
    version: i18nVersion,
    getLang: getLang,
    setLang: setLang,
    t: t,
    updateAllTranslations: updateAllTranslations,
    updateDynamicContent: updateDynamicContent,
    clearTranslationCache: clearTranslationCache,
    registerModule: registerModule,
    registerPluginTranslations: registerPluginTranslations,
    init: initI18n
};
window.i18nModuleLoaded = true;
console.log('i18n Module v' + i18nVersion + ' loaded');