/**
 * @file docData.js
 * @description Web mai Chart X 開發者手冊詞條與導覽結構資料。
 */

export const DOC_CORE_NOTICES = [
    {
        label: '信任模型',
        text: '擴充程式以 ES 模組載入，在瀏覽器主執行緒執行，可以修改頁面 DOM 和讀取專案資料。`ctx` 的權限控制適用於主程式提供的 API。'
    },
    {
        label: 'Worker 模式未實作',
        text: '將 `runtime` 設為 `worker` 可通過描述檔格式檢查，但啟用會失敗，狀態會設為 `error`。'
    },
    {
        label: '錄影逐幀離線渲染',
        text: '譜面影片匯出採用固定幀率逐幀離線渲染，動畫必須完全依 `renderContext.globalTime` 計算，不得依賴 `requestAnimationFrame`、`Date.now()` 或 `performance.now()`。'
    }
];

export const DOC_CATEGORIES = [
    { id: 'simai-syntax', label: 'Simai 語法指南', defaultDocId: 'simai-general-overview' },
    { id: 'extension-api', label: '擴充程式 API', defaultDocId: 'guide-overview' },
    { id: 'protocols', label: '開放協定', defaultDocId: 'werp-overview' },
    { id: 'architecture', label: '核心架構', defaultDocId: 'arch-overview' }
];

export const DOC_GROUPS = [
    {
        id: 'group-guide',
        category: 'extension-api',
        title: '開發入門與規範',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-ctx-base',
        category: 'extension-api',
        title: 'ctx 基礎',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-ctx-editor',
        category: 'extension-api',
        title: 'ctx.editor',
        mono: true,
        defaultOpen: true
    },
    {
        id: 'group-ctx-playback',
        category: 'extension-api',
        title: 'ctx.playback',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-chart',
        category: 'extension-api',
        title: 'ctx.chart',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-project',
        category: 'extension-api',
        title: 'ctx.project',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-view',
        category: 'extension-api',
        title: 'ctx.view',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-render',
        category: 'extension-api',
        title: 'ctx.render',
        mono: true,
        defaultOpen: true
    },
    {
        id: 'group-ctx-commands',
        category: 'extension-api',
        title: 'ctx.commands',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-events',
        category: 'extension-api',
        title: 'ctx.events',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-ui',
        category: 'extension-api',
        title: 'ctx.ui',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-storage',
        category: 'extension-api',
        title: 'ctx.storage',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-i18n',
        category: 'extension-api',
        title: 'ctx.i18n',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-settings',
        category: 'extension-api',
        title: 'ctx.settings',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-ctx-assets',
        category: 'extension-api',
        title: 'ctx.assets',
        mono: true,
        defaultOpen: false
    },
    {
        id: 'group-events-schema',
        category: 'extension-api',
        title: '事件與設定面板',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-werp',
        category: 'protocols',
        title: '擴充儲存庫協定',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-architecture',
        category: 'architecture',
        title: '主程式架構與引擎',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-pair-sync',
        category: 'protocols',
        title: '近場配對信令協定',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-simai-general',
        category: 'simai-syntax',
        title: '通則',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-simai-standard',
        category: 'simai-syntax',
        title: 'Simai 語法',
        mono: false,
        defaultOpen: true
    },
    {
        id: 'group-simai-alpha',
        category: 'simai-syntax',
        title: '非標準 Simai 語法',
        mono: false,
        defaultOpen: true
    }
];

export const DOC_ITEMS = [
    /* ======================================================================
       一、快速開始與規範
       ====================================================================== */
    {
        id: 'guide-overview',
        category: 'extension-api',
        groupId: 'group-guide',
        stability: 'stable',
        title: '擴充程式總覽',
        sidebarLabel: '總覽',
        sidebarMono: false,
        subtitle: 'Web mai Chart X 在瀏覽器中載入擴充程式，並透過 `ctx` 提供編輯器 API。',
        guideSections: [
            {
                id: 'sec-overview',
                title: '執行模型',
                paragraphs: [
                    '主程式以 ES 模組載入擴充程式。擴充程式與編輯器在同一個頁面的主執行緒執行，可以修改頁面 DOM，也可以讀取目前的專案資料。請只啟用來源可信的擴充程式。'
                ],
                warning: {
                    title: 'Worker 模式尚未支援',
                    text: '在 `manifest.json` 將 `runtime` 設為 `worker` 可通過描述檔格式檢查，但啟用會失敗，擴充程式的狀態會設為 `error`。'
                }
            },
            {
                id: 'sec-permissions',
                title: '權限與 ctx',
                paragraphs: [
                    '在 `manifest.json` 的 `permissions` 清單中宣告需要的權限。啟用時，主程式把ctx `ctx` 傳給擴充程式的進入點。權限清單決定 `ctx` 提供哪些編輯器 API；擴充程式對頁面的存取仍遵循瀏覽器的同源規則。',
                    '例如，擴充程式須宣告 `ui:toast` 才能呼叫 `ctx.ui.toast()` 顯示通知。頂欄選單與設定面板也透過各自的 API 宣告，由主程式統一繪製。'
                ]
            },
            {
                id: 'sec-video-render',
                title: '逐幀離線錄影渲染機制',
                paragraphs: [
                    'Web mai Chart X 的譜面影片匯出採用固定幀率逐幀離線渲染，並非即時螢幕擷取。於 `ctx.render.registerOverlay` 設定 `target: "main"` 且 `includeInVideo: true` 的圖層會被納入輸出影片。',
                    '離線渲染期間不依賴 `requestAnimationFrame`，也不應使用 `Date.now()` 或 `performance.now()` 推算動畫進度，所有視覺效果必須完全依據傳入的 `globalTime` 計算。'
                ]
            }
        ],
        examplesTitle: '範例',
        examplesIntro: '進入點支援同步與非同步函式。主程式會在停用或移除擴充程式時，回收透過 `ctx` 註冊的資源。自行建立的計時器則應在進入點回傳的清理函式中取消。以下範例延遲一秒顯示通知；若在這一秒內停用擴充程式，通知就會取消。',
        examples: [{
            label: 'index.js',
            code: `export default function activate(ctx) {
    if (!ctx.hasPermission('ui:toast')) return;

    const timer = setTimeout(() => {
        ctx.ui.toast({ content: '擴充程式已啟用', type: 'success' });
    }, 1000);

    return () => clearTimeout(timer);
}`
        }],
        seeAlsoTitle: '延伸閱讀',
        summary: {
            namespace: '開發入門',
            permission: '無',
            constant: '無',
            async: '支援同步或非同步進入點',
            runtime: 'Trusted 主執行緒模式，無沙盒',
            since: 'API v1'
        },
        seeAlso: ['guide-minimal-plugin', 'guide-manifest', 'guide-permissions', 'guide-lifecycle-events', 'ctx-base']
    },
    {
        id: 'guide-minimal-plugin',
        category: 'extension-api',
        groupId: 'group-guide',
       stability: 'stable',
        title: '建立第一個擴充程式',
        codeTitle: 'manifest.json + index.js',
        sidebarLabel: '建立第一個擴充程式',
        sidebarMono: false,
        subtitle: 'manifest 與進入點的最小組成，以及兩種載入方式。',
        status: {
            variant: 'free',
            label: '快速實作總覽',
            permissions: ['commands:register', 'ui:menu', 'ui:toast'],
            envs: ['ZIP 本機匯入', 'WERP 遠端安裝', 'Trusted 主執行緒'],
            apiVersion: 'API v1'
        },
        overview: [
            '擴充程式至少包含 `manifest.json` 與進入點 JavaScript 模組，打包為 `.zip` 即可安裝。',
            '載入方式有兩種：開發測試時從編輯器頂欄拼圖選單的「管理擴充程式」匯入本機 `.zip`；公開發布時託管 WERP 協定的 `index.json` 與 `.zip`，由管理器的「擴充來源」分頁下載、經 SHA-256 校驗後安裝至 IndexedDB。'
        ],
        tables: [
            {
                title: 'manifest.json 欄位',
                columns: ['欄位', '型別', '必填', '預設', '說明'],
                rows: [
                    ['`id`', 'string', '是', '無', '反向網域格式唯一識別碼，須符合 `/^[a-z0-9][a-z0-9_-]*(\\.[a-z0-9][a-z0-9_-]*)+$/i`，例如 `com.example.hello-plugin`'],
                    ['`name`', 'string', '是', '無', '擴充程式顯示名稱，不可為空字串'],
                    ['`version`', 'string', '是', '無', '擴充程式版本字串，建議採用語意化版本格式如 `1.0.0`'],
                    ['`apiVersion`', 'number', '否', '`1`', '目標擴充 API 版本，須為正整數且不可高於系統現行版本 `1`'],
                    ['`description`', 'string', '否', '`""`', '顯示於管理視窗與權限確認框的簡要功能說明'],
                    ['`author`', 'string', '否', '`""`', '開發者或維護團隊名稱'],
                    ['`entry`', 'string', '否', '`"index.js"`', '進入點 ESM 模組於壓縮檔內的相對路徑'],
                    ['`permissions`', 'Array<string>', '否', '`[]`', '宣告所需官方權限識別碼陣列，出現任何不在 20 項白名單內的字串即拒絕載入'],
                    ['`runtime`', 'string', '否', '`"trusted"`', '執行環境宣告，僅支援 `trusted`；`worker` 字串雖可通過描述檔格式驗證，但屬於保留但未實作功能，啟用時會進入錯誤狀態'],
                    ['`homepage`', 'string', '否', '`""`', '擴充程式首頁或原始碼倉庫網址，非空時必須為 `https://` 協定'],
                    ['`termsUrl`', 'string', '否', '`""`', '服務條款頁面網址，非空時必須為 `https://` 協定'],
                    ['`privacyUrl`', 'string', '否', '`""`', '隱私權政策頁面網址，非空時必須為 `https://` 協定']
                ]
            },
            {
                title: '載入方式',
                columns: ['載入方式', '路徑', '情境', '驗證與儲存'],
                rows: [
                    ['本機 ZIP 匯入', '頂欄拼圖選單 → 管理擴充程式 → 匯入擴充程式', '本機開發除錯與單機安裝', '解析 ZIP 後驗證 `manifest.json`、彈出權限授權視窗，確認後寫入 IndexedDB 並以 Blob URL 載入執行'],
                    ['WERP 遠端來源', '管理擴充程式 → 擴充來源 → 新增索引網址', '公開發布與自動更新檢查', '讀取同源 HTTPS `index.json`、依 `sha256` 校驗下載之 `.zip` 後驗證 manifest 並請求權限授權']
                ]
            }
        ],
        callouts: [
            {
                variant: 'warning',
                title: '執行模式提醒',
                items: [
                    '請省略 `runtime` 或明確設為 `"trusted"`。切勿依賴 `"worker"` 進行沙盒隔離，該模式目前僅保留欄位檢查而未實作執行通道。',
                    '所有擴充程式皆於瀏覽器主執行緒執行，可存取頁面 DOM 與專案資料，安裝前會向使用者展示所宣告的 `permissions` 與開發者連結。'
                ]
            }
        ],
        examples: [
            {
                label: '1. manifest.json',
                code: `{
  "id": "com.example.minimal-stats",
  "name": "最小譜面字數統計擴充程式",
  "version": "1.0.0",
  "apiVersion": 1,
  "description": "於頂欄選單新增按鈕，點擊時讀取編輯器內容並顯示提示訊息。",
  "author": "Plugin Developer",
  "entry": "index.js",
  "runtime": "trusted",
  "permissions": [
    "editor:read",
    "commands:register",
    "ui:menu",
    "ui:toast"
  ]
}`
            },
            {
                label: '2. index.js',
                code: `export default function activate(ctx) {
    const offCommand = ctx.commands.register('countChars', () => {
        const text = ctx.editor.getText();
        ctx.ui.toast({
            content: \`目前譜面文字長度：\${text.length} 字元\`,
            type: 'info',
            timeout: 2500
        });
    }, { title: '統計譜面字數' });

    const offMenu = ctx.ui.registerMenuItem({
        id: 'count-chars',
        label: '統計譜面字數',
        commandId: 'countChars'
    });

    ctx.ui.toast({
        content: \`[\${ctx.extensionId}] 擴充程式已啟動\`,
        type: 'success',
        timeout: 2000
    });

    return () => {
        offMenu();
        offCommand();
    };
}`
            },
            {
                label: '3. 打包指令',
                code: `# PowerShell
Compress-Archive -Path "manifest.json", "index.js" -DestinationPath "minimal-stats-1.0.0.zip" -Force

# Bash / macOS / Linux
zip -r minimal-stats-1.0.0.zip manifest.json index.js`
            }
        ],
        notes: [
            '`manifest.json` 與 `index.js` 可放在 ZIP 根目錄，或包在一層子資料夾內。',
            '進入點必須匯出 `export default function activate(ctx)` 或 `export function activate(ctx)`，缺少時載入失敗。',
            '停用或卸載時，透過 ctx 註冊的項目由 `disposables` 自動回收，不需手動呼叫 `offMenu()` 或 `offCommand()`。自行建立的 `setInterval` 與全域事件監聽須在清理函式中清除。'
        ],
        summary: {
            namespace: '開發入門',
            permission: '依實際呼叫的 API 宣告',
            constant: 'EXTENSION_API_VERSION = 1',
            async: '支援同步或非同步 activate',
            runtime: 'Trusted 主執行緒模式',
            since: 'API v1'
        },
        seeAlso: ['guide-manifest', 'guide-permissions', 'guide-lifecycle-events', 'guide-packaging', 'ctx-base']
    },
    {
        id: 'guide-manifest',
        category: 'extension-api',
        groupId: 'group-guide',
       stability: 'stable',
        title: 'manifest.json 規格',
        codeTitle: 'manifest.json',
        sidebarLabel: 'manifest.json 規格',
        sidebarMono: false,
        subtitle: 'ZIP 目錄結構、manifest 必填欄位與匯入時的檢查。',
        status: {
            variant: 'free',
            label: '封裝規範',
            permissions: ['ZIP 封裝檔'],
            envs: ['根目錄平鋪', '單層目錄包裹'],
            apiVersion: 'API v1'
        },
        overview: [
            '擴充程式封裝為 `.zip`。檔案可放在根目錄，或包在一層根資料夾內。',
            '匯入時檢查 `id` 格式、`permissions` 白名單、`runtime` 值域、`apiVersion` 相容性與 `https://` 連結欄位。'
        ],
        tables: [
            {
                title: 'manifest.json 欄位',
                columns: ['欄位', '型別', '必填', '預設', '說明'],
                rows: [
                    ['`id`', '字串', '是', '無', '擴充唯一識別碼，須符合反向網域格式，例如 `com.example.my-plugin`'],
                    ['`name`', '字串', '是', '無', '擴充程式顯示名稱'],
                    ['`version`', '字串', '是', '無', '語意化版本號，例如 `1.0.0`'],
                    ['`apiVersion`', '整數', '否', '`1`', '目標擴充 API 版本，須為正整數且不可高於系統支援版本'],
                    ['`description`', '字串', '否', '`""`', '擴充功能簡要說明'],
                    ['`author`', '字串', '否', '`""`', '作者或維護組織名稱'],
                    ['`entry`', '字串', '否', '`"index.js"`', 'JavaScript 進入點模組相對路徑'],
                    ['`permissions`', '字串陣列', '否', '`[]`', '請求的權限清單，若包含未定義字串將導致載入驗證失敗'],
                    ['`runtime`', '字串', '否', '`"trusted"`', '執行模式：目前僅支援 `trusted` 主執行緒模式；`worker` 為保留但未實作欄位，啟用時會回報錯誤'],
                    ['`homepage`', '字串', '否', '`""`', '專案首頁、原始碼倉庫或文件網址，須使用 `https://`'],
                    ['`termsUrl`', '字串', '否', '`""`', '開發者提供的服務條款網址，須使用 `https://`'],
                    ['`privacyUrl`', '字串', '否', '`""`', '開發者提供的隱私權政策網址，須使用 `https://`']
                ]
            }
        ],
        notes: [
            '`id` 須符合 `/^[a-z0-9][a-z0-9_-]*(\\.[a-z0-9][a-z0-9_-]*)+$/i`，至少包含一個小數點。',
            '`homepage`、`termsUrl`、`privacyUrl` 只接受 `https://` 網址。',
            '`runtime: "worker"` 只通過 `validateExtensionManifest` 格式檢查；Worker 執行環境尚未實作，呼叫 `activate()` 時拒絕並設為 `error`。'
        ],
        examples: [
            {
                label: 'ZIP 目錄結構',
                code: `// 結構一：檔案位於壓縮檔根目錄
my-extension.zip
├── manifest.json
└── index.js

// 結構二：檔案包含單層目錄包裹
my-extension.zip
└── my-extension/
    ├── manifest.json
    └── index.js`
            },
            {
                label: 'manifest.json',
                code: `{
  "id": "com.wmcx.test-video-blur-border",
  "name": "外圍影片模糊測試擴充程式",
  "version": "1.0.0",
  "apiVersion": 1,
  "description": "讀取本機影片並於背景降解析度模糊後繪製於外圍區域。",
  "author": "WMCX Test",
  "entry": "index.js",
  "permissions": [
    "render:overlay",
    "settings:override",
    "events:subscribe",
    "playback:read",
    "ui:menu",
    "ui:popover",
    "ui:toast"
  ]
}`
            }
        ],
        summary: {
            namespace: '封裝規範',
            permission: '無',
            constant: '無',
            async: '靜態描述檔',
            runtime: '匯入階段驗證',
            since: 'API v1'
        },
        seeAlso: ['guide-permissions', 'guide-packaging', 'werp-overview']
    },
    {
        id: 'guide-permissions',
        category: 'extension-api',
        groupId: 'group-guide',
        stability: 'stable',
        title: '權限常數表',
        codeTitle: 'EXTENSION_PERMISSIONS',
        sidebarLabel: '權限常數表',
        sidebarMono: false,
        subtitle: '權限識別碼、常數與對應的 API。',
        status: {
            variant: 'perm',
            label: '權限白名單',
            permissions: ['20 項官方權限'],
            envs: ['Strict 白名單驗證'],
            apiVersion: 'API v1'
        },
        overview: [
            '所需權限在 `manifest.json` 的 `permissions` 宣告。白名單外的字串會在匯入與載入時被拒絕。',
            '未宣告某命名空間的權限時，`ctx` 上對應屬性為 `undefined`。'
        ],
        tables: [
            {
                title: '權限清單',
                columns: ['權限識別碼', '權限常數', '說明'],
                rows: [
                    ['`editor:read`', '`EXTENSION_PERMISSIONS.EDITOR_READ`', '讀取編輯器譜面全文與選取區資訊'],
                    ['`editor:write`', '`EXTENSION_PERMISSIONS.EDITOR_WRITE`', '置換編輯器選取區或指定範圍文字'],
                    ['`chart:read`', '`EXTENSION_PERMISSIONS.CHART_READ`', '讀取目前譜面解析結果與封面圖片網址'],
                    ['`project:read`', '`EXTENSION_PERMISSIONS.PROJECT_READ`', '讀取目前開啟專案的唯讀快照與媒體資源'],
                    ['`view:read`', '`EXTENSION_PERMISSIONS.VIEW_READ`', '讀取目前編輯器檢視模式快照'],
                    ['`playback:read`', '`EXTENSION_PERMISSIONS.PLAYBACK_READ`', 'ctx.playback.getState()與時間軸總長度'],
                    ['`playback:seek`', '`EXTENSION_PERMISSIONS.PLAYBACK_SEEK`', '跳轉至指定秒數或相對微調播放進度'],
                    ['`render:overlay`', '`EXTENSION_PERMISSIONS.RENDER_OVERLAY`', '註冊畫布自訂疊加圖層、請求畫布重繪與建立受控逐幀影片解碼器'],
                    ['`commands:register`', '`EXTENSION_PERMISSIONS.COMMANDS_REGISTER`', '註冊具備擴充名稱空間的自訂指令'],
                    ['`events:subscribe`', '`EXTENSION_PERMISSIONS.EVENTS_SUBSCRIBE`', '訂閱系統開放白名單事件'],
                    ['`settings:read`', '`EXTENSION_PERMISSIONS.SETTINGS_READ`', '讀取應用程式原生設定的深層凍結唯讀快照'],
                    ['`settings:override`', '`EXTENSION_PERMISSIONS.SETTINGS_OVERRIDE`', '動態層疊覆寫應用程式原生設定'],
                    ['`assets:read`', '`EXTENSION_PERMISSIONS.ASSETS_READ`', '讀取系統目前載入的圖片貼圖與音效素材鍵名清單'],
                    ['`assets:override`', '`EXTENSION_PERMISSIONS.ASSETS_OVERRIDE`', '動態層疊覆寫圖片貼圖與判定打擊音效素材'],
                    ['`ui:toast`', '`EXTENSION_PERMISSIONS.UI_TOAST`', '呼叫全域通知'],
                    ['`ui:menu`', '`EXTENSION_PERMISSIONS.UI_MENU`', '於頂欄拼圖選單註冊二級選單項目'],
                    ['`ui:popover`', '`EXTENSION_PERMISSIONS.UI_POPOVER`', '開啟原生設定面板與存取隔離設定值'],
                    ['`ui:overlay`', '`EXTENSION_PERMISSIONS.UI_OVERLAY`', '建立受控的浮動元件掛載容器'],
                    ['`storage`', '`EXTENSION_PERMISSIONS.STORAGE`', '於系統分配的隔離儲存空間讀寫擴充專屬資料'],
                    ['`i18n:register`', '`EXTENSION_PERMISSIONS.I18N_REGISTER`', '註冊多語系字典並使用擴充翻譯函式']
                ]
            }
        ],
        summary: {
            namespace: '權限控管',
            permission: '清單內擇一或組合宣告',
            constant: 'EXTENSION_PERMISSIONS',
            async: '同步注入',
            runtime: 'Trusted 主執行緒模式',
            since: 'API v1'
        },
        seeAlso: ['guide-manifest', 'ctx.hasPermission', 'guide-security']
    },
    {
        id: 'guide-lifecycle',
        category: 'extension-api',
        groupId: 'group-guide',
        stability: 'stable',
        title: '生命週期與清理',
        codeTitle: 'activate(ctx)',
        sidebarLabel: '生命週期與清理',
        sidebarMono: false,
        subtitle: '進入點匯出格式、啟動失敗處理與停用時的清理。',
        status: {
            variant: 'free',
            label: '生命週期規範',
            permissions: ['預設支援'],
            envs: ['崩潰防護機制', '安全模式支援'],
            apiVersion: 'API v1'
        },
        overview: [
            '進入點匯出 `export default function activate(ctx)` 或 `export function activate(ctx)`。',
            '啟動時驗證 `manifest.json`、建立 `ctx`、捕捉啟動例外，並收集啟動函式回傳的清理函式或具備 `dispose` 的物件。'
        ],
        notes: [
            '自動回收只涵蓋透過 `ctx` 註冊的指令、事件監聽、疊加圖層、逐幀影片解碼器、選單項目、浮動元件、多語系詞典、編輯器設定覆寫與素材覆寫。',
            '自行在 `window`、`document` 綁定的事件、計時器與背景 Worker，須在清理函式中釋放。',
            '啟動崩潰防護以 `sessionStorage` 鍵 `wmcx_ext_activating` 追蹤；崩潰導致異常重載時，下次啟動自動停用該擴充程式。',
            '編輯器網址加上 `?safeMode=1` 或 `?safeMode=true` 時，只登錄已安裝擴充程式、不自動啟動。'
        ],
        examples: [
            {
                label: '清理函式',
                code: `// 方式一：直接回傳清理函式
export default function activate(ctx) {
    const timer = setInterval(() => {}, 1000);
    return () => {
        clearInterval(timer);
    };
}

// 方式二：回傳具備 dispose 方法之物件
export function activate(ctx) {
    const controller = new AbortController();
    return {
        dispose() {
            controller.abort();
        }
    };
}`
            }
        ],
        summary: {
            namespace: '生命週期',
            permission: '無',
            constant: '無',
            async: '清理函式自動執行',
            runtime: 'Trusted 主執行緒模式',
            since: 'API v1'
        },
        seeAlso: ['guide-security', 'ctx.commands.register', 'ctx.render.registerOverlay']
    },
    {
        id: 'guide-security',
        category: 'extension-api',
        groupId: 'group-guide',
        stability: 'stable',
        title: '安全規範',
        sidebarLabel: '安全規範',
        sidebarMono: false,
        subtitle: '樣式隔離、名稱衝突與網路服務揭露。',
        status: {
            variant: 'caution',
            label: '安全開發要求',
            permissions: ['強制開發守則'],
            envs: ['Shadow DOM 建議', '命名空間強制隔離'],
            apiVersion: 'API v1'
        },
        overview: [
            '指令與翻譯鍵以ctx.extensionId區分。外部輸入、網路存取與資料傳送仍由開發者處理與揭露。'
        ],
        callouts: [
            {
                variant: 'danger',
                title: '開發限制',
                items: [
                    '禁止使用 `eval()`、`new Function()` 或以字串形式執行動態腳本。',
                    '不得將外部資料、使用者輸入或未跳脫字串指定給 `innerHTML`，文字渲染一律使用 `textContent`。',
                    '不得擅自收集或傳送使用者譜面、本地儲存資料或帳號資訊。'
                ]
            }
        ],
        notes: [
            '用 `ctx.ui.createFloatingWidget` 建立介面時，建議以 `element.attachShadow({ mode: "open" })` 隔離樣式。',
            '註冊的指令與翻譯鍵強制加上 `ext.${extensionId}.` 前綴。',
            '設定與資料分別存於 `wmcx_ext_settings_<id>`、`wmcx_ext_data_<id>`；不要跨擴充程式直接讀寫 `localStorage`。',
            '設定覆寫路徑不可包含 `__proto__`、`constructor`、`prototype`。',
            '純離線擴充程式不強制提供條款連結；有外部連線、向 AI 服務傳送資料或輸入第三方金鑰時，須在介面揭露，並在 `manifest.json` 提供 `privacyUrl` 與 `termsUrl`。'
        ],
        examples: [
            {
                label: 'Shadow DOM',
                code: `const widget = ctx.ui.createFloatingWidget({ id: 'my-widget' });
const shadow = widget.element.attachShadow({ mode: 'open' });

const style = document.createElement('style');
style.textContent = \`
    :host {
        display: block;
        user-select: none;
    }
    .box {
        background: rgba(17, 17, 17, 0.88);
        color: #f0f0f0;
        padding: 8px 12px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.12);
    }
\`;

const box = document.createElement('div');
box.className = 'box';
box.textContent = '安全隔離元件';

shadow.append(style, box);`
            }
        ],
        summary: {
            namespace: '安全規範',
            permission: '無',
            constant: '無',
            async: '靜態守則與介面防護',
            runtime: '全階段適用',
            since: 'API v1'
        },
        seeAlso: ['ctx.ui.createFloatingWidget', 'ctx.storage.set', 'werp-overview']
    },
    {
        id: 'guide-packaging',
        category: 'extension-api',
        groupId: 'group-guide',
        stability: 'stable',
        title: '打包與安裝',
        sidebarLabel: '打包與安裝',
        sidebarMono: false,
        subtitle: '打包為 ZIP 後，從擴充程式管理器匯入測試。',
        status: {
            variant: 'free',
            label: '實作流程',
            permissions: ['範例對照'],
            envs: ['本機 ZIP 匯入測試'],
            apiVersion: 'API v1'
        },
        overview: [
            '`examples/` 目錄有可執行範例，如 `examples/test-video-blur-border`（主畫布 `afterBorder` 疊加、設定面板、設定覆寫、播放事件同步）。'
        ],
        notes: [
            '1. 開啟編輯器，點頂欄右側拼圖圖示。',
            '2. 點選單最下方的「管理擴充程式」。',
            '3. 點「匯入擴充程式」，選取 `.zip` 檔。',
            '4. 確認對話框列出的權限與開發者連結，點「安裝並啟用」。'
        ],
        examples: [
            {
                label: 'PowerShell 打包',
                code: `Compress-Archive -Path "manifest.json", "index.js" -DestinationPath "my-extension.zip" -Force`
            }
        ],
        summary: {
            namespace: '測試與發布',
            permission: '依擴充程式需求宣告',
            constant: '無',
            async: '手動或自動化打包',
            runtime: '瀏覽器擴充管理器',
            since: 'API v1'
        },
        seeAlso: ['guide-manifest', 'werp-install-flow', 'ctx.render.registerOverlay']
    },

    /* ======================================================================
       二、ctx 基礎屬性
       ====================================================================== */
    {
        id: 'ctx-base',
        category: 'extension-api',
        groupId: 'group-ctx-base',
       stability: 'stable',
        title: 'ctx',
        codeTitle: 'ctx',
        sidebarLabel: 'ctx',
        sidebarMono: true,
        badge: '物件',
        subtitle: '主程式傳給進入點的 API 入口：版本、識別碼、權限查詢與已授權的 API。',
        status: {
            variant: 'free',
            label: '預設注入',
            permissions: ['免權限'],
            envs: ['Trusted 主執行緒模式', '無隔離沙盒'],
            apiVersion: 'API v1'
        },
        overview: [
            '不論 `manifest.json` 宣告何種權限，`activate(ctx)` 的 `ctx` 一律包含 `apiVersion`、`extensionId`、`hasPermission()`。',
            '其餘子命名空間（如 `ctx.editor`、`ctx.playback`、`ctx.render`）只在對應權限授權時建立，未授權為 `undefined`。',
            '信任模型：擴充程式在瀏覽器主執行緒執行，無沙盒隔離，可存取與修改頁面 DOM、讀取專案資料。`ctx` 的凍結與權限過濾是 API 層級控管，不是安全沙盒。'
        ],
        callouts: [
            {
                variant: 'warning',
                title: '主執行緒執行與 runtime: worker 未實作說明',
                items: [
                    '擴充程式在主執行緒以動態 `import()` 執行，與主應用程式共享同源 DOM、IndexedDB 與全域環境；`Object.freeze(scoped)` 僅限制官方介面物件屬性，無法阻止直接存取瀏覽器全域物件。',
                    '`manifest.json` 中的 `runtime: "worker"` 目前為保留但未實作欄位；設定為 `worker` 的擴充程式在啟用階段會被拒絕並標記為錯誤狀態，請勿將其視為可用功能。'
                ]
            }
        ],
        tables: [
            {
                title: '基礎成員',
                columns: ['屬性／方法', '型別', '說明'],
                rows: [
                    ['`ctx.apiVersion`', '`number`', '目前擴充系統 API 版本整數，現行固定為 `1`'],
                    ['`ctx.extensionId`', '`string`', '目前擴充唯一識別碼，對應 `manifest.json` 的 `id` 欄位'],
                    ['`ctx.hasPermission(perm)`', '`Function`', '檢查目前擴充是否已被授予指定權限字串，回傳布林值']
                ]
            }
        ],
        examples: [
            {
                label: '寫法',
                code: `export default function activate(ctx) {
    console.log('擴充 ID:', ctx.extensionId);
    console.log('API 版本:', ctx.apiVersion);

    if (ctx.hasPermission('editor:read')) {
        console.log('譜面字數:', ctx.editor.getText().length);
    }
}`
            }
        ],
        notes: [
            '`ctx` 與各子命名空間皆以 `Object.freeze` 凍結，不可新增或覆寫屬性。',
            '擴充程式停用或進入錯誤狀態後，先前的事件訂閱、圖層註冊與解碼器回呼會失效或自動回收。'
        ],
        summary: {
            namespace: 'ctx',
            permission: '無',
            constant: '無',
            async: '同步物件',
            runtime: 'Trusted 主執行緒模式，無沙盒',
            since: 'API v1'
        },
        seeAlso: ['ctx.apiVersion', 'ctx.extensionId', 'ctx.hasPermission', 'guide-overview', 'guide-minimal-plugin']
    },
    {
        id: 'ctx.apiVersion',
        category: 'extension-api',
        groupId: 'group-ctx-base',
        stability: 'stable',
        title: 'ctx.apiVersion',
        codeTitle: 'ctx.apiVersion',
        sidebarLabel: 'apiVersion',
        sidebarMono: true,
        badge: '唯讀屬性',
        subtitle: '擴充 API 版本，整數。',
        status: {
            variant: 'free',
            label: '免權限',
            permissions: ['預設注入'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '唯讀。值為 `EXTENSION_API_VERSION` 常數，目前為 `1`。'
        ],
        syntax: `ctx.apiVersion`,
        returns: {
            type: 'number',
            description: '整數值，目前固定為 `1`。'
        },
        examples: [
            {
                label: '寫法',
                code: `export default function activate(ctx) {
    if (ctx.apiVersion < 1) {
        return;
    }
}`
            }
        ],
        summary: {
            namespace: 'ctx',
            permission: '免權限',
            constant: '無',
            async: '同步屬性',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx-base', 'ctx.extensionId', 'ctx.hasPermission']
    },
    {
        id: 'ctx.extensionId',
        category: 'extension-api',
        groupId: 'group-ctx-base',
        stability: 'stable',
        title: 'ctx.extensionId',
        codeTitle: 'ctx.extensionId',
        sidebarLabel: 'extensionId',
        sidebarMono: true,
        badge: '唯讀屬性',
        subtitle: 'manifest.json 宣告的識別碼。',
        status: {
            variant: 'free',
            label: '免權限',
            permissions: ['預設注入'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '唯讀字串，與 `manifest.json` 的 `id` 相同。'
        ],
        syntax: `ctx.extensionId`,
        returns: {
            type: 'string',
            description: '反向網域格式的擴充識別碼字串，例如 `"com.example.my-plugin"`。'
        },
        examples: [
            {
                label: '寫法',
                code: `export default function activate(ctx) {
    console.info(\`[\${ctx.extensionId}] 已完成載入\`);
}`
            }
        ],
        summary: {
            namespace: 'ctx',
            permission: '免權限',
            constant: '無',
            async: '同步屬性',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx-base', 'ctx.apiVersion', 'ctx.hasPermission']
    },
    {
        id: 'ctx.hasPermission',
        category: 'extension-api',
        groupId: 'group-ctx-base',
        stability: 'stable',
        title: 'ctx.hasPermission()',
        codeTitle: 'ctx.hasPermission()',
        sidebarLabel: 'hasPermission()',
        sidebarMono: true,
        badge: '方法',
        subtitle: '查詢指定權限是否已授權。',
        status: {
            variant: 'free',
            label: '免權限',
            permissions: ['預設注入'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '依使用者授權與 `manifest.json` 宣告，回傳指定權限字串是否已啟用。'
        ],
        syntax: `ctx.hasPermission(permissionString)`,
        parameters: [
            {
                name: 'permissionString',
                type: 'string',
                required: true,
                description: '欲檢查的官方權限識別碼字串，例如 `editor:write` 或 `ui:toast`。'
            }
        ],
        returns: {
            type: 'boolean',
            description: '若已授權該權限回傳 `true`，否則回傳 `false`。'
        },
        examples: [
            {
                label: '寫法',
                code: `if (ctx.hasPermission('ui:toast')) {
    ctx.ui.toast({ content: '操作完成', type: 'info' });
}`
            }
        ],
        summary: {
            namespace: 'ctx',
            permission: '免權限',
            constant: '無',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['guide-permissions', 'ctx-base']
    },

    /* ======================================================================
       三、ctx.editor ctx.editor
       ====================================================================== */
    {
        id: 'ctx.editor',
        category: 'extension-api',
        groupId: 'group-ctx-editor',
        stability: 'stable',
        title: 'ctx.editor',
        codeTitle: 'ctx.editor',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '讀寫 simai 譜面文字、選取範圍與編輯器事件。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['editor:read', 'editor:write'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '在 `manifest.json` 宣告 `editor:read` 或 `editor:write` 時提供；皆未宣告時 `ctx.editor` 為 `undefined`。',
            '`editor:read` 提供 `getText()`、`getSelection()`、`on()`；`editor:write` 提供 `replaceSelection()`。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`getText()`', '`editor:read`', '取得編輯器目前全文內容'],
                    ['`getSelection()`', '`editor:read`', '取得選取區起迄索引與選取文字'],
                    ['`on(eventName, handler)`', '`editor:read`', '訂閱編輯器輸入、按鍵、失焦或選取變更事件'],
                    ['`replaceSelection(replacement, start, end)`', '`editor:write`', '置換選取區或指定索引範圍的文字']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.editor',
            permission: 'editor:read 或 editor:write',
            constant: 'EXTENSION_PERMISSIONS.EDITOR_READ / EDITOR_WRITE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.editor.getText', 'ctx.editor.getSelection', 'ctx.editor.on', 'ctx.editor.replaceSelection']
    },
    {
        id: 'ctx.editor.getText',
        category: 'extension-api',
        groupId: 'group-ctx-editor',
        stability: 'stable',
        title: 'ctx.editor.getText()',
        codeTitle: 'ctx.editor.getText()',
        sidebarLabel: 'getText()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '編輯器中的完整 simai 譜面文字。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['editor:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳目前難度的譜面文字；編輯器未初始化時回傳空字串。'
        ],
        syntax: `ctx.editor.getText()`,
        returns: {
            type: 'string',
            description: '代表編輯器目前全文內容的字串；尚未就緒時為 `""`。'
        },
        examples: [
            {
                label: '寫法',
                code: `const text = ctx.editor.getText();
const lines = text.split(/\\r?\\n/).length;
const beats = (text.match(/,/g) || []).length;
console.log({ lines, beats });`
            }
        ],
        summary: {
            namespace: 'ctx.editor',
            permission: 'editor:read',
            constant: 'EXTENSION_PERMISSIONS.EDITOR_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.editor.getSelection', 'ctx.editor.replaceSelection', 'ctx.chart.getSnapshot']
    },
    {
        id: 'ctx.editor.getSelection',
        category: 'extension-api',
        groupId: 'group-ctx-editor',
        stability: 'stable',
        title: 'ctx.editor.getSelection()',
        codeTitle: 'ctx.editor.getSelection()',
        sidebarLabel: 'getSelection()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '選取範圍的起點、終點與文字。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['editor:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳反白區間或游標位置。未反白時 `start` 與 `end` 相等，`text` 為空字串。'
        ],
        syntax: `ctx.editor.getSelection()`,
        returns: {
            type: 'Object',
            description: '包含選取區邊界與內容的物件。',
            fields: [
                { name: 'start', type: 'number', description: '選取起點字元索引' },
                { name: 'end', type: 'number', description: '選取終點字元索引' },
                { name: 'text', type: 'string', description: '選取區間內的文字內容' }
            ]
        },
        examples: [
            {
                label: '寫法',
                code: `const selection = ctx.editor.getSelection();
if (selection.end > selection.start) {
    console.log('已選取片段:', selection.text);
}`
            }
        ],
        summary: {
            namespace: 'ctx.editor',
            permission: 'editor:read',
            constant: 'EXTENSION_PERMISSIONS.EDITOR_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.editor.getText', 'ctx.editor.replaceSelection']
    },
    {
        id: 'ctx.editor.on',
        category: 'extension-api',
        groupId: 'group-ctx-editor',
        stability: 'stable',
        title: 'ctx.editor.on()',
        codeTitle: 'ctx.editor.on()',
        sidebarLabel: 'on()',
        sidebarMono: true,
        badge: '事件',
        subtitle: '監聽輸入、按鍵、失焦與選取範圍變更；停用時自動取消。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['editor:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '事件觸發時傳入最新文字與游標快照；`keydown` 另提供按鍵屬性與攔截預設行為的方法。'
        ],
        syntax: `const unsubscribe = ctx.editor.on(eventName, handler)`,
        parameters: [
            {
                name: 'eventName',
                type: 'string',
                required: true,
                description: '事件名稱，支援 `input`、`keydown`、`blur` 與 `selectionchange`。'
            },
            {
                name: 'handler',
                type: 'Function',
                required: true,
                description: '事件回呼函式，接收事件快照 `{ text, selectionStart, selectionEnd }`。當 `eventName` 為 `keydown` 時，額外包含 `key`、`code`、`ctrlKey`、`metaKey`、`altKey`、`shiftKey`、`isComposing`、`preventDefault()` 與 `stopPropagation()`。'
            }
        ],
        returns: {
            type: 'Function',
            description: '取消訂閱函式。呼叫此函式可立即移除該監聽器。'
        },
        notes: [
            '停用或解除安裝時，透過此方法綁定的監聽器自動清理。',
            '回呼內的例外會被隔離記錄，不中斷編輯器。'
        ],
        examples: [
            {
                label: '寫法',
                code: `const offSelection = ctx.editor.on('selectionchange', ({ selectionStart, selectionEnd }) => {
    console.log('游標範圍:', selectionStart, selectionEnd);
});

const offKey = ctx.editor.on('keydown', (e) => {
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        ctx.ui.toast({ content: '觸發自訂編輯快捷鍵' });
    }
});`
            }
        ],
        summary: {
            namespace: 'ctx.editor',
            permission: 'editor:read',
            constant: 'EXTENSION_PERMISSIONS.EDITOR_READ',
            async: '事件回呼',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.editor.getSelection', 'ctx.events.on']
    },
    {
        id: 'ctx.editor.replaceSelection',
        category: 'extension-api',
        groupId: 'group-ctx-editor',
        stability: 'stable',
        title: 'ctx.editor.replaceSelection()',
        codeTitle: 'ctx.editor.replaceSelection()',
        sidebarLabel: 'replaceSelection()',
        sidebarMono: true,
        badge: '寫入',
        subtitle: '以新文字取代選取內容或指定索引範圍。',
        status: {
            variant: 'perm',
            label: '需要寫入權限',
            permissions: ['editor:write'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '寫入後游標位置與編輯器狀態一併更新。',
            '省略 `start`、`end` 時取代目前選取區，或在游標處插入。'
        ],
        syntax: `ctx.editor.replaceSelection(replacement, start, end)`,
        parameters: [
            {
                name: 'replacement',
                type: 'string',
                required: true,
                description: '準備置換或插入的目標文字內容。'
            },
            {
                name: 'start',
                type: 'number',
                required: false,
                defaultValue: '目前選取起點',
                description: '置換範圍起始字元索引。'
            },
            {
                name: 'end',
                type: 'number',
                required: false,
                defaultValue: '目前選取終點',
                description: '置換範圍結束字元索引。'
            }
        ],
        returns: {
            type: 'boolean',
            description: '表示置換操作是否成功執行。'
        },
        examples: [
            {
                label: '寫法',
                code: `const sel = ctx.editor.getSelection();
if (sel.text && !sel.text.includes('b')) {
    ctx.editor.replaceSelection(sel.text + 'b', sel.start, sel.end);
}`
            }
        ],
        summary: {
            namespace: 'ctx.editor',
            permission: 'editor:write',
            constant: 'EXTENSION_PERMISSIONS.EDITOR_WRITE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.editor.getSelection', 'ctx.editor.getText']
    },

    /* ======================================================================
       四、ctx.playback ctx.playback
       ====================================================================== */
    {
        id: 'ctx.playback',
        category: 'extension-api',
        groupId: 'group-ctx-playback',
        stability: 'stable',
        title: 'ctx.playback',
        codeTitle: 'ctx.playback',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '播放狀態、音軌長度與播放位置調整。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['playback:read', 'playback:seek'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '宣告 `playback:read` 或 `playback:seek` 時提供；皆未宣告時為 `undefined`。',
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`getState()`', '`playback:read`', '讀取目前是否播放與即時時間軸秒數'],
                    ['`getDuration()`', '`playback:read`', '取得目前譜面或音軌總長度秒數'],
                    ['`seek(targetTime)`', '`playback:seek`', '跳轉時間軸至指定絕對秒數'],
                    ['`nudge(deltaSeconds)`', '`playback:seek`', '以目前進度為基準進行相對秒數微調']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.playback',
            permission: 'playback:read 或 playback:seek',
            constant: 'EXTENSION_PERMISSIONS.PLAYBACK_READ / PLAYBACK_SEEK',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.playback.getState', 'ctx.playback.getDuration', 'ctx.playback.seek', 'ctx.playback.nudge']
    },
    {
        id: 'ctx.playback.getState',
        category: 'extension-api',
        groupId: 'group-ctx-playback',
        stability: 'stable',
        title: 'ctx.playback.getState()',
        codeTitle: 'ctx.playback.getState()',
        sidebarLabel: 'getState()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '播放狀態、實際播放時間與全域基準時間。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['playback:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳播放器即時狀態快照。'
        ],
        syntax: `ctx.playback.getState()`,
        returns: {
            type: 'Object',
            description: '播放狀態快照物件。',
            fields: [
                { name: 'isPlaying', type: 'boolean', description: '目前是否正處於播放中狀態' },
                { name: 'isPending', type: 'boolean', description: '目前是否正處於等待起播條件完成狀態' },
                { name: 'realTime', type: 'number', description: '目前播放時間秒數' },
                { name: 'globalTime', type: 'number', description: '含譜面位移換算後的全域時間秒數' }
            ]
        },
        examples: [
            {
                label: '寫法',
                code: `const { isPlaying, isPending, realTime, globalTime } = ctx.playback.getState();
console.log({ isPlaying, isPending, realTime, globalTime });`
            }
        ],
        summary: {
            namespace: 'ctx.playback',
            permission: 'playback:read',
            constant: 'EXTENSION_PERMISSIONS.PLAYBACK_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.playback.getDuration', 'ctx.playback.seek', 'events-list']
    },
    {
        id: 'ctx.playback.getDuration',
        category: 'extension-api',
        groupId: 'group-ctx-playback',
        stability: 'stable',
        title: 'ctx.playback.getDuration()',
        codeTitle: 'ctx.playback.getDuration()',
        sidebarLabel: 'getDuration()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '目前譜面或音軌總長度，秒。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['playback:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳已載入音訊或譜面時間軸的總長度（秒）。'
        ],
        syntax: `ctx.playback.getDuration()`,
        returns: {
            type: 'number',
            description: '總長度秒數；若尚未載入音軌則為 `0`。'
        },
        examples: [
            {
                label: '寫法',
                code: `const duration = ctx.playback.getDuration();
const { realTime } = ctx.playback.getState();
const progress = duration > 0 ? Math.min(100, (realTime / duration) * 100) : 0;`
            }
        ],
        summary: {
            namespace: 'ctx.playback',
            permission: 'playback:read',
            constant: 'EXTENSION_PERMISSIONS.PLAYBACK_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.playback.getState', 'ctx.playback.seek']
    },
    {
        id: 'ctx.playback.seek',
        category: 'extension-api',
        groupId: 'group-ctx-playback',
        stability: 'stable',
        title: 'ctx.playback.seek()',
        codeTitle: 'ctx.playback.seek()',
        sidebarLabel: 'seek()',
        sidebarMono: true,
        badge: '控制',
        subtitle: '播放位置移至指定秒數，畫面同步更新。',
        status: {
            variant: 'perm',
            label: '需要控制權限',
            permissions: ['playback:seek'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '目標時間自動限制在 0 與音軌總長度之間。'
        ],
        syntax: `ctx.playback.seek(targetTime)`,
        parameters: [
            {
                name: 'targetTime',
                type: 'number | string',
                required: true,
                description: '欲跳轉的絕對秒數，支援數值或可轉為有效數字的字串。'
            }
        ],
        returns: {
            type: 'boolean',
            description: '跳轉成功時回傳 `true`；若輸入非有效數值則回傳 `false`。'
        },
        examples: [
            {
                label: '寫法',
                code: `ctx.playback.seek(30);`
            }
        ],
        summary: {
            namespace: 'ctx.playback',
            permission: 'playback:seek',
            constant: 'EXTENSION_PERMISSIONS.PLAYBACK_SEEK',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.playback.nudge', 'ctx.playback.getState']
    },
    {
        id: 'ctx.playback.nudge',
        category: 'extension-api',
        groupId: 'group-ctx-playback',
        stability: 'stable',
        title: 'ctx.playback.nudge()',
        codeTitle: 'ctx.playback.nudge()',
        sidebarLabel: 'nudge()',
        sidebarMono: true,
        badge: '控制',
        subtitle: '自目前位置向前或向後移動指定秒數。',
        status: {
            variant: 'perm',
            label: '需要控制權限',
            permissions: ['playback:seek'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '正值向結尾、負值向開頭；結果限制在 0 與音軌總長度之間。'
        ],
        syntax: `ctx.playback.nudge(deltaSeconds)`,
        parameters: [
            {
                name: 'deltaSeconds',
                type: 'number | string',
                required: true,
                description: '相對增減的秒數，例如 `0.05` 或 `-0.5`。'
            }
        ],
        returns: {
            type: 'boolean',
            description: '微調成功回傳 `true`，輸入非有效數值時回傳 `false`。'
        },
        examples: [
            {
                label: '寫法',
                code: `ctx.playback.nudge(-0.25);`
            }
        ],
        summary: {
            namespace: 'ctx.playback',
            permission: 'playback:seek',
            constant: 'EXTENSION_PERMISSIONS.PLAYBACK_SEEK',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.playback.seek', 'ctx.playback.getState']
    },

    /* ======================================================================
       五、ctx.chart ctx.chart
       ====================================================================== */
    {
        id: 'ctx.chart',
        category: 'extension-api',
        groupId: 'group-ctx-chart',
        stability: 'stable',
        title: 'ctx.chart',
        codeTitle: 'ctx.chart',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '已解析譜面的唯讀快照與專案封面網址。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['chart:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '宣告 `chart:read` 時提供；未宣告時為 `undefined`。',
            '`ctx.chart.getSnapshot()` 回傳的資料經深層凍結，不可改寫。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`getSnapshot()`', '`chart:read`', '讀取目前難度譜面解析結果的唯讀凍結快照'],
                    ['`getCoverImageUrl()`', '`chart:read`', '唯讀取得目前專案封面圖片網址']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.chart',
            permission: 'chart:read',
            constant: 'EXTENSION_PERMISSIONS.CHART_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.chart.getSnapshot', 'ctx.chart.getCoverImageUrl']
    },
    {
        id: 'ctx.chart.getSnapshot',
        category: 'extension-api',
        groupId: 'group-ctx-chart',
        stability: 'stable',
        title: 'ctx.chart.getSnapshot()',
        codeTitle: 'ctx.chart.getSnapshot()',
        sidebarLabel: 'getSnapshot()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '目前難度的音符、標籤、譜面資料與總長度。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['chart:read'],
            envs: ['深度凍結快取'],
            apiVersion: 'API v1'
        },
        overview: [
            '快照與內部 `maidata`、`notes`、`tags` 陣列及元素皆以 `Object.freeze` 凍結。資料未變更時回傳同一份快取，可在每幀呼叫。',
        ],
        syntax: `ctx.chart.getSnapshot()`,
        returns: {
            type: 'Object',
            description: '唯讀凍結的譜面資料快照。',
            fields: [
                { name: 'difficulty', type: 'number', description: '目前選取的難度代號或索引' },
                { name: 'maidata', type: 'Object', description: '譜面整體中繼資料，包含標題、作者與各難度文字' },
                { name: 'duration', type: 'number', description: '時間軸總長度秒數' },
                { name: 'notes', type: 'Array<Object>', description: '目前難度已解析的音符物件清單' },
                { name: 'tags', type: 'Array<Object>', description: '譜面已解析的標籤清單' }
            ]
        },
        examples: [
            {
                label: '寫法',
                code: `const snapshot = ctx.chart.getSnapshot();
console.log('難度索引:', snapshot.difficulty, '音符數:', snapshot.notes.length);`
            }
        ],
        summary: {
            namespace: 'ctx.chart',
            permission: 'chart:read',
            constant: 'EXTENSION_PERMISSIONS.CHART_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.chart.getCoverImageUrl', 'ctx.editor.getText', 'events-list']
    },
    {
        id: 'ctx.chart.getCoverImageUrl',
        category: 'extension-api',
        groupId: 'group-ctx-chart',
        stability: 'stable',
        title: 'ctx.chart.getCoverImageUrl()',
        codeTitle: 'ctx.chart.getCoverImageUrl()',
        sidebarLabel: 'getCoverImageUrl()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '目前專案的背景或封面圖片網址。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['chart:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '未設定封面圖片時回傳 `null`。'
        ],
        syntax: `ctx.chart.getCoverImageUrl()`,
        returns: {
            type: 'string | null',
            description: '封面圖片的網址或物件網址字串；若無封面圖則回傳 `null`。'
        },
        examples: [
            {
                label: '寫法',
                code: `const coverUrl = ctx.chart.getCoverImageUrl();
if (coverUrl) {
    const img = new Image();
    img.src = coverUrl;
}`
            }
        ],
        summary: {
            namespace: 'ctx.chart',
            permission: 'chart:read',
            constant: 'EXTENSION_PERMISSIONS.CHART_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.chart.getSnapshot', 'ctx.render.registerOverlay']
    },

    /* ======================================================================
       五之二、ctx.project ctx.project
       ====================================================================== */
    {
        id: 'ctx.project',
        category: 'extension-api',
        groupId: 'group-ctx-project',
        stability: 'stable',
        title: 'ctx.project',
        codeTitle: 'ctx.project',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '讀取目前專案的快照與媒體檔案。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['project:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `project:read` 權限，未宣告時為 `undefined`。',
            '只讀目前開啟的專案。譜面解析結果見 `ctx.chart`，皮膚與音效覆寫見 `ctx.assets`；跨專案讀取未開放，未來另設 `ctx.library`。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`getSnapshot()`', '`project:read`', '讀取目前開啟專案的唯讀快照與完整譜面文字'],
                    ['`getAsset(type)`', '`project:read`', '依類型按需讀取目前專案的音訊、圖片或影片資源']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.project',
            permission: 'project:read',
            constant: 'EXTENSION_PERMISSIONS.PROJECT_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.project.getSnapshot', 'ctx.project.getAsset', 'ctx.chart.getSnapshot']
    },
    {
        id: 'ctx.project.getSnapshot',
        category: 'extension-api',
        groupId: 'group-ctx-project',
        stability: 'stable',
        title: 'ctx.project.getSnapshot()',
        codeTitle: 'ctx.project.getSnapshot()',
        sidebarLabel: 'getSnapshot()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '回傳目前專案的資訊、完整譜面文字與媒體狀態。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['project:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳淺層凍結的快照：專案 ID、編輯器目前文字，以及序列化後的完整 `maidata` 字串。',
            '每次呼叫都重新序列化整份譜面、沒有快取，不要在每幀迴圈裡呼叫；高頻譜面分析改用 `ctx.chart.getSnapshot()`。'
        ],
        syntax: `ctx.project.getSnapshot()`,
        returns: {
            type: 'Object',
            description: '唯讀凍結的目前專案快照。',
            fields: [
                { name: 'projectId', type: 'string | null', description: '目前專案識別碼；若尚未儲存則為 `null`' },
                { name: 'title', type: 'string', description: '曲目標題字串' },
                { name: 'artist', type: 'string', description: '曲師或作者字串' },
                { name: 'musicDelay', type: 'number', description: '譜面音樂偏移秒數' },
                { name: 'selectedDifficulty', type: 'number', description: '目前選取的難度代號數字' },
                { name: 'fumen', type: 'string', description: '目前編輯器輸入框內的譜面文字' },
                { name: 'fullMaidata', type: 'string', description: '包含目前編輯內容在內的完整序列化 `maidata` 文字' },
                { name: 'hasAudio', type: 'boolean', description: '目前專案是否已載入背景音訊' },
                { name: 'hasImage', type: 'boolean', description: '目前專案是否已載入背景圖片' },
                { name: 'hasVideo', type: 'boolean', description: '目前專案是否已載入背景影片' }
            ]
        },
        examples: [
            {
                label: '讀取專案 ID 與完整譜面',
                code: `const project = ctx.project.getSnapshot();
if (project.hasAudio) {
    console.log(project.projectId, project.title, project.fullMaidata.length);
}`
            }
        ],
        summary: {
            namespace: 'ctx.project',
            permission: 'project:read',
            constant: 'EXTENSION_PERMISSIONS.PROJECT_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.project.getAsset', 'ctx.chart.getSnapshot']
    },
    {
        id: 'ctx.project.getAsset',
        category: 'extension-api',
        groupId: 'group-ctx-project',
        stability: 'stable',
        title: 'ctx.project.getAsset()',
        codeTitle: 'ctx.project.getAsset()',
        sidebarLabel: 'getAsset()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '依類型取得目前專案的音訊、圖片或影片原始資料。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['project:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '呼叫時才讀取，不會預先複製大型影片資料。',
            '類型不在允許清單內，或專案未載入該媒體時，回傳 `null`。'
        ],
        syntax: `ctx.project.getAsset(type)`,
        parameters: [
            {
                name: 'type',
                type: "'audio' | 'image' | 'video'",
                required: true,
                description: "欲讀取的專案資源類型，僅接受 `'audio'`、`'image'` 或 `'video'`。"
            }
        ],
        returns: {
            type: 'Blob | File | string | null',
            description: '對應媒體的 `Blob`、`File` 或網址字串；無該資源或類型無效時回傳 `null`。'
        },
        examples: [
            {
                label: '讀取背景音訊',
                code: `const audio = ctx.project.getAsset('audio');
if (audio instanceof Blob) {
    const buffer = await audio.arrayBuffer();
    console.log('Audio bytes:', buffer.byteLength);
}`
            }
        ],
        summary: {
            namespace: 'ctx.project',
            permission: 'project:read',
            constant: 'EXTENSION_PERMISSIONS.PROJECT_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.project.getSnapshot', 'ctx.chart.getCoverImageUrl', 'ctx.assets']
    },

    /* ======================================================================
       六、ctx.view ctx.view
       ====================================================================== */
    {
        id: 'ctx.view',
        category: 'extension-api',
        groupId: 'group-ctx-view',
        stability: 'stable',
        title: 'ctx.view',
        codeTitle: 'ctx.view',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '查詢編輯器版面、全螢幕與輔助文字狀態。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['view:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `view:read` 權限，未宣告時為 `undefined`。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`getMode()`', '`view:read`', '讀取目前編輯器檢視模式快照']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.view',
            permission: 'view:read',
            constant: 'EXTENSION_PERMISSIONS.VIEW_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.view.getMode', 'events-list']
    },
    {
        id: 'ctx.view.getMode',
        category: 'extension-api',
        groupId: 'group-ctx-view',
        stability: 'stable',
        title: 'ctx.view.getMode()',
        codeTitle: 'ctx.view.getMode()',
        sidebarLabel: 'getMode()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '回傳編輯器隱藏、全螢幕、直式版面與輔助文字的狀態。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['view:read'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '供浮動元件或疊加圖層依目前版面調整配置。'
        ],
        syntax: `ctx.view.getMode()`,
        returns: {
            type: 'Object',
            description: '代表目前檢視模式的唯讀快照物件。',
            fields: [
                { name: 'isEditorHidden', type: 'boolean', description: '編輯器文字面板是否處於隱藏狀態' },
                { name: 'isFullscreen', type: 'boolean', description: '是否處於全螢幕模式' },
                { name: 'isVerticalMode', type: 'boolean', description: '是否處於直式上下分割版面模式' },
                { name: 'showAuxiliaryText', type: 'boolean', description: '是否顯示判定圓周邊的輔助資訊文字' }
            ]
        },
        examples: [
            {
                label: '依直橫版面調整',
                code: `const mode = ctx.view.getMode();
if (mode.isVerticalMode && mode.isEditorHidden) {
    console.log('目前為純畫布直式檢視');
}`
            }
        ],
        summary: {
            namespace: 'ctx.view',
            permission: 'view:read',
            constant: 'EXTENSION_PERMISSIONS.VIEW_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.view', 'events-list']
    },

    /* ======================================================================
       七、ctx.render ctx.render
       ====================================================================== */
    {
        id: 'ctx.render',
        category: 'extension-api',
        groupId: 'group-ctx-render',
       stability: 'stable',
        title: 'ctx.render',
        codeTitle: 'ctx.render',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '在畫布指定階段加入自訂 Canvas 2D 繪圖，可納入影片匯出。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['render:overlay'],
            envs: ['Trusted 模式', '逐幀離線錄影支援'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `render:overlay` 權限，未宣告時為 `undefined`。',
            '主程式會還原畫布狀態、捕捉繪圖錯誤，並監測各圖層執行時間。',
            '影片匯出為固定幀率逐幀渲染。`registerOverlay` 註冊 `target: "main"` 且 `includeInVideo: true` 的圖層會畫進每一幀。'
        ],
        callouts: [
            {
                variant: 'warning',
                title: '離線錄影計時與 Safari 及 iOS 平台限制',
                items: [
                    '離線錄影迴圈不依賴 `requestAnimationFrame`，且因影格編碼耗時與主執行緒讓出排程，真實時鐘時間與影片時間軸完全無關。所有繪圖與動態效果必須依據傳入的 `renderContext.globalTime` 或 `prepareVideoFrame` 之 `globalTime` 計算，不得使用 `Date.now()`、`performance.now()` 或自行啟動 `requestAnimationFrame` 計時。',
                    '僅 `target: "main"` 圖層支援納入影片匯出，`visual` 與 `preview` 畫布不會在錄影流程中執行。',
                    'Safari 與 iOS 平台限制：H.264 與 WebCodecs 編碼強制輸出寬高為正偶數；部分 Safari 與 iOS WebKit 版本對 `CanvasRenderingContext2D.filter` 支援有限或無效，繪圖時應避免僅依賴 `ctx.filter`；行動版瀏覽器分頁記憶體上限較低，離線解碼與大型離屏畫布必須及時釋放以免分頁崩潰。'
                ]
            }
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`registerOverlay(options)`', '`render:overlay`', 'ctx.render.registerOverlay()並回傳取消註冊函式'],
                    ['`requestRedraw()`', '`render:overlay`', '發布重繪事件請求互動畫布立即重繪，不影響離線錄影迴圈'],
                    ['`createVideoFrameDecoder(source, options)`', '`render:overlay`', '建立受控的逐幀影片解碼器供離線匯出循序取幀']
                ]
            }
        ],
        notes: [
            '離線渲染時 `renderContext.isRenderingVideo` 為 `true`、`dt` 固定為 `1 / fps`，12 毫秒效能熔斷停用。',
            '每幀繪製前要非同步載入影片影格，用 `prepareVideoFrame` 搭配 `createVideoFrameDecoder()`。'
        ],
        summary: {
            namespace: 'ctx.render',
            permission: 'render:overlay',
            constant: 'EXTENSION_PERMISSIONS.RENDER_OVERLAY',
            async: '同步繪製與選填非同步準備鉤子',
            runtime: 'Trusted 模式，支援逐幀離線錄影',
            since: 'API v1'
        },
        seeAlso: ['ctx.render.registerOverlay', 'ctx.render.requestRedraw', 'ctx.render.createVideoFrameDecoder', 'arch-renderer-audio']
    },
    {
        id: 'ctx.render.registerOverlay',
        category: 'extension-api',
        groupId: 'group-ctx-render',
        stability: 'stable',
        title: 'ctx.render.registerOverlay()',
        codeTitle: 'ctx.render.registerOverlay()',
        sidebarLabel: 'registerOverlay()',
        sidebarMono: true,
        badge: '渲染',
        subtitle: '在主畫布、視覺化編輯器或預覽軌道註冊繪圖回呼，可指定是否納入影片匯出。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['render:overlay'],
            envs: ['狀態自動隔離', '12ms 熔斷保護', '影片匯出支援'],
            apiVersion: 'API v1'
        },
        overview: [
            '在 `SimaiRenderer`、`SimaiVisualEditor`、`SimaiPreviewRenderer` 的指定階段插入繪圖。註冊或註銷時自動發布 `canvas:redraw`。',
            '每次 `draw` 前後自動 `ctx.save()`／`finally` 中 `ctx.restore()`，並以 `try...catch` 包裹，例外不會中斷主迴圈。'
        ],
        syntax: `const unregister = ctx.render.registerOverlay(options)`,
        parameters: [
            {
                name: 'options',
                type: 'Object',
                required: true,
                description: '疊加圖層設定物件。',
                children: [
                    {
                        name: 'draw',
                        type: 'Function',
                        required: true,
                        description: '每幀呼叫的同步繪圖回呼函式，接收 `renderContext` 物件。'
                    },
                    {
                        name: 'target',
                        type: 'string',
                        required: false,
                        defaultValue: "'main'",
                        description: '目標畫布，可選 `main`、`visual` 或 `preview`。'
                    },
                    {
                        name: 'phase',
                        type: 'string',
                        required: false,
                        defaultValue: "'afterNotes'",
                        description: '繪製階段。若傳入目標畫布不支援的階段，系統將拋出 `TypeError`。'
                    },
                    {
                        name: 'order',
                        type: 'number',
                        required: false,
                        defaultValue: '0',
                        description: '同一階段內的排序權重，數值較小者先繪製。'
                    },
                    {
                        name: 'includeInVideo',
                        type: 'boolean',
                        required: false,
                        defaultValue: 'false',
                        description: '是否於離線譜面影片匯出期間一併繪製該圖層。'
                    },
                    {
                        name: 'prepareVideoFrame',
                        type: 'Function',
                        required: false,
                        description: '離線影片匯出前置非同步準備回呼，僅於 `target` 為 `main` 且 `includeInVideo` 為 `true` 時執行。接收 `{ globalTime, frameIndex, frameCount, dt, width, height, signal }`，可回傳 Promise。'
                    },
                    {
                        name: 'prepareTimeoutMs',
                        type: 'number',
                        required: false,
                        defaultValue: '3000',
                        description: '單幀 `prepareVideoFrame` 逾時保護毫秒數，允許範圍為 `100` 至 `30000`。'
                    }
                ]
            }
        ],
        returns: {
            type: 'Function',
            description: '取消註冊函式。呼叫後會立即移除該疊加圖層並觸發畫布重繪。'
        },
        tables: [
            {
                title: 'main 繪製階段（底層至頂層）',
                columns: ['階段', '繪製時機'],
                rows: [
                    ['`afterClear`', '清除畫布後、煙火與外框輪廓前'],
                    ['`beforeNotes`', '外框輪廓後、感應區前'],
                    ['`afterSensors`', '感應區後、中央顯示前'],
                    ['`afterMiddleDisplay`', '中央顯示後、音符前'],
                    ['`afterNoteObjects`', '音符本體後、打擊與判定特效前'],
                    ['`afterEffects`', '打擊與判定特效後、圓外黑色遮罩前'],
                    ['`afterBorder`', '黑色遮罩後、周邊輔助文字與介面之前'],
                    ['`afterNotes`', '所有原生圖層與介面之後的最頂層']
                ]
            },
            {
                title: 'visual 繪製階段（底層至頂層）',
                columns: ['階段', '繪製時機'],
                rows: [
                    ['`beforeNotes`', '背景、波形、標籤與時間基準線後、音符前'],
                    ['`afterNoteObjects`', '音符本體後、選取框與預覽標記前'],
                    ['`afterNotes`', '所有編輯互動覆蓋層之後的最頂層']
                ]
            },
            {
                title: 'preview 繪製階段（底層至頂層）',
                columns: ['階段', '繪製時機'],
                rows: [
                    ['`beforeNotes`', '波形、切分線與節拍線後、音符前'],
                    ['`afterNoteObjects`', '音符本體後、游標指針與選取範圍前'],
                    ['`afterNotes`', '所有原生圖層與選取範圍之後的最頂層']
                ]
            },
            {
                title: 'draw(renderContext) 欄位',
                columns: ['欄位', '型別', '說明'],
                rows: [
                    ['`ctx`', '`CanvasRenderingContext2D`', 'Canvas 2D 渲染上下文'],
                    ['`width`', '`number`', '目標畫布像素寬度'],
                    ['`height`', '`number`', '目標畫布像素高度'],
                    ['`scale`', '`number`', '目前縮放倍率'],
                    ['`scaleBase`', '`number`', '畫布基準縮放長度'],
                    ['`unitPx`', '`number`', '單位像素比例，於視覺化編輯器與底部預覽軌道為每秒像素倍率'],
                    ['`stageRect`', '`Object`', '主畫布置中的十六比九舞台安全區域 `{ x, y, width, height }`，唯讀'],
                    ['`globalTime`', '`number`', '目前全域時間秒數，於底部預覽軌道對應畫布水平中心'],
                    ['`isPlaying`', '`boolean`', '目前是否處於播放狀態'],
                    ['`isRenderingVideo`', '`boolean`', '是否處於影片匯出渲染期間，由主畫布提供'],
                    ['`target`', '`string`', '目前繪圖目標畫布，為 `main`、`visual` 或 `preview`'],
                    ['`phase`', '`string`', '目前繪圖階段']
                ]
            }
        ],
        callouts: [
            {
                variant: 'warning',
                title: '離線逐幀錄影、計時規則與 Safari 及 iOS 限制',
                items: [
                    '錄影機制為固定幀率逐幀離線渲染而非即時擷取，不經由 `requestAnimationFrame` 驅動，也不依據 `Date.now()` 或 `performance.now()` 推進時間；擴充程式畫面若需隨時間變化，必須完全根據 `rc.globalTime` 計算，否則匯出影片中的動畫將停滯或倍速錯亂。',
                    '非影片匯出渲染期間，若單一疊加圖層連續 30 幀的單幀繪製耗時超過 12 毫秒，系統會自動移除該圖層並以提示訊息通知使用者。請將模糊、影像解碼等重度運算預先在離屏畫布完成。',
                    '影片匯出時的逐幀離線渲染不計入 12 毫秒熔斷限制；若提供的 `prepareVideoFrame` 連續逾時達 10 幀，該次匯出會略過該圖層的前置等待。',
                    'Safari 與 iOS 限制：錄影離屏畫布關閉透明通道且強制輸出尺寸為正偶數；部分 Safari 與 iOS WebKit 版本對 `rc.ctx.filter` 支援度不足，建議改用雙向混合、半透明遮罩或預先離屏處理取代 CSS 濾鏡字串，並控制離屏畫布解析度以避免超出 iOS 分頁記憶體上限。'
                ]
            }
        ],
        notes: [
            '只有 `target: "main"` 且 `includeInVideo: true` 的圖層會在匯出時繪製並執行 `prepareVideoFrame`。',
            '`prepareVideoFrame` 只收到 `{ globalTime, frameIndex, frameCount, dt, width, height, signal }`；非同步工作前後檢查 `signal?.aborted`，取消錄影時立即中止。',
            '擴充程式停用或卸載時自動註銷圖層，並觸發 `canvas:redraw`。'
        ],
        examples: [
            {
                label: '在外框後繪製發光環',
                code: `const unregister = ctx.render.registerOverlay({
    target: 'main',
    phase: 'afterBorder',
    order: 10,
    includeInVideo: true,
    draw(rc) {
        const g = rc.ctx;
        const cx = rc.width / 2;
        const cy = rc.height / 2;
        const radius = rc.scaleBase * 0.45;

        g.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        g.lineWidth = Math.max(2, rc.unitPx * 3);
        g.beginPath();
        g.arc(cx, cy, radius, 0, Math.PI * 2);
        g.stroke();
    }
});`
            }
        ],
        summary: {
            namespace: 'ctx.render',
            permission: 'render:overlay',
            constant: 'EXTENSION_PERMISSIONS.RENDER_OVERLAY',
            async: '同步繪製與選填非同步準備鉤子',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.render.requestRedraw', 'ctx.playback.getState', 'arch-renderer-audio']
    },
    {
        id: 'ctx.render.requestRedraw',
        category: 'extension-api',
        groupId: 'group-ctx-render',
       stability: 'stable',
        title: 'ctx.render.requestRedraw()',
        codeTitle: 'ctx.render.requestRedraw()',
        sidebarLabel: 'requestRedraw()',
        sidebarMono: true,
        badge: '渲染',
        subtitle: '要求畫布重繪，暫停播放時也能更新圖層。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['render:overlay'],
            envs: ['Trusted 模式', '僅作用於即時預覽'],
            apiVersion: 'API v1'
        },
        overview: [
            '暫停狀態下狀態或設定變更時呼叫，主畫布與預覽畫布各重繪一次。',
            '離線錄影逐幀繪製，不響應 `requestRedraw()` 的 `canvas:redraw` 事件。'
        ],
        syntax: `ctx.render.requestRedraw()`,
        returns: {
            type: 'undefined',
            description: '無回傳值。'
        },
        notes: [
            '實作是發布 `canvas:redraw` 事件，由編輯器既有排程重繪。',
            '離線錄影期間不要在 `draw()` 內呼叫。'
        ],
        examples: [
            {
                label: '設定變更後重繪',
                code: `ctx.render.requestRedraw();`
            }
        ],
        summary: {
            namespace: 'ctx.render',
            permission: 'render:overlay',
            constant: 'EXTENSION_PERMISSIONS.RENDER_OVERLAY',
            async: '同步排程',
            runtime: 'Trusted 模式，即時畫布重繪',
            since: 'API v1'
        },
        seeAlso: ['ctx.render.registerOverlay', 'events-list']
    },
    {
        id: 'ctx.render.createVideoFrameDecoder',
        category: 'extension-api',
        groupId: 'group-ctx-render',
        stability: 'stable',
        title: 'ctx.render.createVideoFrameDecoder()',
        codeTitle: 'ctx.render.createVideoFrameDecoder()',
        sidebarLabel: 'createVideoFrameDecoder()',
        sidebarMono: true,
        badge: '渲染',
        subtitle: '建立離線匯出用的影片解碼器，依時間取影格，含循環與資源釋放。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['render:overlay'],
            envs: ['Trusted 模式', '離線影片渲染支援'],
            apiVersion: 'API v1'
        },
        overview: [
            '把外部影片畫進匯出影片時使用。內部維護影格迭代器、循環與跳轉重建，避免用 `video.currentTime` 逐幀跳轉拖慢匯出。',
            '只畫圖形或靜態圖片時不需此方法，`registerOverlay` 設 `includeInVideo: true` 並在 `draw` 依 `globalTime` 繪圖即可。'
        ],
        syntax: `const decoder = await ctx.render.createVideoFrameDecoder(source, options)`,
        parameters: [
            {
                name: 'source',
                type: 'Blob | File | string',
                required: true,
                description: '欲解碼的影片來源，支援本機檔案物件或網址字串。'
            },
            {
                name: 'options',
                type: 'Object',
                required: false,
                description: '解碼器組態設定物件。',
                children: [
                    {
                        name: 'endBehavior',
                        type: 'string',
                        required: false,
                        defaultValue: "'stop'",
                        description: '超出影片長度時的預設行為，可選 `stop` 或 `loop`。'
                    },
                    {
                        name: 'width',
                        type: 'number',
                        required: false,
                        description: '解碼輸出畫布的目標寬度像素值。'
                    },
                    {
                        name: 'height',
                        type: 'number',
                        required: false,
                        description: '解碼輸出畫布的目標高度像素值。'
                    }
                ]
            }
        ],
        returns: {
            type: 'Promise<Object>',
            description: '解析為受控解碼器物件 `{ duration, getFrameAt, dispose }`，擴充停用時系統會自動呼叫 `dispose()` 釋放資源。'
        },
        tables: [
            {
                title: '回傳物件',
                columns: ['屬性／方法', '型別', '說明'],
                rows: [
                    ['`duration`', '`number`', '影片總長度秒數'],
                    ['`getFrameAt(time, callOptions)`', '`Function`', '非同步函式，依目標秒數 `time` 與選填 `{ endBehavior }` 回傳影格物件 `{ canvas, timestamp, duration, width, height }` 或 `null`'],
                    ['`dispose()`', '`Function`', '非同步函式，立即關閉迭代器並釋放底層解碼器資源']
                ]
            }
        ],
        callouts: [
            {
                variant: 'warning',
                title: '離線取幀計時與 Safari 及 iOS 限制',
                items: [
                    '請一律將 `prepareVideoFrame` 傳入的 `globalTime` 傳給 `decoder.getFrameAt(globalTime)`，切勿改用 `Date.now()` 或即時播放進度計算時間，才能確保每幀畫面精準對應匯出時間軸。',
                    '此方法底層依賴 Mediabunny 與瀏覽器 WebCodecs 視訊解碼器：不支援 WebCodecs 的舊版 Safari 或受限 iOS WebKit 環境無法使用；於支援的 iOS 裝置上，建議明確設定較小的 `width` 與 `height` 降低解碼紋理記憶體用量，並於不再需要或使用者更換影片時立即呼叫 `await decoder.dispose()`。'
                ]
            }
        ],
        notes: [
            '順向取幀推進 `CanvasSink` 迭代器；時間倒退或向前跳超過 2 秒時自動重建。',
            '停用或卸載時自動呼叫 `dispose()`。即時預覽用 `<video>` 時，iOS WebKit 需 `playsInline`、`webkit-playsinline` 與靜音才能內嵌播放。'
        ],
        examples: [
            {
                label: '搭配 prepareVideoFrame 逐幀繪製',
                code: `const decoder = await ctx.render.createVideoFrameDecoder(videoFile, {
    endBehavior: 'loop',
    width: 320
});
let latestFrame = null;

ctx.render.registerOverlay({
    target: 'main',
    phase: 'afterBorder',
    includeInVideo: true,
    async prepareVideoFrame({ globalTime, signal }) {
        if (signal?.aborted) return;
        const frame = await decoder.getFrameAt(globalTime);
        if (!signal?.aborted && frame) {
            latestFrame = frame;
        }
    },
    draw(rc) {
        if (!latestFrame) return;
        rc.ctx.drawImage(latestFrame.canvas, 0, 0, rc.width, rc.height);
    }
});`
            }
        ],
        summary: {
            namespace: 'ctx.render',
            permission: 'render:overlay',
            constant: 'EXTENSION_PERMISSIONS.RENDER_OVERLAY',
            async: '非同步建立與取幀',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.render.registerOverlay', 'guide-lifecycle']
    },

    /* ======================================================================
       八、ctx.commands ctx.commands
       ====================================================================== */
    {
        id: 'ctx.commands',
        category: 'extension-api',
        groupId: 'group-ctx-commands',
        stability: 'stable',
        title: 'ctx.commands',
        codeTitle: 'ctx.commands',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '在指令中心註冊擴充程式的指令。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['commands:register'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `commands:register` 權限，未宣告時為 `undefined`。',
            '指令可綁定頂欄選單項目，名稱強制加 `ext.${extensionId}.` 前綴。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`register(localCommandId, handler, meta)`', '`commands:register`', '註冊擴充專屬指令並回傳註銷函式']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.commands',
            permission: 'commands:register',
            constant: 'EXTENSION_PERMISSIONS.COMMANDS_REGISTER',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.commands.register', 'ctx.ui.registerMenuItem']
    },
    {
        id: 'ctx.commands.register',
        category: 'extension-api',
        groupId: 'group-ctx-commands',
        stability: 'stable',
        title: 'ctx.commands.register()',
        codeTitle: 'ctx.commands.register()',
        sidebarLabel: 'register()',
        sidebarMono: true,
        badge: '註冊',
        subtitle: '註冊指令與執行函式，名稱自動加命名空間前綴。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['commands:register'],
            envs: ['命名空間自動前綴', '自動生命週期回收'],
            apiVersion: 'API v1'
        },
        overview: [
            '本地名稱自動組成 `ext.${extensionId}.${localCommandId}`，不會覆寫主程式或其他擴充程式的指令。'
        ],
        syntax: `const unregister = ctx.commands.register(localCommandId, handler, meta = {})`,
        parameters: [
            {
                name: 'localCommandId',
                type: 'string',
                required: true,
                description: '本地指令識別碼，實際註冊名稱會自動加上 `ext.${extensionId}.` 前綴。'
            },
            {
                name: 'handler',
                type: 'Function',
                required: true,
                description: '指令觸發時執行的邏輯函式，可接收觸發端傳入的參數。'
            },
            {
                name: 'meta',
                type: 'Object',
                required: false,
                defaultValue: '{}',
                description: '指令中繼資訊物件，例如標題或圖示描述。'
            }
        ],
        returns: {
            type: 'Function',
            description: '清理函式。呼叫後可提前註銷該指令。'
        },
        notes: [
            '停用時自動註銷以此註冊的指令。'
        ],
        examples: [
            {
                label: '註冊指令並綁定選單',
                code: `const offCmd = ctx.commands.register('openPanel', ({ anchorEl }) => {
    ctx.ui.openPopover({ title: '設定', schema: [], anchorEl });
}, { title: '開啟擴充程式設定' });

ctx.ui.registerMenuItem({
    id: 'settings',
    label: '開啟設定',
    commandId: 'openPanel'
});`
            }
        ],
        summary: {
            namespace: 'ctx.commands',
            permission: 'commands:register',
            constant: 'EXTENSION_PERMISSIONS.COMMANDS_REGISTER',
            async: '同步註冊',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.ui.registerMenuItem', 'guide-security']
    },

    /* ======================================================================
       九、ctx.events ctx.events
       ====================================================================== */
    {
        id: 'ctx.events',
        category: 'extension-api',
        groupId: 'group-ctx-events',
        stability: 'stable',
        title: 'ctx.events',
        codeTitle: 'ctx.events',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '訂閱主程式開放的生命週期與狀態事件。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['events:subscribe'],
            envs: ['白名單限制', '自動取消訂閱'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `events:subscribe` 權限，未宣告時為 `undefined`。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`on(eventName, callback)`', '`events:subscribe`', '訂閱白名單系統事件並回傳取消訂閱函式']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.events',
            permission: 'events:subscribe',
            constant: 'EXTENSION_PERMISSIONS.EVENTS_SUBSCRIBE',
            async: '事件回呼',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.events.on', 'events-list']
    },
    {
        id: 'ctx.events.on',
        category: 'extension-api',
        groupId: 'group-ctx-events',
        stability: 'stable',
        title: 'ctx.events.on()',
        codeTitle: 'ctx.events.on()',
        sidebarLabel: 'on()',
        sidebarMono: true,
        badge: '事件',
        subtitle: '訂閱系統事件，如專案載入、譜面解碼、播放狀態、設定變更。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['events:subscribe'],
            envs: ['白名單保護'],
            apiVersion: 'API v1'
        },
        overview: [
            '只能ctx.events.on()。訂閱未開放事件時主控台警告，並回傳無作用的函式。'
        ],
        syntax: `const off = ctx.events.on(eventName, callback)`,
        parameters: [
            {
                name: 'eventName',
                type: 'string',
                required: true,
                description: '事件名稱，須屬於開放白名單之一，例如 `chart:decoded` 或 `playback:state-changed`。'
            },
            {
                name: 'callback',
                type: 'Function',
                required: true,
                description: '事件發布時執行的回呼函式，接收對應的事件事件資料參數。'
            }
        ],
        returns: {
            type: 'Function',
            description: '取消訂閱函式。擴充停用時系統亦會自動移除所有監聽器。'
        },
        examples: [
            {
                label: '監聽譜面重新解碼',
                code: `const off = ctx.events.on('chart:decoded', ({ difficulty, noteCount }) => {
    console.log('目前難度音符總數:', difficulty, noteCount);
});`
            }
        ],
        summary: {
            namespace: 'ctx.events',
            permission: 'events:subscribe',
            constant: 'EXTENSION_PERMISSIONS.EVENTS_SUBSCRIBE',
            async: '事件驅動',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['events-list', 'ctx.editor.on']
    },

    /* ======================================================================
       十、ctx.ui ctx.ui
       ====================================================================== */
    {
        id: 'ctx.ui',
        category: 'extension-api',
        groupId: 'group-ctx-ui',
        stability: 'stable',
        title: 'ctx.ui',
        codeTitle: 'ctx.ui',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '通知、頂欄選單項目、設定面板與浮動元件。',
        status: {
            variant: 'perm',
            label: '細粒度 UI 權限',
            permissions: ['ui:toast', 'ui:menu', 'ui:popover', 'ui:overlay'],
            envs: ['原站彈窗風格繼承'],
            apiVersion: 'API v1'
        },
        overview: [
            '宣告 `ui:toast`、`ui:menu`、`ui:popover`、`ui:overlay` 任一權限時提供 `ctx.ui`，只含已授權的方法。'
        ],
        tables: [
            {
                title: '方法與權限',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`toast(options)`', '`ui:toast`', 'ctx.ui.toast()'],
                    ['`registerMenuItem(item)`', '`ui:menu`', '於頂欄拼圖選單註冊二級選單項目'],
                    ['`openPopover(options)`', '`ui:popover`', '開啟宣告式設定彈窗'],
                    ['`closePopover()`', '`ui:popover`', '關閉目前開啟的擴充設定彈窗'],
                    ['`getSettings(schema)`', '`ui:popover`', '讀取並自動補全預設的隔離設定物件'],
                    ['`createFloatingWidget(options)`', '`ui:overlay`', '建立受控頁面浮動元件容器']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:toast / ui:menu / ui:popover / ui:overlay',
            constant: 'EXTENSION_PERMISSIONS.UI_*',
            async: '同步 DOM 操作',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.ui.toast', 'ctx.ui.registerMenuItem', 'ctx.ui.openPopover', 'ctx.ui.createFloatingWidget', 'settings-schema']
    },
    {
        id: 'ctx.ui.toast',
        category: 'extension-api',
        groupId: 'group-ctx-ui',
        stability: 'stable',
        title: 'ctx.ui.toast()',
        codeTitle: 'ctx.ui.toast()',
        sidebarLabel: 'toast()',
        sidebarMono: true,
        badge: '介面',
        subtitle: '以主程式通知系統顯示簡短訊息。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['ui:toast'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '顯示於畫面左上方，對話框開啟時調整位置。參數可為純文字或設定物件。',
            '提示元素標記 `dataset.extensionId`（及 `_extensionId`）識別來源；停用時自動關閉未消失的提示。'
        ],
        syntax: `const controller = ctx.ui.toast(options)`,
        parameters: [
            {
                name: 'options',
                type: 'Object | string',
                required: true,
                description: '提示設定物件或純文字訊息字串；直接傳入字串時將作為 `title` 使用。',
                children: [
                    { name: 'id', type: 'string', required: false, description: '提示識別碼，同一 ID 的提示會原地更新；系統會自動加上 `ext.<擴充識別碼>.` 前綴以防止碰撞' },
                    { name: 'title', type: 'string', required: false, description: '提示標題文字' },
                    { name: 'content', type: 'string', required: false, description: '提示內容文字' },
                    { name: 'type', type: 'string', required: false, defaultValue: "'info'", description: '提示類型，支援 `info`、`success`、`warning` 與 `error`' },
                    { name: 'timeout', type: 'number', required: false, description: '自動消失的持續毫秒數' }
                ]
            }
        ],
        returns: {
            type: 'ToastController | null',
            description: '回傳 Toast 控制器物件，含 `id`、`extensionId`、`element`、`close()` 與 `update()`；若擴充未啟用或不可用則回傳 `null`。'
        },
        examples: [
            {
                label: '顯示通知並更新／關閉',
                code: `const toast = ctx.ui.toast({
    id: 'render-status',
    title: '自訂渲染',
    content: '已套用自訂渲染設定',
    type: 'success',
    timeout: 3000
});

// 同一 ID 可直接透過控制器原地更新內容
toast?.update({ content: '已完成畫面重繪', type: 'info' });`
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:toast',
            constant: 'EXTENSION_PERMISSIONS.UI_TOAST',
            async: '同步呼叫',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.ui.registerMenuItem', 'ctx.ui.openPopover']
    },
    {
        id: 'ctx.ui.registerMenuItem',
        category: 'extension-api',
        groupId: 'group-ctx-ui',
        stability: 'stable',
        title: 'ctx.ui.registerMenuItem()',
        codeTitle: 'ctx.ui.registerMenuItem()',
        sidebarLabel: 'registerMenuItem()',
        sidebarMono: true,
        badge: '介面',
        subtitle: '在頂欄擴充程式子選單加入項目。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['ui:menu'],
            envs: ['自動語系整合', '自動資源回收'],
            apiVersion: 'API v1'
        },
        overview: [
            '頂欄拼圖選單會為每個有註冊項目的擴充程式建立群組；`labelKey` 可綁定多語系翻譯。'
        ],
        syntax: `const unregister = ctx.ui.registerMenuItem(item)`,
        parameters: [
            {
                name: 'item',
                type: 'Object',
                required: true,
                description: '選單定義物件。',
                children: [
                    { name: 'id', type: 'string', required: true, description: '選單項目唯一識別碼' },
                    { name: 'label', type: 'string', required: false, description: '靜態顯示文字' },
                    { name: 'labelKey', type: 'string', required: false, description: '多語系翻譯鍵；優先查詢所屬擴充命名空間 `ext.<擴充識別碼>.<鍵名>`，找不到時回退全域翻譯鍵' },
                    { name: 'commandId', type: 'string', required: false, description: '點擊時觸發的本地指令識別碼；系統會自動補上 `ext.<擴充識別碼>.` 前綴，亦相容已含自身前綴的完整名稱' },
                    { name: 'onClick', type: 'Function', required: false, description: '點擊回呼函式，接收 `{ anchorEl }`；與 `commandId` 擇一提供' }
                ]
            }
        ],
        returns: {
            type: 'Function',
            description: '取消註冊函式。擴充停用時系統亦會自動將項目自頂欄移除。'
        },
        examples: [
            {
                label: '註冊開啟設定面板的項目',
                code: `ctx.ui.registerMenuItem({
    id: 'config',
    label: '參數設定',
    onClick: ({ anchorEl }) => {
        ctx.ui.openPopover({
            title: '擴充程式設定',
            schema: SETTINGS_SCHEMA,
            anchorEl
        });
    }
});`
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:menu',
            constant: 'EXTENSION_PERMISSIONS.UI_MENU',
            async: '同步註冊',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.commands.register', 'ctx.ui.openPopover', 'ctx.i18n.registerTranslations']
    },
    {
        id: 'ctx.ui.openPopover',
        category: 'extension-api',
        groupId: 'group-ctx-ui',
        stability: 'stable',
        title: 'ctx.ui.openPopover()',
        codeTitle: 'ctx.ui.openPopover()',
        sidebarLabel: 'openPopover()',
        sidebarMono: true,
        badge: '彈窗',
        subtitle: '依欄位定義開啟設定面板，表單繪製與儲存由主程式處理。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['ui:popover'],
            envs: ['自動持久化儲存', 'Escape 與背景關閉'],
            apiVersion: 'API v1'
        },
        overview: [
            '表單與樣式由主程式渲染，底部附「重設為預設」。設定存於 `wmcx_ext_settings_${extensionId}`。'
        ],
        syntax: `const popover = ctx.ui.openPopover(options)`,
        parameters: [
            {
                name: 'options',
                type: 'Object',
                required: true,
                description: '設定面板配置物件。',
                children: [
                    { name: 'title', type: 'string', required: false, defaultValue: 'manifest.name', description: '面板頂部標題文字' },
                    { name: 'schema', type: 'Array<Object>', required: false, defaultValue: '[]', description: '宣告式設定欄位綱要清單' },
                    { name: 'anchorEl', type: 'HTMLElement | null', required: false, description: '保留相容性定位錨點參數' },
                    { name: 'onChange', type: 'Function', required: false, description: '任一欄位數值異動時觸發，接收 `(key, value, allValues)`' }
                ]
            }
        ],
        returns: {
            type: 'Object',
            description: '彈窗控制物件。',
            fields: [
                { name: 'close', type: 'Function', description: '立即關閉目前設定面板' },
                { name: 'getValues', type: 'Function', description: '取得目前面板所有欄位數值的淺層拷貝物件' }
            ]
        },
        examples: [
            {
                label: '開啟設定面板並同步選項',
                code: `ctx.ui.openPopover({
    title: '外觀調節',
    schema: [
        { key: 'enabled', type: 'boolean', default: true, label: '啟用效果' },
        { key: 'opacity', type: 'number', default: 0.5, min: 0, max: 1, step: 0.05, label: '不透明度' }
    ],
    onChange(key, value, allValues) {
        console.log('設定已更新:', key, value, allValues);
    }
});`
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:popover',
            constant: 'EXTENSION_PERMISSIONS.UI_POPOVER',
            async: '同步開啟',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['settings-schema', 'ctx.ui.getSettings', 'ctx.ui.closePopover']
    },
    {
        id: 'ctx.ui.closePopover',
        category: 'extension-api',
        groupId: 'group-ctx-ui',
        stability: 'stable',
        title: 'ctx.ui.closePopover()',
        codeTitle: 'ctx.ui.closePopover()',
        sidebarLabel: 'closePopover()',
        sidebarMono: true,
        badge: '彈窗',
        subtitle: '關閉此擴充程式的設定面板與背景遮罩。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['ui:popover'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '只關閉此擴充程式的面板；其他擴充程式或主程式的彈窗不受影響。'
        ],
        syntax: `ctx.ui.closePopover()`,
        returns: {
            type: 'undefined',
            description: '無回傳值。'
        },
        examples: [
            {
                label: '完成後關閉面板',
                code: `ctx.ui.closePopover();`
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:popover',
            constant: 'EXTENSION_PERMISSIONS.UI_POPOVER',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.ui.openPopover', 'ctx.ui.getSettings']
    },
    {
        id: 'ctx.ui.getSettings',
        category: 'extension-api',
        groupId: 'group-ctx-ui',
        stability: 'stable',
        title: 'ctx.ui.getSettings()',
        codeTitle: 'ctx.ui.getSettings()',
        sidebarLabel: 'getSettings()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '讀取已儲存的設定，缺漏欄位用欄位定義的預設。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['ui:popover'],
            envs: ['預設回填', '記憶體降級保護'],
            apiVersion: 'API v1'
        },
        overview: [
            '通常在 `activate(ctx)` 呼叫一次取得初始化設定。`localStorage` 不可用時改用記憶體快取。'
        ],
        syntax: `const settings = ctx.ui.getSettings(schema = [])`,
        parameters: [
            {
                name: 'schema',
                type: 'Array<Object>',
                required: false,
                defaultValue: '[]',
                description: '宣告式設定欄位綱要清單，系統依據各欄位的 `key` 與 `default` 組成最終物件。'
            }
        ],
        returns: {
            type: 'Object',
            description: '包含所有已定義鍵名與生效數值的設定物件。'
        },
        examples: [
            {
                label: '啟動時讀取設定',
                code: `const SETTINGS_SCHEMA = [
    { key: 'enabled', type: 'boolean', default: true, label: '啟用' },
    { key: 'blurRadius', type: 'number', default: 14, label: '模糊半徑' }
];

const settings = ctx.ui.getSettings(SETTINGS_SCHEMA);`
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:popover',
            constant: 'EXTENSION_PERMISSIONS.UI_POPOVER',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['settings-schema', 'ctx.ui.openPopover', 'ctx.storage.get']
    },
    {
        id: 'ctx.ui.createFloatingWidget',
        category: 'extension-api',
        groupId: 'group-ctx-ui',
        stability: 'stable',
        title: 'ctx.ui.createFloatingWidget()',
        codeTitle: 'ctx.ui.createFloatingWidget()',
        sidebarLabel: 'createFloatingWidget()',
        sidebarMono: true,
        badge: '介面',
        subtitle: 'ctx.ui.createFloatingWidget()，停用時由主程式移除。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['ui:overlay'],
            envs: ['層級低於系統遮罩', '自動生命週期回收'],
            apiVersion: 'API v1'
        },
        overview: [
            '容器帶 `.extension-floating-widget` 樣式。系統彈窗開啟時位於 `.popup-backdrop` 遮罩下方，不遮擋系統視窗。',
            '建議在回傳的 `element` 上掛載 Shadow DOM，隔離樣式。'
        ],
        syntax: `const widget = ctx.ui.createFloatingWidget(options = {})`,
        parameters: [
            {
                name: 'options',
                type: 'Object',
                required: false,
                defaultValue: '{}',
                description: '浮動元件設定物件。',
                children: [
                    { name: 'id', type: 'string', required: false, defaultValue: "'default'", description: '元件本地識別碼' },
                    { name: 'position', type: 'string', required: false, defaultValue: "'right'", description: '定位停靠方位，預設為 `right`' }
                ]
            }
        ],
        returns: {
            type: 'Object',
            description: '受控浮動元件操作物件。',
            fields: [
                { name: 'element', type: 'HTMLElement', description: '已掛載至頁面的容器節點' },
                { name: 'dispose', type: 'Function', description: '提前銷毀並從 DOM 樹移除此容器' }
            ]
        },
        examples: [
            {
                label: '建立 Shadow DOM 浮動面板',
                code: `const widget = ctx.ui.createFloatingWidget({ id: 'timer', position: 'right' });
const shadow = widget.element.attachShadow({ mode: 'open' });
const text = document.createElement('div');
text.textContent = '00:00.00';
shadow.appendChild(text);`
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:overlay',
            constant: 'EXTENSION_PERMISSIONS.UI_OVERLAY',
            async: '同步建立',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['guide-security', 'ctx.ui.openPopover']
    },

    /* ======================================================================
       十一、ctx.storage ctx.storage
       ====================================================================== */
    {
        id: 'ctx.storage',
        category: 'extension-api',
        groupId: 'group-ctx-storage',
        stability: 'stable',
        title: 'ctx.storage',
        codeTitle: 'ctx.storage',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '在擴充程式專屬空間讀寫、刪除資料。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['storage'],
            envs: ['命名空間隔離', '解除安裝自動清除'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `storage` 權限，未宣告時為 `undefined`。',
            '資料存於 `localStorage` 的 `wmcx_ext_data_<id>`，解除安裝時自動移除。僅為命名空間隔離，不要存密碼或機密。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`get(key, defaultValue)`', '`storage`', '讀取指定鍵的資料，不存在時回傳預設'],
                    ['`set(key, value)`', '`storage`', '寫入可 JSON 序列化的資料至隔離空間'],
                    ['`remove(key)`', '`storage`', '移除指定鍵的資料'],
                    ['`clear()`', '`storage`', '清空目前擴充在隔離儲存區內的所有資料'],
                    ['`keys()`', '`storage`', '取得目前所有已儲存鍵名陣列']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.storage',
            permission: 'storage',
            constant: 'EXTENSION_PERMISSIONS.STORAGE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.storage.get', 'ctx.storage.set', 'ctx.storage.remove', 'ctx.storage.clear', 'ctx.storage.keys']
    },
    {
        id: 'ctx.storage.get',
        category: 'extension-api',
        groupId: 'group-ctx-storage',
        stability: 'stable',
        title: 'ctx.storage.get()',
        codeTitle: 'ctx.storage.get()',
        sidebarLabel: 'get()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '讀取指定鍵的值，鍵不存在時回傳指定的預設。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['storage'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '從儲存區讀取並將 JSON 還原為原值。'
        ],
        syntax: `ctx.storage.get(key, defaultValue = null)`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '儲存鍵名。' },
            { name: 'defaultValue', type: 'any', required: false, defaultValue: 'null', description: '當鍵不存在時回傳的備援預設。' }
        ],
        returns: {
            type: 'any',
            description: '儲存的值或 `defaultValue`。'
        },
        examples: [
            {
                label: '讀取歷史紀錄',
                code: `const presets = ctx.storage.get('presets', []);`
            }
        ],
        summary: {
            namespace: 'ctx.storage',
            permission: 'storage',
            constant: 'EXTENSION_PERMISSIONS.STORAGE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.storage.set', 'ctx.storage.keys']
    },
    {
        id: 'ctx.storage.set',
        category: 'extension-api',
        groupId: 'group-ctx-storage',
        stability: 'stable',
        title: 'ctx.storage.set()',
        codeTitle: 'ctx.storage.set()',
        sidebarLabel: 'set()',
        sidebarMono: true,
        badge: '寫入',
        subtitle: '將資料序列化為 JSON 後寫入儲存空間。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['storage'],
            envs: ['JSON 序列化限制'],
            apiVersion: 'API v1'
        },
        overview: [
            '只支援可 JSON 序列化的資料。'
        ],
        syntax: `ctx.storage.set(key, value)`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '儲存鍵名。' },
            { name: 'value', type: 'any', required: true, description: '欲儲存的資料數值，須可經 JSON 序列化。' }
        ],
        returns: {
            type: 'boolean',
            description: '表示寫入是否成功。'
        },
        examples: [
            {
                label: '儲存自訂預設集',
                code: `ctx.storage.set('lastUsedMode', 'compact');`
            }
        ],
        summary: {
            namespace: 'ctx.storage',
            permission: 'storage',
            constant: 'EXTENSION_PERMISSIONS.STORAGE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.storage.get', 'ctx.storage.remove']
    },
    {
        id: 'ctx.storage.remove',
        category: 'extension-api',
        groupId: 'group-ctx-storage',
        stability: 'stable',
        title: 'ctx.storage.remove()',
        codeTitle: 'ctx.storage.remove()',
        sidebarLabel: 'remove()',
        sidebarMono: true,
        badge: '寫入',
        subtitle: '從此擴充程式的儲存空間刪除指定鍵及其值。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['storage'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '刪除指定鍵與其值。'
        ],
        syntax: `ctx.storage.remove(key)`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '欲移除的儲存鍵名。' }
        ],
        returns: {
            type: 'boolean',
            description: '表示移除操作是否成功。'
        },
        examples: [
            {
                label: '寫法',
                code: `ctx.storage.remove('tempDraft');`
            }
        ],
        summary: {
            namespace: 'ctx.storage',
            permission: 'storage',
            constant: 'EXTENSION_PERMISSIONS.STORAGE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.storage.clear', 'ctx.storage.get']
    },
    {
        id: 'ctx.storage.clear',
        category: 'extension-api',
        groupId: 'group-ctx-storage',
        stability: 'stable',
        title: 'ctx.storage.clear()',
        codeTitle: 'ctx.storage.clear()',
        sidebarLabel: 'clear()',
        sidebarMono: true,
        badge: '寫入',
        subtitle: '清除此擴充程式儲存的所有鍵與值。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['storage'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '清空此擴充程式的全部鍵值（`wmcx_ext_data_<id>`），不影響其他擴充程式與編輯器設定。'
        ],
        syntax: `ctx.storage.clear()`,
        returns: {
            type: 'boolean',
            description: '表示清空操作是否成功。'
        },
        examples: [
            {
                label: '寫法',
                code: `ctx.storage.clear();`
            }
        ],
        summary: {
            namespace: 'ctx.storage',
            permission: 'storage',
            constant: 'EXTENSION_PERMISSIONS.STORAGE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.storage.remove', 'ctx.storage.keys']
    },
    {
        id: 'ctx.storage.keys',
        category: 'extension-api',
        groupId: 'group-ctx-storage',
        stability: 'stable',
        title: 'ctx.storage.keys()',
        codeTitle: 'ctx.storage.keys()',
        sidebarLabel: 'keys()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '列出此擴充程式已儲存的所有鍵名。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['storage'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳已儲存的全部鍵名，字串陣列。'
        ],
        syntax: `ctx.storage.keys()`,
        returns: {
            type: 'Array<string>',
            description: '目前所有儲存鍵名的字串陣列。'
        },
        examples: [
            {
                label: '寫法',
                code: `const allKeys = ctx.storage.keys();
console.log('儲存鍵數目:', allKeys.length);`
            }
        ],
        summary: {
            namespace: 'ctx.storage',
            permission: 'storage',
            constant: 'EXTENSION_PERMISSIONS.STORAGE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.storage.get', 'ctx.storage.clear']
    },

    /* ======================================================================
       十二、ctx.i18n ctx.i18n
       ====================================================================== */
    {
        id: 'ctx.i18n',
        category: 'extension-api',
        groupId: 'group-ctx-i18n',
        stability: 'stable',
        title: 'ctx.i18n',
        codeTitle: 'ctx.i18n',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '註冊翻譯文字，依目前介面語言查詢。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['i18n:register'],
            envs: ['命名空間隔離', 'DOM 熱切換同步'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `i18n:register` 權限，未宣告時為 `undefined`。',
            '翻譯鍵自動加上 `ext.${extensionId}.` 前綴。選單與設定面板的 `labelKey`、`placeholderKey`、`noticeKey` 直接填本地鍵名即可；語言切換時即時更新。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`registerTranslations(localeMap)`', '`i18n:register`', '註冊各語系翻譯字典至擴充命名空間'],
                    ['`t(key, params)`', '`i18n:register`', '查詢目前語系的擴充翻譯字串']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.i18n',
            permission: 'i18n:register',
            constant: 'EXTENSION_PERMISSIONS.I18N_REGISTER',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.i18n.registerTranslations', 'ctx.i18n.t', 'ctx.ui.registerMenuItem']
    },
    {
        id: 'ctx.i18n.registerTranslations',
        category: 'extension-api',
        groupId: 'group-ctx-i18n',
        stability: 'stable',
        title: 'ctx.i18n.registerTranslations()',
        codeTitle: 'ctx.i18n.registerTranslations()',
        sidebarLabel: 'registerTranslations()',
        sidebarMono: true,
        badge: '註冊',
        subtitle: '依語言代碼註冊翻譯；擴充程式停用時自動移除。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['i18n:register'],
            envs: ['支援語系 zh-TW, zh-CN, en, ja, ko'],
            apiVersion: 'API v1'
        },
        overview: [
            '鍵名自動掛在 `ext.${extensionId}` 之下，不會覆蓋主程式文案。'
        ],
        syntax: `const unregister = ctx.i18n.registerTranslations(localeMap)`,
        parameters: [
            {
                name: 'localeMap',
                type: 'Object',
                required: true,
                description: '以語系代碼為鍵、詞條物件為值的映射字典，支援 `zh-TW`、`zh-CN`、`en`、`ja`、`ko`。'
            }
        ],
        returns: {
            type: 'Function',
            description: '取消註冊函式。停用擴充時系統亦會自動卸載所有已註冊詞條。'
        },
        examples: [
            {
                label: '寫法',
                code: `ctx.i18n.registerTranslations({
    'zh-TW': {
        menuTitle: '顯示時間標尺',
        countMsg: '共找到 {count} 個音符'
    },
    'en': {
        menuTitle: 'Show Time Ruler',
        countMsg: 'Found {count} notes'
    }
});`
            }
        ],
        summary: {
            namespace: 'ctx.i18n',
            permission: 'i18n:register',
            constant: 'EXTENSION_PERMISSIONS.I18N_REGISTER',
            async: '同步註冊',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.i18n.t', 'ctx.ui.registerMenuItem']
    },
    {
        id: 'ctx.i18n.t',
        category: 'extension-api',
        groupId: 'group-ctx-i18n',
        stability: 'stable',
        title: 'ctx.i18n.t()',
        codeTitle: 'ctx.i18n.t()',
        sidebarLabel: 't()',
        sidebarMono: true,
        badge: '方法',
        subtitle: '依目前介面語言取得翻譯，並代入參數。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['i18n:register'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '傳入本地鍵名，自動解析為 `ext.${extensionId}.${key}`。找不到翻譯時回傳完整鍵名。'
        ],
        syntax: `ctx.i18n.t(key, params = {})`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '本地翻譯鍵名，無需自行加上擴充前綴。' },
            { name: 'params', type: 'Object', required: false, defaultValue: '{}', description: '內嵌 `{變數名}` 佔位符替換字典。' }
        ],
        returns: {
            type: 'string',
            description: '目前語系的翻譯結果文字，找不到時回傳完整鍵名。'
        },
        examples: [
            {
                label: '寫法',
                code: `const msg = ctx.i18n.t('countMsg', { count: 128 });
ctx.ui.toast({ content: msg, type: 'info' });`
            }
        ],
        summary: {
            namespace: 'ctx.i18n',
            permission: 'i18n:register',
            constant: 'EXTENSION_PERMISSIONS.I18N_REGISTER',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.i18n.registerTranslations', 'ctx.ui.toast']
    },

    /* ======================================================================
       十三、ctx.settings ctx.settings
       ====================================================================== */
    {
        id: 'ctx.settings',
        category: 'extension-api',
        groupId: 'group-ctx-settings',
        stability: 'stable',
        title: 'ctx.settings',
        codeTitle: 'ctx.settings',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '讀取編輯器和渲染器的設定，或暫時覆寫設定值。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['settings:read', 'settings:override'],
            envs: ['記憶體層疊堆疊', '停用自動還原', '不汙染持久化基準值'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `settings:read` 或 `settings:override` 權限，未宣告時為 `undefined`。',
            '覆寫只在執行期記憶體中生效，不寫入使用者儲存的設定。'
        ],
        notes: [
            '多個擴充程式覆寫同一設定時，後啟用者優先；上層停用後自動回退至次層覆寫或原值。',
            '使用者在編輯器設定儲存時，只保存使用者自己的設定，覆寫不寫入。',
            '覆寫生效或還原時發布 `settings:changed`（附 `isExtensionOverride: true`）並重繪畫布。',
            '路徑不可包含 `__proto__`、`constructor`、`prototype`。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`get(key, defaultValue)`', '`settings:read` 或 `settings:override`', '讀取指定路徑設定的深層凍結唯讀值'],
                    ['`getAll()`', '`settings:read` 或 `settings:override`', '讀取應用程式完整設定的深層凍結快照'],
                    ['`override(key, value)`', '`settings:override`', '層疊覆寫單一設定鍵並回傳撤銷函式'],
                    ['`overrideMany(entries)`', '`settings:override`', 'ctx.settings.overrideMany()，失敗時原子性回復'],
                    ['`clearOverrides()`', '`settings:override`', '一次撤銷本擴充註冊的所有設定覆寫']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.settings',
            permission: 'settings:read / settings:override',
            constant: 'EXTENSION_PERMISSIONS.SETTINGS_*',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.settings.get', 'ctx.settings.getAll', 'ctx.settings.override', 'ctx.settings.overrideMany', 'ctx.settings.clearOverrides']
    },
    {
        id: 'ctx.settings.get',
        category: 'extension-api',
        groupId: 'group-ctx-settings',
        stability: 'stable',
        title: 'ctx.settings.get()',
        codeTitle: 'ctx.settings.get()',
        sidebarLabel: 'get()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '讀取指定路徑目前生效的設定值。若值為物件，回傳深層凍結的唯讀複本。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['settings:read', 'settings:override'],
            envs: ['深層複製與凍結保護'],
            apiVersion: 'API v1'
        },
        overview: [
            '路徑以小數點分隔，如 `noteSpeed`、`skin.note`。路徑不存在時回傳 `defaultValue`。'
        ],
        syntax: `ctx.settings.get(key, defaultValue = undefined)`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '設定路徑鍵名，支援點號分隔巢狀路徑。' },
            { name: 'defaultValue', type: 'any', required: false, defaultValue: 'undefined', description: '當路徑不存在時回傳的預設。' }
        ],
        returns: {
            type: 'any',
            description: '經深層複製與 `Object.freeze` 凍結後的設定值，或 `defaultValue`。'
        },
        examples: [
            {
                label: '寫法',
                code: `const speed = ctx.settings.get('noteSpeed', 6.5);`
            }
        ],
        summary: {
            namespace: 'ctx.settings',
            permission: 'settings:read 或 settings:override',
            constant: 'EXTENSION_PERMISSIONS.SETTINGS_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.settings.getAll', 'ctx.settings.override']
    },
    {
        id: 'ctx.settings.getAll',
        category: 'extension-api',
        groupId: 'group-ctx-settings',
        stability: 'stable',
        title: 'ctx.settings.getAll()',
        codeTitle: 'ctx.settings.getAll()',
        sidebarLabel: 'getAll()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '取得目前所有生效設定的唯讀快照，包含巢狀物件。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['settings:read', 'settings:override'],
            envs: ['深層複製與凍結保護'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳全部編輯器設定（外觀、音量、判定、預覽等），深層凍結，不可修改。'
        ],
        syntax: `ctx.settings.getAll()`,
        returns: {
            type: 'Object',
            description: '完整應用程式設定的深層凍結唯讀快照。'
        },
        examples: [
            {
                label: '寫法',
                code: `const allSettings = ctx.settings.getAll();
console.log(allSettings);`
            }
        ],
        summary: {
            namespace: 'ctx.settings',
            permission: 'settings:read 或 settings:override',
            constant: 'EXTENSION_PERMISSIONS.SETTINGS_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.settings.get', 'events-list']
    },
    {
        id: 'ctx.settings.override',
        category: 'extension-api',
        groupId: 'group-ctx-settings',
        stability: 'stable',
        title: 'ctx.settings.override()',
        codeTitle: 'ctx.settings.override()',
        sidebarLabel: 'override()',
        sidebarMono: true,
        badge: '覆寫',
        subtitle: '暫時覆寫一項編輯器設定，立即生效並更新畫面。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['settings:override'],
            envs: ['不汙染磁碟設定', '停用自動復原'],
            apiVersion: 'API v1'
        },
        overview: [
            '覆寫推入該設定鍵的堆疊頂端，發布 `settings:changed` 並以 `appContext.draw()` 重繪。',
            '傳入值會深層複製。路徑不可包含 `__proto__`、`constructor`、`prototype`。'
        ],
        syntax: `const revert = ctx.settings.override(key, value)`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '目標設定鍵名或小數點路徑，例如 `noteSpeed` 或 `judgeVolume`。' },
            { name: 'value', type: 'any', required: true, description: '欲覆寫的目標數值。' }
        ],
        returns: {
            type: 'Function',
            description: '清理函式。呼叫後可提前撤銷該筆覆寫並還原為前一層覆寫或原生基準值。'
        },
        examples: [
            {
                label: '寫法',
                code: `const revertNoBorder = ctx.settings.override('noBorder', true);

// 需要恢復原生設定時呼叫
revertNoBorder();`
            }
        ],
        summary: {
            namespace: 'ctx.settings',
            permission: 'settings:override',
            constant: 'EXTENSION_PERMISSIONS.SETTINGS_OVERRIDE',
            async: '同步覆寫與重繪',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.settings.overrideMany', 'ctx.settings.clearOverrides', 'ctx.settings.get']
    },
    {
        id: 'ctx.settings.overrideMany',
        category: 'extension-api',
        groupId: 'group-ctx-settings',
        stability: 'stable',
        title: 'ctx.settings.overrideMany()',
        codeTitle: 'ctx.settings.overrideMany()',
        sidebarLabel: 'overrideMany()',
        sidebarMono: true,
        badge: '覆寫',
        subtitle: '一次覆寫多項設定。若其中一項失敗，會撤銷這批變更。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['settings:override'],
            envs: ['原子性回復保證', '停用自動復原'],
            apiVersion: 'API v1'
        },
        overview: [
            '傳入路徑與值的物件，依序驗證並套用。任一項失敗時，撤銷本次已套用的全部項目。'
        ],
        syntax: `const revertAll = ctx.settings.overrideMany(entries)`,
        parameters: [
            { name: 'entries', type: 'Object', required: true, description: '包含複數設定路徑與目標數值的鍵值對物件。' }
        ],
        returns: {
            type: 'Function',
            description: '清理函式。呼叫後可一次撤銷本次批次套用的所有設定覆寫。'
        },
        examples: [
            {
                label: '寫法',
                code: `const revertPreset = ctx.settings.overrideMany({
    noteSpeed: 7.5,
    touchEffect: false
});`
            }
        ],
        summary: {
            namespace: 'ctx.settings',
            permission: 'settings:override',
            constant: 'EXTENSION_PERMISSIONS.SETTINGS_OVERRIDE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.settings.override', 'ctx.settings.clearOverrides']
    },
    {
        id: 'ctx.settings.clearOverrides',
        category: 'extension-api',
        groupId: 'group-ctx-settings',
        stability: 'stable',
        title: 'ctx.settings.clearOverrides()',
        codeTitle: 'ctx.settings.clearOverrides()',
        sidebarLabel: 'clearOverrides()',
        sidebarMono: true,
        badge: '覆寫',
        subtitle: '撤銷此擴充程式的所有設定覆寫，並重繪畫布。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['settings:override'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '移除此擴充程式的全部設定覆寫，還原為次層覆寫或原值。'
        ],
        syntax: `ctx.settings.clearOverrides()`,
        returns: {
            type: 'undefined',
            description: '無回傳值。'
        },
        examples: [
            {
                label: '寫法',
                code: `ctx.settings.clearOverrides();`
            }
        ],
        summary: {
            namespace: 'ctx.settings',
            permission: 'settings:override',
            constant: 'EXTENSION_PERMISSIONS.SETTINGS_OVERRIDE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.settings.override', 'ctx.settings.overrideMany']
    },

    /* ======================================================================
       十四、ctx.assets ctx.assets
       ====================================================================== */
    {
        id: 'ctx.assets',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets',
        codeTitle: 'ctx.assets',
        sidebarLabel: '總覽',
        sidebarMono: false,
        badge: '命名空間',
        subtitle: '查詢可用圖片與音效，執行期替換指定素材。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['assets:read', 'assets:override'],
            envs: ['Skin 切換自動重套用', '支援影片錄製渲染', '停用自動還原'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `assets:read` 或 `assets:override` 權限，未宣告時為 `undefined`。',
            '覆寫同步至主畫布、視覺編輯器、預覽與音訊，影片錄製與匯出時同樣生效。'
        ],
        notes: [
            '圖片來源：`HTMLImageElement`、`HTMLCanvasElement`、`ImageBitmap`、`Blob`、圖片網址、Base64 字串。音效來源：`AudioBuffer`、`ArrayBuffer`、`ArrayBufferView`、`Blob`、音訊網址、Data URL 字串。',
            '使用者切換 Skin 後，圖片覆寫自動重新套用。',
            '擴充程式停用時自動還原素材、釋放物件網址，並取消未完成的載入與解碼。'
        ],
        tables: [
            {
                title: '方法',
                columns: ['方法', '所需權限', '說明'],
                rows: [
                    ['`listImageKeys()`', '`assets:read` 或 `assets:override`', '取得系統目前載入的圖片貼圖鍵名陣列'],
                    ['`listSoundKeys()`', '`assets:read` 或 `assets:override`', '取得音訊管理器註冊的打擊音效鍵名陣列'],
                    ['`overrideImage(key, source)`', '`assets:override`', '非同步解析並層疊覆寫單一圖片素材'],
                    ['`overrideImages(entries)`', '`assets:override`', '非同步ctx.assets.overrideImages()'],
                    ['`overrideSound(key, source)`', '`assets:override`', '非同步解碼並層疊覆寫單一音效緩衝'],
                    ['`overrideSounds(entries)`', '`assets:override`', '非同步批次解碼覆寫多組音效素材'],
                    ['`clearOverrides()`', '`assets:override`', '一次撤銷所有圖片與音效素材覆寫']
                ]
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:read / assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_*',
            async: '包含非同步載入與解碼',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.listImageKeys', 'ctx.assets.listSoundKeys', 'ctx.assets.overrideImage', 'ctx.assets.overrideSound']
    },
    {
        id: 'ctx.assets.listImageKeys',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets.listImageKeys()',
        codeTitle: 'ctx.assets.listImageKeys()',
        sidebarLabel: 'listImageKeys()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '列出可供覆寫的圖片素材鍵名。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['assets:read', 'assets:override'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳可覆寫的圖片鍵名：音符外觀、點擊特效、判定字樣、按鍵圖樣等。'
        ],
        syntax: `ctx.assets.listImageKeys()`,
        returns: {
            type: 'Array<string>',
            description: '系統圖片素材鍵名組成的字串陣列。'
        },
        examples: [
            {
                label: '寫法',
                code: `const imageKeys = ctx.assets.listImageKeys();
console.log('貼圖清單:', imageKeys);`
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:read 或 assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.overrideImage', 'ctx.assets.listSoundKeys']
    },
    {
        id: 'ctx.assets.listSoundKeys',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets.listSoundKeys()',
        codeTitle: 'ctx.assets.listSoundKeys()',
        sidebarLabel: 'listSoundKeys()',
        sidebarMono: true,
        badge: '唯讀',
        subtitle: '列出已註冊的打擊與判定音效鍵名。',
        status: {
            variant: 'perm',
            label: '需要權限',
            permissions: ['assets:read', 'assets:override'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '回傳已註冊的音效鍵名（tap、each、break、slide、judge 等），覆寫前先確認目標鍵。'
        ],
        syntax: `ctx.assets.listSoundKeys()`,
        returns: {
            type: 'Array<string>',
            description: '系統音效素材鍵名組成的字串陣列。'
        },
        examples: [
            {
                label: '寫法',
                code: `const soundKeys = ctx.assets.listSoundKeys();
console.log('音效清單:', soundKeys);`
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:read 或 assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_READ',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.overrideSound', 'ctx.assets.listImageKeys']
    },
    {
        id: 'ctx.assets.overrideImage',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets.overrideImage()',
        codeTitle: 'ctx.assets.overrideImage()',
        sidebarLabel: 'overrideImage()',
        sidebarMono: true,
        badge: '非同步',
        subtitle: '非同步載入圖片，覆寫指定素材並更新畫布。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['assets:override'],
            envs: ['支援多格式來源', 'Skin 切換自動重套用'],
            apiVersion: 'API v1'
        },
        overview: [
            '來源解析為 `HTMLImageElement` 後推入覆寫堆疊，同步至主畫布、視覺編輯器與預覽並重繪。'
        ],
        syntax: `const revert = await ctx.assets.overrideImage(key, source)`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '欲覆寫的圖片素材鍵名，可由 `listImageKeys()` 查詢。' },
            { name: 'source', type: 'HTMLImageElement | HTMLCanvasElement | ImageBitmap | Blob | string', required: true, description: '圖片來源物件、Blob 或圖片網址與 Base64 字串。' }
        ],
        returns: {
            type: 'Promise<Function>',
            description: '解析為清理函式的 Promise。呼叫清理函式可撤銷該筆覆寫、釋放暫存物件網址並還原上一層貼圖。'
        },
        examples: [
            {
                label: '寫法',
                code: `const canvas = document.createElement('canvas');
canvas.width = 128;
canvas.height = 128;
const g = canvas.getContext('2d');
g.strokeStyle = '#38bdf8';
g.lineWidth = 14;
g.beginPath();
g.arc(64, 64, 48, 0, Math.PI * 2);
g.stroke();

const revert = await ctx.assets.overrideImage('tap', canvas);`
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_OVERRIDE',
            async: '非同步回傳 Promise',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.overrideImages', 'ctx.assets.listImageKeys', 'ctx.assets.clearOverrides']
    },
    {
        id: 'ctx.assets.overrideImages',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets.overrideImages()',
        codeTitle: 'ctx.assets.overrideImages()',
        sidebarLabel: 'overrideImages()',
        sidebarMono: true,
        badge: '非同步',
        subtitle: '一次載入並覆寫多張圖片。若其中一項失敗，會撤銷這批變更。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['assets:override'],
            envs: ['批次交易保護'],
            apiVersion: 'API v1'
        },
        overview: [
            '同時載入並覆寫多張圖片，完成後統一重繪。任一項失敗時撤銷本次已套用的項目。'
        ],
        syntax: `const revertAll = await ctx.assets.overrideImages(entries)`,
        parameters: [
            { name: 'entries', type: 'Object', required: true, description: '鍵名為圖片素材鍵名、值為對應圖片來源的映射物件。' }
        ],
        returns: {
            type: 'Promise<Function>',
            description: '解析為批次清理函式的 Promise，呼叫後可一次還原本次所有圖片覆寫。'
        },
        examples: [
            {
                label: '寫法',
                code: `const revertTheme = await ctx.assets.overrideImages({
    tap: customTapCanvas,
    each: customEachCanvas
});`
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_OVERRIDE',
            async: '非同步回傳 Promise',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.overrideImage', 'ctx.assets.clearOverrides']
    },
    {
        id: 'ctx.assets.overrideSound',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets.overrideSound()',
        codeTitle: 'ctx.assets.overrideSound()',
        sidebarLabel: 'overrideSound()',
        sidebarMono: true,
        badge: '非同步',
        subtitle: '非同步解碼音訊來源，覆寫指定音效。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['assets:override'],
            envs: ['ID3 標籤自動濾除', '支援影片錄製混音'],
            apiVersion: 'API v1'
        },
        overview: [
            '解碼前先濾除 ID3 標籤，解碼為 `AudioBuffer` 後推入覆寫堆疊並同步至 `AudioManager`。'
        ],
        syntax: `const revert = await ctx.assets.overrideSound(key, source)`,
        parameters: [
            { name: 'key', type: 'string', required: true, description: '欲覆寫的音效素材鍵名，可由 `listSoundKeys()` 查詢。' },
            { name: 'source', type: 'AudioBuffer | ArrayBuffer | ArrayBufferView | Blob | string', required: true, description: '音訊緩衝、二進位資料、Blob 或音訊檔案網址與 Data URL 字串。' }
        ],
        returns: {
            type: 'Promise<Function>',
            description: '解析為清理函式的 Promise。呼叫清理函式可撤銷該筆音效覆寫並還原上一層音效或原始音效。'
        },
        examples: [
            {
                label: '寫法',
                code: `const revertSound = await ctx.assets.overrideSound('break', audioFileBlob);`
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_OVERRIDE',
            async: '非同步回傳 Promise',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.overrideSounds', 'ctx.assets.listSoundKeys', 'arch-renderer-audio']
    },
    {
        id: 'ctx.assets.overrideSounds',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets.overrideSounds()',
        codeTitle: 'ctx.assets.overrideSounds()',
        sidebarLabel: 'overrideSounds()',
        sidebarMono: true,
        badge: '非同步',
        subtitle: '一次解碼並覆寫多組音效。若其中一項失敗，會撤銷這批變更。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['assets:override'],
            envs: ['批次交易保護'],
            apiVersion: 'API v1'
        },
        overview: [
            '同時解碼並覆寫多組音效。任一項失敗時撤銷本次已套用的項目。'
        ],
        syntax: `const revertAll = await ctx.assets.overrideSounds(entries)`,
        parameters: [
            { name: 'entries', type: 'Object', required: true, description: '鍵名為音效素材鍵名、值為對應音訊來源的映射物件。' }
        ],
        returns: {
            type: 'Promise<Function>',
            description: '解析為批次清理函式的 Promise。'
        },
        examples: [
            {
                label: '寫法',
                code: `const revertPack = await ctx.assets.overrideSounds({
    tap: tapBuffer,
    break: breakBuffer
});`
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_OVERRIDE',
            async: '非同步回傳 Promise',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.overrideSound', 'ctx.assets.clearOverrides']
    },
    {
        id: 'ctx.assets.clearOverrides',
        category: 'extension-api',
        groupId: 'group-ctx-assets',
        stability: 'stable',
        title: 'ctx.assets.clearOverrides()',
        codeTitle: 'ctx.assets.clearOverrides()',
        sidebarLabel: 'clearOverrides()',
        sidebarMono: true,
        badge: '覆寫',
        subtitle: '撤銷此擴充程式的圖片與音效覆寫，並釋放暫存的物件網址。',
        status: {
            variant: 'perm',
            label: '需要覆寫權限',
            permissions: ['assets:override'],
            envs: ['Trusted 模式'],
            apiVersion: 'API v1'
        },
        overview: [
            '還原全部圖片與音效覆寫至前一層或原始素材，同步更新主畫布、視覺編輯器與預覽。'
        ],
        syntax: `ctx.assets.clearOverrides()`,
        returns: {
            type: 'undefined',
            description: '無回傳值。'
        },
        examples: [
            {
                label: '寫法',
                code: `ctx.assets.clearOverrides();`
            }
        ],
        summary: {
            namespace: 'ctx.assets',
            permission: 'assets:override',
            constant: 'EXTENSION_PERMISSIONS.ASSETS_OVERRIDE',
            async: '同步',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.assets.overrideImage', 'ctx.assets.overrideSound']
    },

    /* ======================================================================
       十五、事件與設定面板
       ====================================================================== */
    {
        id: 'guide-lifecycle-events',
        category: 'extension-api',
        groupId: 'group-events-schema',
       stability: 'stable',
        title: '生命週期與事件',
        codeTitle: 'Lifecycle & Events',
        sidebarLabel: '生命週期與事件',
        sidebarMono: false,
        subtitle: '載入到移除的執行順序，各事件的觸發時機與參數。',
        status: {
            variant: 'perm',
            label: '生命週期與事件',
            permissions: ['events:subscribe'],
            envs: ['自動資源回收', '9 項白名單事件', '安全模式支援'],
            apiVersion: 'API v1'
        },
        overview: [
            '載入與儲存由 `extensionLoader.js` 處理，狀態、權限與資源回收由 `extensionManager.js` 處理。',
            '經 `ctx` 建立的訂閱與註冊都記入該次啟用的 `disposables`；停用、重載或初始化失敗時逆序回收。'
        ],
        tables: [
            {
                title: '載入、啟用與卸載順序',
                columns: ['階段', '動作與狀態', '說明'],
                rows: [
                    ['1. 啟動安全檢查', '讀取 `wmcx_ext_activating` 與 `?safeMode` 參數', '若上次啟動期間發生未攔截崩潰導致重載，自動將該擴充程式標記停用；網址含 `?safeMode=1` 或 `true` 時僅載入登錄而不自動啟用'],
                    ['2. 解析與驗證', '`parseExtensionZip()` → `validateExtensionManifest()`', '檢查 `.zip` 結構、`manifest.json` 欄位格式、20 項權限白名單與 `https://` 連結'],
                    ['3. 匯入與註冊', '產生 `blob:` 網址 → 動態 `import()` → `extensionManager.register()`', '識別 `default` 或 `activate` 工廠函式；狀態設為 `registered` 或 `inactive`，發布內部事件 `extension:registered`'],
                    ['4. 建構與啟用', '`extensionManager.activate()` → `_createScopedContext()` → `factory(ctx)`', '先檢查 `runtime === "worker"`，若為 worker 直接標記 `error` 並停止；否則遞增 `activationGen`、凍結組裝 `ctx`、呼叫 `activate(ctx)` 並收集回傳的清理函式或 `dispose()` 物件，發布 `extension:activated`'],
                    ['5. 停用與回收', '`extensionManager.deactivate()` → `_runDisposables()`', '先關閉設定彈窗，再由後往前執行 `disposables` 清單並呼叫 `clearAllOverrides()` 還原設定與素材覆寫，狀態改為 `inactive`，發布 `extension:deactivated`'],
                    ['6. 移除與卸載', '`extensionManager.unregister()` → `uninstallExtension()`', '若仍處於 `active` 則先觸發停用流程，自執行期清單刪除紀錄，並清除 IndexedDB 套件與 `localStorage` 設定及隔離資料']
                ]
            },
            {
                title: '事件與參數',
                columns: ['事件名稱', '觸發時機', '事件資料'],
                rows: [
                    ['`app:ready`', '主程式初始化與擴充選單掛載完成後觸發一次', '無參數'],
                    ['`project:loaded`', '建立新專案、切換專案或匯入譜面資料完成後觸發', '無參數'],
                    ['`maidata:changed`', '譜面原始標頭或文字內容發生實質變更後觸發', '`maidata` 譜面資料物件'],
                    ['`chart:decoded`', '譜面完成解碼或重新解析，例如切換難度或編輯音符後', '`{ difficulty, noteCount }`，含難度索引與已解析音符總數'],
                    ['`view:mode-changed`', '切換全螢幕、隱藏編輯器、直橫版面或輔助文字顯示時', '`{ isEditorHidden, isFullscreen, isVerticalMode, showAuxiliaryText }`'],
                    ['`playback:state-changed`', '播放引擎切換播放與暫停狀態時', '`{ isPlaying }` 布林值物件'],
                    ['`playback:seek`', '使用者拖曳進度條或程式跳轉時間軸位置時', '`{ time }`，代表跳轉目標秒數'],
                    ['`canvas:redraw`', '畫布完成一次重繪請求或主動呼叫 `ctx.render.requestRedraw()`', '無參數'],
                    ['`settings:changed`', '使用者調整原生設定，或擴充透過 `ctx.settings` 變更覆寫時', '`{ key, value, oldVal, allSettings, isExtensionOverride }`，整份資料為唯讀副本，修改設定請使用 `ctx.settings.override`']
                ]
            }
        ],
        callouts: [
            {
                variant: 'info',
                title: '事件退訂與自行建立資源的清理邊界',
                items: [
                    '透過 `ctx.events.on` 與 `ctx.editor.on` 建立的監聽器會自動註冊至 `disposables`，擴充程式停用時即自動退訂。',
                    '若擴充程式自行建立 `setInterval`、`setTimeout`、DOM 全域監聽或外部連線，必須於 `activate(ctx)` 回傳清理函式 `() => { ... }` 或 `{ dispose() { ... } }` 手動清除。'
                ]
            }
        ],
        examples: [
            {
                label: '寫法',
                code: `export default function activate(ctx) {
    const cleanups = [];

    if (ctx.hasPermission('events:subscribe')) {
        cleanups.push(ctx.events.on('chart:decoded', ({ difficulty, noteCount }) => {
            console.log('譜面解碼完成:', difficulty, noteCount);
        }));
        cleanups.push(ctx.events.on('playback:state-changed', ({ isPlaying }) => {
            console.log('播放狀態變更:', isPlaying);
        }));
    }

    const onWindowResize = () => {
        if (ctx.hasPermission('render:overlay')) {
            ctx.render.requestRedraw();
        }
    };
    window.addEventListener('resize', onWindowResize);
    cleanups.push(() => window.removeEventListener('resize', onWindowResize));

    return () => {
        while (cleanups.length > 0) {
            const dispose = cleanups.pop();
            dispose();
        }
    };
}`
            }
        ],
        notes: [
            '`activate(ctx)` 回傳 Promise 期間若已停用，解析後檢查 `activationGen` 並立即執行其清理函式。',
            '非同步 `activate(ctx)` 拋出例外時，關閉設定面板、執行 `disposables`，狀態切換為 `error`。',
            '編輯器輸入、按鍵、選取區事件不在 `ctx.events`，用 `ctx.editor.on` 訂閱，需 `editor:read` 權限。'
        ],
        summary: {
            namespace: 'Lifecycle & Events',
            permission: '依訂閱介面宣告 events:subscribe',
            constant: 'SUBSCRIBABLE_EVENTS',
            async: '支援同步與非同步啟用及逆序回收',
            runtime: 'Trusted 主執行緒模式',
            since: 'API v1'
        },
        seeAlso: ['guide-lifecycle', 'events-list', 'ctx.events.on', 'ctx.editor.on', 'guide-minimal-plugin']
    },
    {
        id: 'events-list',
        category: 'extension-api',
        groupId: 'group-events-schema',
       stability: 'stable',
        title: '可訂閱事件',
        codeTitle: 'SUBSCRIBABLE_EVENTS',
        sidebarLabel: '可訂閱事件清單',
        sidebarMono: false,
        subtitle: 'ctx.events.on 支援的事件、觸發時機與傳入資料。',
        status: {
            variant: 'perm',
            label: '需要事件權限',
            permissions: ['events:subscribe'],
            envs: ['白名單保護', '自動退訂機制'],
            apiVersion: 'API v1'
        },
        overview: [
            '需宣告 `events:subscribe` 權限。訂閱清單外事件會被略過並在主控台警告。'
        ],
        tables: [
            {
                title: '事件與資料',
                columns: ['事件名稱', '觸發時機', '回呼參數'],
                rows: [
                    ['`app:ready`', '應用程式核心模組與介面元件初始化完成', '無傳入參數'],
                    ['`project:loaded`', '建立、開啟新專案或匯入譜面資料完成', '無傳入參數'],
                    ['`maidata:changed`', '譜面資料或解析後結構發生實質變更', '傳入最新譜面資料物件'],
                    ['`chart:decoded`', '譜面完成解碼或重新解析，例如切換難度或編輯譜面', '`{ difficulty, noteCount }`，包含目前難度索引與已解析音符數量'],
                    ['`view:mode-changed`', '隱藏編輯器、全螢幕、直橫版面切換、專案載入或輔助文字設定異動', '`{ isEditorHidden, isFullscreen, isVerticalMode, showAuxiliaryText }`'],
                    ['`playback:state-changed`', '播放引擎切換播放或暫停狀態', '`{ isPlaying }` 布林狀態物件'],
                    ['`playback:seek`', '使用者或程式主動調整時間軸進度', '`{ time }`，代表目標秒數'],
                    ['`canvas:redraw`', '畫布完成一次重繪週期', '無傳入參數'],
                    ['`settings:changed`', '應用程式原生設定變更，或由擴充程式套用或解除覆寫', '`{ key, value, oldVal, allSettings, isExtensionOverride }`，整份資料為唯讀副本，修改設定請使用 `ctx.settings.override`']
                ]
            }
        ],
        examples: [
            {
                label: '寫法',
                code: `ctx.events.on('playback:state-changed', ({ isPlaying }) => {
    console.log(isPlaying ? '開始播放' : '已暫停');
});

ctx.events.on('chart:decoded', ({ difficulty, noteCount }) => {
    console.log('難度:', difficulty, '音符數:', noteCount);
});`
            }
        ],
        summary: {
            namespace: 'ctx.events',
            permission: 'events:subscribe',
            constant: 'EXTENSION_PERMISSIONS.EVENTS_SUBSCRIBE',
            async: '事件驅動',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.events.on', 'ctx.playback.getState', 'ctx.settings.override']
    },
    {
        id: 'settings-schema',
        category: 'extension-api',
        groupId: 'group-events-schema',
        stability: 'stable',
        title: '設定面板欄位定義',
        codeTitle: 'SETTINGS_SCHEMA',
        sidebarLabel: '設定面板欄位定義',
        sidebarMono: false,
        subtitle: '設定面板欄位的型別與預設；主程式建立表單，各擴充程式分開儲存。',
        status: {
            variant: 'perm',
            label: '需要面板權限',
            permissions: ['ui:popover'],
            envs: ['5 種支援欄位型別', '還原預設'],
            apiVersion: 'API v1'
        },
        overview: [
            '面板以 `ctx.ui.openPopover` 開啟（`popupWindow`、`.popup-backdrop`），點外部或按 Escape 關閉，開啟時覆蓋 `.extension-floating-widget`。',
            '設定以 `wmcx_ext_settings_${extensionId}` 存入 `localStorage`；無法存取時改用記憶體快取。'
        ],
        tables: [
            {
                title: '欄位型別',
                columns: ['型別值', '呈現控制項', '專屬屬性'],
                rows: [
                    ['`boolean`', '核取方塊開關', '`default`、`label`、`labelKey`、`notice`、`noticeKey`'],
                    ['`number`', '數字微調輸入框', '`default`、`min`、`max`、`step`、`label`、`labelKey`'],
                    ['`string`', '單行文字輸入框，省略 `type` 時為預設型別', '`default`、`placeholder`、`placeholderKey`、`label`'],
                    ['`password`', '附帶顯示切換鈕的密碼輸入框，底層儲存仍為明文', '`default`、`placeholder`、`placeholderKey`、`notice`'],
                    ['`select`', '原生下拉式選單', '`default`、`options` 陣列，每項含 `value`、`label` 或 `labelKey`']
                ]
            }
        ],
        notes: [
            '面板底部有「重設為預設」按鈕，還原全部欄位為 `default`，觸發 `onChange` 並儲存。',
            '`labelKey`、`placeholderKey`、`noticeKey` 先查 `ext.<擴充識別碼>.<鍵名>`，找不到才查全域翻譯；直接填 `ctx.i18n.registerTranslations` 註冊的本地鍵名即可。',
            '密碼欄位以純文字存入本機 `localStorage`。收集第三方金鑰時，在 `notice` 說明保存方式。'
        ],
        examples: [
            {
                label: '寫法',
                code: `const SETTINGS_SCHEMA = [
    {
        key: 'visible',
        type: 'boolean',
        default: true,
        label: '顯示功能面板'
    },
    {
        key: 'blurRadius',
        type: 'number',
        default: 14,
        min: 0,
        max: 40,
        step: 1,
        label: '模糊半徑'
    },
    {
        key: 'titleText',
        type: 'string',
        default: '預設標題',
        label: '自訂標題',
        placeholder: '請輸入標題文字'
    },
    {
        key: 'apiKey',
        type: 'password',
        default: '',
        label: '第三方金鑰',
        notice: '僅儲存於本機瀏覽器。'
    },
    {
        key: 'qualityMode',
        type: 'select',
        default: 'medium',
        label: '渲染畫質',
        options: [
            { value: 'high', label: '標準畫質' },
            { value: 'medium', label: '降畫質' },
            { value: 'low', label: '極速低畫質' }
        ]
    }
];`
            }
        ],
        summary: {
            namespace: 'ctx.ui',
            permission: 'ui:popover',
            constant: 'EXTENSION_PERMISSIONS.UI_POPOVER',
            async: '同步渲染與儲存',
            runtime: 'Trusted 模式',
            since: 'API v1'
        },
        seeAlso: ['ctx.ui.openPopover', 'ctx.ui.getSettings', 'ctx.ui.closePopover']
    },

    /* ======================================================================
       十六、WERP 擴充儲存庫協定
       ====================================================================== */
    {
        id: 'werp-overview',
        category: 'protocols',
        groupId: 'group-werp',
        stability: 'stable',
        title: 'WERP 協定架構與安全規範',
        codeTitle: 'WERP v1.0',
        sidebarLabel: '協定架構與安全',
        sidebarMono: false,
        subtitle: '說明 WERP 靜態儲存庫如何提供擴充程式，以及索引與套件下載的安全限制。',
        status: {
            variant: 'free',
            label: '協定規格',
            permissions: ['HTTPS 強制', 'SHA-256 校驗', 'CORS 跨來源'],
            envs: ['Schema Version 1'],
            apiVersion: 'WERP v1.0'
        },
        overview: [
            'WMCX Extension Repository Protocol 簡稱 WERP，是一套用於發佈、探索、下載及更新 Web mai Chart X 擴充程式的開放式靜態儲存庫協定。',
            '任何開發者皆可透過支援 HTTPS 靜態檔案託管與 CORS 跨來源回應標頭的服務架設獨立儲存庫，無需專用後端伺服器或帳號驗證系統。'
        ],
        notes: [
            '去中心化與靜態託管：僅需提供 JSON 索引文件與 ZIP 套件，可部署於 GitHub Pages、Cloudflare Pages 等靜態託管環境。',
            '同源相對路徑限制：套件路徑 `file` 必須為相對於索引網址的 `.zip` 相對路徑，不得包含 `..` 區段迴退、反斜線、查詢參數、URL 片段或絕對網址，解析後必須為 HTTPS 且與索引網址同源。',
            '資料完整性非安全背書：下載安裝前必經 Web Cryptography 計算 SHA-256 校驗，但 SHA-256 僅能保證傳輸內容一致，不代表程式碼已通過安全審核。',
            '來源隔離保護：已安裝套件會記錄 `sourceRepoUrl` 與 `packageSha256`，檢查更新僅向原始來源查詢，禁止未經同意跨來源以相同 ID 覆蓋。'
        ],
        examples: [
            {
                label: '建議儲存庫目錄結構',
                code: `Repository/
├── index.json
└── Extensions/
    ├── bouncing-pet-1.0.0.zip
    ├── chart-brush-1.0.0.zip
    └── dvd-bounce-1.0.0.zip`
            }
        ],
        summary: {
            namespace: 'WERP v1.0',
            permission: '用戶端於管理視窗授權',
            constant: 'Scripts/core/extensionRepo.js',
            async: 'HTTPS Fetch 與非同步雜湊校驗',
            runtime: 'Schema Version 1',
            since: 'WERP v1.0'
        },
        seeAlso: ['werp-index-spec', 'werp-install-flow', 'guide-manifest']
    },
    {
        id: 'werp-index-spec',
        category: 'protocols',
        groupId: 'group-werp',
        stability: 'stable',
        title: '索引 JSON 規格與錯誤碼',
        codeTitle: 'index.json',
        sidebarLabel: '索引規格與錯誤碼',
        sidebarMono: false,
        subtitle: '查閱儲存庫索引與套件的欄位、版本格式及用戶端錯誤碼。',
        status: {
            variant: 'free',
            label: 'Schema 規格',
            permissions: ['UTF-8 JSON', 'SemVer 2.0.0', '64 字元 SHA-256'],
            envs: ['Schema Version 1'],
            apiVersion: 'WERP v1.0'
        },
        overview: [
            '儲存庫根目錄索引必須為有效的 UTF-8 JSON 物件。用戶端遇到不支援的 `schemaVersion` 時必須立即終止解析並回報版本不相容。'
        ],
        tables: [
            {
                title: '索引根節點欄位定義',
                columns: ['欄位', '型別', '必填', '說明'],
                rows: [
                    ['`schemaVersion`', '`Integer`', '是', '索引協定版本，本版協定必須為整數 `1`'],
                    ['`name`', '`String`', '是', '儲存庫顯示名稱，必須為非空字串'],
                    ['`identifier`', '`String`', '是', '儲存庫宣告識別碼，須符合 `^[a-z0-9]+(?:[.-][a-z0-9]+)*$`'],
                    ['`description`', '`String`', '是', '儲存庫簡介字串，可為空字串'],
                    ['`extensions`', '`Array`', '是', '可供安裝的擴充套件項目陣列']
                ]
            },
            {
                title: 'extensions 陣列項目欄位',
                columns: ['欄位', '型別', '必填', '說明'],
                rows: [
                    ['`id`', '`String`', '是', '擴充唯一識別碼，同一份索引不得重複'],
                    ['`name`', '`String`', '是', '擴充顯示名稱'],
                    ['`version`', '`String`', '是', '須符合 Semantic Versioning 2.0.0 格式'],
                    ['`description`', '`String`', '是', '擴充功能說明'],
                    ['`file`', '`String`', '是', '相對索引網址的 `.zip` 套件路徑'],
                    ['`sha256`', '`String`', '是', '套件原始位元組的 64 字元十六進位 SHA-256 雜湊值']
                ]
            },
            {
                title: '用戶端標準錯誤碼',
                columns: ['錯誤碼', '說明'],
                rows: [
                    ['`REGISTRY_FETCH_FAILED`', '無法取得遠端索引檔案'],
                    ['`REGISTRY_INVALID_JSON`', '索引 JSON 解析失敗'],
                    ['`REGISTRY_UNSUPPORTED_VERSION`', '不支援的協定 Schema Version'],
                    ['`REGISTRY_INVALID_SCHEMA`', '索引根節點或項目欄位不符合規範'],
                    ['`EXTENSION_DUPLICATE_ID`', '同一索引內出現重複擴充識別碼'],
                    ['`EXTENSION_INVALID_PATH`', '套件相對路徑不合法或跨來源'],
                    ['`EXTENSION_DOWNLOAD_FAILED`', 'ZIP 套件檔案下載失敗'],
                    ['`EXTENSION_HASH_MISMATCH`', '計算所得 SHA-256 與索引宣告不一致'],
                    ['`EXTENSION_INVALID_PACKAGE`', '套件 ZIP 或 manifest 格式無效'],
                    ['`EXTENSION_INCOMPATIBLE`', '套件 API 版本與目前用戶端不相容'],
                    ['`EXTENSION_PERMISSION_DENIED`', '使用者拒絕授權安裝所需權限']
                ]
            }
        ],
        examples: [
            {
                label: 'WERP Schema v1 索引範例',
                code: `{
  "schemaVersion": 1,
  "name": "WMCX Example Extensions",
  "identifier": "com.wmcx.extensions",
  "description": "Web mai Chart X 自訂擴充程式集合",
  "extensions": [
    {
      "id": "com.wmcx.bouncing-pet",
      "name": "彈彈桌寵",
      "version": "1.0.0",
      "description": "可自由拖曳的桌面掛件。",
      "file": "Extensions/bouncing-pet-1.0.0.zip",
      "sha256": "ca5a9dee6e0eee384567c82c07b81fa82e07024f0bc6d4797c00c3ff34586136"
    }
  ]
}`
            }
        ],
        summary: {
            namespace: 'WERP v1.0',
            permission: '無',
            constant: 'schemaVersion: 1',
            async: '靜態結構定義',
            runtime: 'index.json',
            since: 'WERP v1.0'
        },
        seeAlso: ['werp-overview', 'werp-install-flow']
    },
    {
        id: 'werp-install-flow',
        category: 'protocols',
        groupId: 'group-werp',
        stability: 'stable',
        title: '來源管理、安裝程序與部署',
        sidebarLabel: '安裝流程與部署指南',
        sidebarMono: false,
        subtitle: '說明如何部署靜態儲存庫，以及管理器如何新增來源、安裝套件與檢查更新。',
        status: {
            variant: 'free',
            label: '操作與部署',
            permissions: ['權限確認強制', '離線快取支援'],
            envs: ['GitHub Pages', 'Cloudflare Pages', '自架靜態伺服器'],
            apiVersion: 'WERP v1.0'
        },
        overview: [
            '在擴充程式管理器的「擴充來源」分頁中，使用者可新增並獨立重新整理多個第三方索引網址。單一來源連線失敗時系統會保留上次有效快取，不影響其他正常來源。'
        ],
        notes: [
            '完整安裝程序：選擇擴充程式、解析同源網址、下載 ZIP、驗證 SHA-256、檢驗 ZIP 結構與 `manifest.json`、檢查相容性、開啟權限清單由使用者確認授權，最後保存至本機 IndexedDB。',
            '更新與異常偵測：若同來源版本高於本機版本，提示可更新的版本；若版本號相同但 SHA-256 不同，系統將標記為套件內容異動而非一般升級。',
            '移除來源不卸載擴充程式：移除已加入的來源網址時，不會自動解除安裝先前自該來源安裝的擴充程式，僅停止後續檢查更新。',
            '來源網址輸入支援簡寫自動補全，可輸入 `owner/reponame`、`owner.github.io/reponame` 或 `github.com/owner/reponame`，系統會自動正規化為對應的 HTTPS `index.json` 網址。',
            '伺服器 CORS 設定：使用自架靜態伺服器託管時，必須包含 `Access-Control-Allow-Origin: *` 回應標頭。'
        ],
        examples: [
            {
                label: '計算 ZIP 檔案 SHA-256 雜湊值指令',
                code: `# Windows PowerShell
Get-FileHash -Path "Extensions\\bouncing-pet-1.0.0.zip" -Algorithm SHA256

# macOS / Linux Bash
sha256sum Extensions/bouncing-pet-1.0.0.zip`
            }
        ],
        summary: {
            namespace: 'WERP v1.0',
            permission: '安裝時向使用者請求授權',
            constant: 'Scripts/core/extensionRepo.js',
            async: '非同步驗證與下載',
            runtime: '擴充管理器介面',
            since: 'WERP v1.0'
        },
        seeAlso: ['werp-overview', 'werp-index-spec', 'guide-packaging']
    },

    /* ======================================================================
       十七、核心系統架構
       ====================================================================== */
    {
        id: 'arch-overview',
        category: 'architecture',
        groupId: 'group-architecture',
        stability: 'stable',
        title: '核心系統生命週期與事件通訊',
        codeTitle: 'AppContext & EventBus',
        sidebarLabel: '生命週期與事件匯流排',
        sidebarMono: false,
        subtitle: '說明主程式的啟動順序，以及 AppContext 如何提供服務、EventBus 如何傳遞事件。',
        status: {
            variant: 'free',
            label: '內部架構參考',
            permissions: ['核心維護參考'],
            envs: ['Pure ESM 原生架構', 'IndexedDB 持久化'],
            apiVersion: 'Core'
        },
        overview: [
            'Web mai Chart X 採用無大型框架的原生 ES Modules 架構，所有模組透過 `Scripts/core/appContext.js` 單例服務容器共享執行期實例與全域狀態，並透過 `Scripts/core/eventBus.js` 進行鬆耦合通訊。',
            '擴充程式不可直接存取 `appContext` 或 `eventBus`，必須經由 `extensionManager` 提供的受限上下文 `ctx` 進行互動。'
        ],
        tables: [
            {
                title: '主程式內部 EventBus 核心事件',
                columns: ['事件常數', '事件名稱', '說明'],
                rows: [
                    ['`EVENTS.APP_READY`', '`app:ready`', '主程式初始化與擴充選單掛載完成'],
                    ['`EVENTS.SETTINGS_CHANGED`', '`settings:changed`', '設定值異動時觸發'],
                    ['`EVENTS.SETTINGS_SAVED`', '`settings:saved`', '使用者設定儲存至持久層'],
                    ['`EVENTS.CANVAS_REDRAW`', '`canvas:redraw`', '請求重新繪製譜面畫布'],
                    ['`EVENTS.CANVAS_RESIZE`', '`canvas:resize`', '視窗尺寸或分割比例調整'],
                    ['`EVENTS.LAYOUT_RESET`', '`layout:reset`', '重設編輯區與畫布分割佈局'],
                    ['`EVENTS.VIEW_MODE_CHANGED`', '`view:mode-changed`', '隱藏編輯器、全螢幕、直橫版面或輔助文字狀態切換'],
                    ['`EVENTS.PROJECT_LOADED`', '`project:loaded`', '專案切換或載入完成'],
                    ['`EVENTS.MAIDATA_CHANGED`', '`maidata:changed`', '譜面標頭與內容異動'],
                    ['`EVENTS.CHART_DECODED`', '`chart:decoded`', '譜面完成解碼或重新解析'],
                    ['`EVENTS.PLAYBACK_STATE_CHANGED`', '`playback:state-changed`', '播放或暫停狀態切換'],
                    ['`EVENTS.PLAYBACK_PENDING_CHANGED`', '`playback:pending-changed`', '同步起播等待狀態變更，僅供內部使用'],
                    ['`EVENTS.PLAYBACK_SEEK`', '`playback:seek`', '時間軸跳轉至特定秒數'],
                    ['`EVENTS.RENDER_OVERLAY_AUTO_DISABLED`', '`render-overlay:auto-disabled`', '疊加圖層因連續超時自動停用，僅供內部通知'],
                    ['`EVENTS.EXTENSION_*`', '`extension:*`', '擴充程式註冊、啟用、停用、錯誤與選單更新生命週期事件'],
                    ['`EVENTS.DATA_CLEARING`', '`data:clearing`', '清除全站資料前派發的清理通知']
                ]
            }
        ],
        notes: [
            '啟動流程由 `Scripts/main.js` 驅動：先呼叫 `initServiceWorker()` 並等待 `i18nReady`，再委派 `Scripts/core/init.js` 的 `runInitModal()` 平行初始化專案與設定、背景載入圖片與音效及建立三大渲染器；完成後經 `onInitFinished` 交回 `main.js` 依 `isDatabaseEmpty` 決定是否顯示歡迎導覽、派發 `app:ready` 並啟用擴充程式；譜面背景解析則由 `main.js` 透過 `decodeWorkerManager` 呼叫。',
            'Pure ESM 相對引用與分層規則：專案內相對路徑 `import` 須包含明確副檔名 `.js`、`.mjs`、`.cjs` 或 `.json`，並由 `npm run check` 驗證語法、副檔名、五語系同步、Service Worker 雙層守衛以及 `Scripts/engine/` 與 `Scripts/render/` 的相依隔離。',
            'Service Worker 靜默首次安裝規範：初次訪問的使用者在背景快取完成前，不可彈出更新通知視窗。'
        ],
        summary: {
            namespace: 'Core Infrastructure',
            permission: '內部模組',
            constant: 'Scripts/core/appContext.js',
            async: '事件驅動與 Worker 解析',
            runtime: 'Browser ESM',
            since: 'Core'
        },
        seeAlso: ['arch-modules', 'arch-renderer-audio', 'events-list']
    },
    {
        id: 'arch-modules',
        category: 'architecture',
        groupId: 'group-architecture',
        stability: 'stable',
        title: '專案模組與目錄職責手冊',
        sidebarLabel: '模組職責索引',
        sidebarMono: false,
        subtitle: '依目錄查找核心模組、編輯功能、對話框、雲端服務與語言模組。',
        status: {
            variant: 'free',
            label: '程式碼索引',
            permissions: ['核心維護參考'],
            envs: ['Scripts/core', 'Scripts/features', 'Scripts/modals', 'Scripts/engine', 'Scripts/render', 'Scripts/workers', 'Scripts/services', 'Scripts/sync'],
            apiVersion: 'Core'
        },
        overview: [
            '下表依目錄列出主要模組、檔案位置與用途。'
        ],
        tables: [
            {
                title: '擴充與基礎核心模組',
                columns: ['模組路徑', '職責說明', '關鍵匯出項目'],
                rows: [
                    ['`Scripts/core/extensionManager.js`', '擴充程式生命週期、權限門面與資源回收管理器', '`EXTENSION_API_VERSION`、`EXTENSION_PERMISSIONS`、`extensionManager`'],
                    ['`Scripts/core/extensionLoader.js`', '解析、驗證與動態載入第三方 `.zip` 擴充套件', '`parseExtensionZip()`、`installExtensionPackage()`、`loadStoredExtensions()`'],
                    ['`Scripts/core/extensionRepo.js`', 'WERP 擴充來源管理、索引驗證與下載校驗', '儲存庫索引讀取與安全檢查 API'],
                    ['`Scripts/core/extensionOverrideRegistry.js`', '管理設定、圖片與音效的非破壞性層疊覆寫與還原', '`extensionOverrideRegistry`'],
                    ['`Scripts/core/renderOverlayRegistry.js`', '網站共用的疊加圖層註冊表單例接線層，包裝獨立核心類別並轉發自動停用事件', '`renderOverlayRegistry`'],
                    ['`Scripts/core/videoFrameDecoder.js`', '受控的逐幀影片解碼器封裝與循序影格讀取管理', '`createVideoFrameDecoder()`'],
                    ['`Scripts/core/commandRegistry.js`', '統一指令註冊與派發中心', '`commandRegistry`'],
                    ['`Scripts/core/playbackEngine.js`', '播放器狀態機、播放與倒數計時驅動', '`PlaybackEngine`'],
                    ['`Scripts/core/decodeWorkerManager.js`', '背景非同步譜面解析與同步降級', '`decodeWorkerManager`'],
                    ['`Scripts/core/swManager.js`', 'Service Worker 註冊、首次安裝靜默快取守衛與更新膠囊控制', '`initServiceWorker()`、`mockSwUpdateFlow()`'],
                    ['`Scripts/core/featureFlags.js`', '實驗性功能旗標註冊表與啟用狀態管理', '`FEATURE_FLAGS`、`isFeatureEnabled()`'],
                    ['`Scripts/core/simplayCheckController.js`', '模擬遊玩檢查模式切換與狀態同步', '`SimPlayCheckController`'],
                    ['`Scripts/core/impossibleDetector.js` 與 `impossibleCheckController.js`', '不可行譜面配置偵測演算法與介面控制器', '不可行判定檢查 API']
                ]
            },
            {
                title: '特色功能、彈窗與服務模組',
                columns: ['目錄或檔案', '職責說明'],
                rows: [
                    ['`Scripts/features/extensionMenu.js`', '頂欄拼圖擴充選單渲染與浮動元件建立'],
                    ['`Scripts/features/extensionPopover.js`', '沿用 `popupWindow` 的擴充宣告式設定面板與隔離儲存'],
                    ['`Scripts/features/visualEditor.js`', '視覺化音符編輯器畫布互動與捲動控制'],
                    ['`Scripts/features/videoRender.js`', '結合音訊與畫布逐幀錄製匯出譜面預覽影片'],
                    ['`Scripts/features/secondaryWindow.js`', '外接視窗雙螢幕畫布預覽與同步管理'],
                    ['`Scripts/modals/extensionManagerModal.js`', '擴充程式管理視窗，包含已安裝與擴充來源分頁'],
                    ['`Scripts/engine/`', '無 DOM 相依之譜面解碼、時間軸與模擬判定引擎，統一出口為 `Scripts/engine/index.js`'],
                    ['`Scripts/render/`', '獨立純 ESM 圓盤渲染套件，包含 `index.js`、`simaiRenderer.js` 與 `overlayRegistry.js` 等核心模組'],
                    ['`Scripts/workers/`', '背景 Web Worker 模組，包含 `decodeWorker.js` 譜面解析與 `impossibleWorker.js` 不可行譜面檢測'],
                    ['`Scripts/services/`', '處理 Google Drive OAuth2 授權與專案雲端同步備份'],
                    ['`Scripts/sync/`', '近場區網 WebRTC 配對信令、譜面與音源分塊傳輸及多端同步起播'],
                    ['`signaling/`', '無伺服器邊緣閘道與單房有狀態實例參考實作'],
                    ['`Scripts/i18n.js` 與 `locales/`', 'BCP 47 系統語言偵測與繁中、簡中、英、日、韓熱切換']
                ]
            }
        ],
        summary: {
            namespace: 'Directory Map',
            permission: '內部模組',
            constant: 'Scripts/',
            async: '模組化 ESM',
            runtime: 'Browser ESM',
            since: 'Core'
        },
        seeAlso: ['arch-overview', 'arch-renderer-audio', 'pair-signaling-overview', 'guide-overview']
    },
    {
        id: 'arch-renderer-audio',
        category: 'architecture',
        groupId: 'group-architecture',
        stability: 'stable',
        title: '渲染與音訊運算引擎機制',
        codeTitle: 'SimaiRenderer & AudioManager',
        sidebarLabel: '渲染與音訊引擎',
        sidebarMono: false,
        subtitle: '說明雙畫布的繪製順序、離屏快取，以及 Web Audio 如何分別控制各類判定音效的音量。',
        status: {
            variant: 'caution',
            label: '效能注意事項',
            permissions: ['核心維護參考'],
            envs: ['HTML5 Canvas 2D', 'Web Audio API'],
            apiVersion: 'Core'
        },
        overview: [
            '核心圓盤渲染器 `SimaiRenderer` 已獨立於 `Scripts/render/simaiRenderer.js` 並由 `Scripts/render/index.js` 統一匯出；`Scripts/renderer.js` 負責主編輯器相容包裝以及視覺化編輯渲染器 `SimaiVisualEditor` 與時間軸預覽縮圖渲染器 `SimaiPreviewRenderer`；音訊播放與混音則由 `Scripts/audioManager.js` 基於 Web Audio API 驅動。'
        ],
        callouts: [
            {
                variant: 'warning',
                title: '核心開發注意事項',
                items: [
                    'Slide spacing 快取同步：更動 `notebasesize` 或外觀設定時，必須清除或更新 Slide 線段快取，否則箭頭間距不會反映新尺寸。',
                    '離屏音訊波形快取：`SimaiPreviewRenderer` 的 PCM 波形振幅採用離屏畫布快取，初次載入音訊時繪製一次，切勿在每幀 60fps 渲染迴圈重複解算波形。',
                    '分流音量倍率控制：判定打擊音效必須透過 `settings` 取得全域主音量、BGM 音量、SE 主音量與各別音效倍率並套用 GainNode，不可繞過音量分流。',
                    '影片渲染與 Mediabunny 文件查閱：處理 `videoRender.js` 影片匯出問題時，禁止直接讀取龐大的 `Scripts/mediabunny.cjs` 打包檔，應優先查閱官方 API 文件。'
                ]
            }
        ],
        notes: [
            '主渲染管線執行順序：清除畫布、煙火特效、外框輪廓、感應區、中央顯示、Slide 軌跡與滑星、Slide 判定特效、Tap 與 Hold 導引弧與 Each 線、Tap 與 Hold 音符、Touch 音符、打擊特效與非 Slide 判定特效、圓外黑色遮罩、虛擬手指、周邊輔助文字與介面；背景影片不在 `SimaiRenderer.drawFrame` 內繪製。',
            '擴充程式可透過 `ctx.render.registerOverlay` 的 `phase` 參數精確安插在各繪製階段之間，並藉由 `ctx.assets` 替換渲染貼圖與音訊緩衝。'
        ],
        summary: {
            namespace: 'Renderer & Audio',
            permission: '內部核心引擎',
            constant: 'Scripts/render/simaiRenderer.js, renderer.js & audioManager.js',
            async: 'requestAnimationFrame 與 Web Audio',
            runtime: 'Browser',
            since: 'Core'
        },
        seeAlso: ['ctx.render.registerOverlay', 'ctx.assets.overrideImage', 'arch-overview']
    },
    {
        id: 'pair-signaling-overview',
        category: 'protocols',
        groupId: 'group-pair-sync',
        stability: 'stable',
        title: '近場配對信令架構與邊界',
        codeTitle: 'roomProtocol: 1',
        sidebarLabel: '配對信令架構與邊界',
        sidebarMono: false,
        subtitle: '說明近場區網同播配對的定位、v1 不提供 TURN 能力的邊界，以及契約與實作的切分原則。',
        status: {
            variant: 'free',
            label: '協定規格',
            permissions: ['HTTPS 與 WSS', 'v1 不提供 TURN 能力', '低額度消耗'],
            envs: ['roomProtocol: 1'],
            apiVersion: 'v1'
        },
        overview: [
            '近場配對信令協定 v1 專為同一區域網路內的編輯器與遊玩端同步播放配對設計，以最低信令請求量與訊息數協助裝置完成 WebRTC 初始交握並建立點對點資料通道。',
            '本協定僅約束 Web mai Chart X 客戶端實際依賴的對外介面契約，不綁定第三方自架後端的程式語言、框架、狀態儲存方式或部署架構。'
        ],
        callouts: [
            {
                variant: 'warning',
                title: 'v1 能力邊界與網路前提',
                items: [
                    'v1 不提供 TURN 能力，不中繼任何媒體或資料封包。',
                    '不支援 Trickle ICE，僅透過單次完整 SDP 交換建立連線，客戶端 ICE 收集等待上限為 `1200` 毫秒。',
                    '不保證跨對稱 NAT 或行動網路直連；即使處於同一無線區域網路，若路由器啟用 AP 隔離、防火牆阻擋 UDP 或受限於瀏覽器 mDNS 隱私規則，仍可能無法建立直連。',
                    '信令伺服器不提供房間列表、帳號驗證，也不轉發譜面、音源或播放控制封包。'
                ]
            }
        ],
        notes: [
            '對外契約與實作自由切分：第三方自架伺服器必須相容端點路徑、雙向 JSON 訊息格式、交握順序、6 位數房號格式、錯誤碼與 WebSocket 關閉原因字串；其餘後端語言、儲存結構、房號產生演算法、逾時清理排程與限流機制皆可自由實作。',
            '低額度消耗原則：建立房間僅需 `1` 次 WebSocket 升級，每位接收端加入僅需 `1` 次升級；不輪詢、不串流候選位址，完成交握即關閉信令連線。後續重構客戶端連線機制時仍須維持此消耗基準。',
            'P2P 交接邊界：WebRTC 資料通道固定由接收端以名稱 `wmcx-sync` 建立，通道開啟後發起端送出 `connected` 通知信令伺服器關閉接收端連線；之後的譜面、音源與同步起播控制皆走點對點通道，不受配對信令關閉影響。',
            '官方參考實作：主專案 `signaling/worker.mjs` 與 `signaling/syncRoom.mjs` 採無伺服器邊緣運算閘道搭配單房有狀態實例架構，實際部署於 Cloudflare Workers 與 Durable Objects，透過休眠式 WebSocket 附著狀態與單一到期排程計時器壓低額度消耗。'
        ],
        summary: {
            namespace: 'Pair Signaling v1',
            permission: 'Origin 白名單與限流',
            constant: 'Scripts/sync/roomSync.js',
            async: 'WSS 單次 SDP 交握',
            runtime: 'roomProtocol: 1',
            since: 'v1'
        },
        seeAlso: ['pair-signaling-protocol', 'arch-modules', 'arch-overview']
    },
    {
        id: 'pair-signaling-protocol',
        category: 'protocols',
        groupId: 'group-pair-sync',
        stability: 'stable',
        title: '配對端點、訊息格式與錯誤碼',
        codeTitle: '/api/room/*',
        sidebarLabel: '端點、訊息與錯誤碼',
        sidebarMono: false,
        subtitle: '查閱第三方自架配對伺服器必須相容的 HTTP 與 WSS 端點、JSON 訊息、關閉原因與錯誤碼。',
        status: {
            variant: 'free',
            label: '對外契約',
            permissions: ['UTF-8 JSON', '6 位數房號', '關閉碼 1008 拒絕'],
            envs: ['roomProtocol: 1'],
            apiVersion: 'v1'
        },
        overview: [
            '客戶端透過 `new URL(\'api/room/\' + path, pairServerUrl + \'/\')` 組合信令網址，因此配對伺服器可部署於網域根路徑或任意子路徑前綴下。',
            '瀏覽器 WebSocket API 無法讀取握手失敗回應本文，因此業務錯誤必須先完成 `101 Switching Protocols` 升級，送出 `{ "type": "error", "code": "..." }` 後再以關閉碼 `1008` 與相同錯誤碼作為 `reason` 斷線。'
        ],
        tables: [
            {
                title: '端點與升級契約',
                columns: ['方法與路徑', '升級要求', '預期行為'],
                rows: [
                    ['`GET /` 或 `GET /health`', '無', '回傳 HTTP `200` JSON，建議包含 `service`、`status` 與 `roomProtocol: 1`'],
                    ['`GET /api/room/create`', '必須為 WebSocket 升級', '發起端建立房間，成功回傳 `created`；非升級請求回傳 `426`'],
                    ['`GET /api/room/join/{code}`', '必須為 WebSocket 升級', '`{code}` 須符合 `^\\d{6}$`，成功回傳 `joined` 或升級後送出錯誤；非升級請求回傳 `426`'],
                    ['其他路徑', '無', '回傳 HTTP `404`']
                ]
            },
            {
                title: '雙向 JSON 訊息契約',
                columns: ['方向', 'type', '欄位與規則'],
                rows: [
                    ['伺服器至發起端', '`created`', '`code`、`expiresAt`、`occupied`、`connected`；房號建立完成後立即送出'],
                    ['伺服器至發起端', '`occupancy`', '`occupied`、`connected`；人數異動時推送，數量含發起端本身'],
                    ['伺服器至發起端', '`offer`', '`memberId`、`sdp`；`memberId` 須由伺服器依來源連線指派'],
                    ['伺服器至接收端', '`joined`', '`memberId`、`pairUntil`；成功保留席位時立即送出'],
                    ['伺服器至接收端', '`answer`', '`memberId`、`sdp`；轉發發起端針對該成員的回應'],
                    ['伺服器至客戶端', '`error`', '`code`；拒絕連線或訊號無效時送出'],
                    ['接收端至伺服器', '`offer`', '`sdp`；僅在 `joined` 狀態轉發，忽略客戶端自填的 `memberId`'],
                    ['發起端至伺服器', '`answer`', '`memberId`、`sdp`；僅在 `offered` 狀態轉發並轉為 `answered`'],
                    ['發起端至伺服器', '`connected`', '`memberId`；僅在 `answered` 狀態標記完成並關閉接收端信令連線'],
                    ['發起端至伺服器', '`release`', '`memberId`；釋放席位並更新佔用人數']
                ]
            },
            {
                title: 'WebSocket 關閉原因契約',
                columns: ['reason 字串', '關閉碼', '語意與客戶端行為'],
                rows: [
                    ['`paired`', '`1000`', '發起端確認 `connected` 後關閉接收端連線；接收端保留已建立的 P2P 連線'],
                    ['`signalingComplete`', '`1000`', '加入視窗到期且無進行中席位時關閉發起端連線；已有成員直連則保留 P2P，否則提示已截止加入'],
                    ['`hostLeft`', '`1000`', '發起端於配對期間離線時關閉未完成配對的接收端連線'],
                    ['`slotReleased`', '`1000`', '發起端送出 `release` 後關閉對應接收端殘留的信令連線'],
                    ['`pairingFinished`', '`1000`', '發起端手動結束配對時由客戶端關閉信令連線']
                ]
            },
            {
                title: '標準錯誤碼與拒絕原因',
                columns: ['錯誤碼', '說明'],
                rows: [
                    ['`roomFull`', '房間接收端人數已達上限'],
                    ['`joinClosed`', '房間已超過加入視窗期限'],
                    ['`roomUnavailable`', '房號不存在、發起端已離線或建立碰撞重試失敗'],
                    ['`pairExpired`', '單一席位超過配對視窗仍未完成交握'],
                    ['`rateLimited`', '觸發來源 IP 或房號維度速率限制'],
                    ['`invalidSignal`', '訊息非合法 JSON、格式不符或超出大小上限']
                ]
            }
        ],
        notes: [
            '安全與預設參數建議：正式部署必須驗證 `Origin` 標頭，未設定白名單時應預設回傳 HTTP `403`；建議實施來源 IP 與房號加來源 IP 雙層限流。',
            '官方參考實作預設上限：單房最多 `3` 名接收端、加入視窗 `90` 秒、單席配對視窗 `30` 秒、單則訊號上限 `32768` 字元。',
            '客戶端遇到未列於標準表的錯誤碼時，會統一退回顯示 `roomUnavailable`。'
        ],
        summary: {
            namespace: 'Pair Signaling API',
            permission: 'Origin 白名單與雙層限流',
            constant: 'signaling/syncRoom.mjs',
            async: 'WSS UTF-8 JSON',
            runtime: 'roomProtocol: 1',
            since: 'v1'
        },
        seeAlso: ['pair-signaling-overview', 'arch-modules', 'arch-overview']
    },

    /* ======================================================================
       四、Simai 語法指南
       ====================================================================== */
    {
        id: 'simai-general-overview',
        category: 'simai-syntax',
        groupId: 'group-simai-general',
        stability: 'stable',
        title: '鍵位編號與 maidata.txt 欄位',
        sidebarLabel: '鍵位編號與欄位',
        sidebarMono: false,
        subtitle: '外圈按鍵 1–8、內圈 TOUCH 感應區，以及 maidata.txt 欄位。〔標準 simai；wmcx_ 開頭為 WMCX 欄位〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            'simai 以純文字記述 maimai 譜面，存放在 maidata.txt 的 `inote_1` 至 `inote_7` 欄位。',
            'maidata.txt 每個欄位以 `&鍵名=值` 開頭。值裡的 `=` 會保留，鍵名與值兩端的空白會去除。'
        ],
        tables: [
            {
                title: '鍵位編號',
                columns: ['區域', '編號', '說明'],
                rows: [
                    ['外圈按鍵', '`1` 至 `8`', '右上角為 `1`，順時針編號；TAP、HOLD、SLIDE 起終點共用'],
                    ['內圈 Touch', '`A1` 至 `A8`、`B1` 至 `B8`、`D1` 至 `D8`、`E1` 至 `E8`', '內圈四組感應區'],
                    ['中央 Touch', '`C`', '`C1` 至 `C8` 也可，`C1`、`C2` 視為 `C`']
                ]
            },
            {
                title: 'maidata.txt 欄位',
                columns: ['鍵名', '用途', '備註'],
                rows: [
                    ['`title`', '曲目標題', '專案清單與影片資訊顯示'],
                    ['`artist`', '作曲與演出者', '—'],
                    ['`des`、`des_1` 至 `des_7`', '譜師名稱', '`des` 為預設，各難度可覆寫'],
                    ['`lv_1` 至 `lv_7`', '難度等級', '1 至 7 難度'],
                    ['`inote_1` 至 `inote_7`', '各難度 simai 譜面', '—'],
                    ['`first`', '譜面起始偏移', '秒；正值表示音符相對音訊延後'],
                    ['`wholebpm`', '全曲代表 BPM', '編輯器補全參考'],
                    ['`wmcx_type_1` 至 `wmcx_type_6`', '譜面類型', '`dx` 或 `std`'],
                    ['`wmcx_chart_prop_7`', '宴譜屬性標籤', '文字字串'],
                    ['自訂鍵名', '自訂欄位', '原樣保留']
                ]
            }
        ],
        examplesTitle: '鍵位圓環示意與檔案結構範例',
        examples: [
            {
                label: '外圈鍵位',
                code: `    8  1
  7      2
  6      3
    5  4`
            },
            {
                label: 'maidata.txt',
                code: `&title=Sample Track
&artist=Composer
&des=Mapper
&first=1.25
&wholebpm=150
&lv_5=13
&wmcx_type_5=dx
&inote_5=
(150){4}
1,2,3,4,
E`
            }
        ],
        notes: [
            'BREAK 旗標 `b` 寫在各音符章節，沒有獨立頁面。',
            '格式化會分別排版各 `inote_` 區塊，自訂欄位保留。',
            '`first` 只影響音訊對齊，不影響拍數計算。'
        ],
        seeAlso: ['simai-general-timing', 'simai-tap', 'simai-touch']
    },
    {
        id: 'simai-general-timing',
        category: 'simai-syntax',
        groupId: 'group-simai-general',
        stability: 'stable',
        title: '逗號、BPM 與分音',
        sidebarLabel: '逗號、BPM 與分音',
        sidebarMono: false,
        subtitle: '以拍為單位的時間軸，以及 `(BPM)` 與 `{分音}` 的設定方式。〔標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '以拍為時間單位。逗號分隔時間點，每個逗號推進一個音符長度；逗號前為該時間點的音符，沒有音符時為空拍。',
            '一個逗號的長度由 BPM（每分鐘拍數，以四分音符為一拍）與分音（一個逗號的音符長度）決定。預設 BPM 60、`{4}`，此時一個逗號為一拍、恰好 1 秒。'
        ],
        tables: [
            {
                title: '標籤',
                columns: ['寫法', '意義', '預設'],
                rows: [
                    ['`(BPM)`', '每分鐘的拍數（四分音符為一拍），可用小數', '`60`'],
                    ['`{分音}`', '一個逗號的音符長度', '`4`'],
                    ['`{#秒數}`', '一個逗號固定為指定秒數', '—'],
                    ['`E`', '譜面結尾', '—']
                ]
            }
        ],
        examplesTitle: '範例',
        examples: [
            {
                label: '拍數計算',
                code: `(120){4}1,1,1,1,   每拍一顆，共 4 拍
(120){8}1,1,1,1,   每半拍一顆，共 2 拍
(120){4}1,,,1,,,   第 1 拍與第 5 拍各一顆`
            },
            {
                label: '中途變更',
                code: `(140){4}
1,2,3,4,           四分音符，共 4 拍
{8}1,2,3,4,5,6,7,8, 八分音符，共 4 拍
(160){4}
1,2,3,4,
E`
            },
            {
                label: '註解與結尾',
                code: `|| 單行註解
|* 多行註解 *|
1,2,3,4,E`
            }
        ],
        notes: [
            '每逗號秒數 = 240 ÷ BPM ÷ 分音。',
            '`(BPM)` 與 `{分音}` 寫在逗號區段開頭，不能寫在音符之後；譜面中途可重新設定。',
            '換行與空白不影響解析。',
            '註解 `||`、`|* ... *|` 為 WMCX／Majdata 寫法，非標準 simai；`/* ... */` 不是註解。',
            'HOLD、SLIDE 的長度 `[分音:倍數]` 使用同一套分音。'
        ],
        seeAlso: ['simai-general-overview', 'simai-tap', 'simai-alpha-tags']
    },
    {
        id: 'simai-tap',
        category: 'simai-syntax',
        groupId: 'group-simai-standard',
        stability: 'stable',
        title: 'TAP 音符',
        sidebarLabel: 'TAP 音符',
        sidebarMono: false,
        subtitle: '外圈按鍵編號即 TAP；`b` 為 BREAK。〔標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '寫外圈按鍵編號 `1` 至 `8` 即為 TAP。逗號之間沒有音符時為空拍。',
            '編號後加 `b` 為 BREAK TAP，計入 Break 物量。'
        ],
        examplesTitle: '範例',
        examples: [
            {
                label: '寫法',
                code: `在 1 號鍵放置普通 TAP ... 1,
在 5 號鍵放置普通 TAP ... 5,
休止一拍不放音符 ... ,
在 1 號鍵放置 BREAK TAP ... 1b,`
            },
            {
                label: '空拍',
                code: `(140){4}
1,2,3,4,
5,,6b,,
E`
            }
        ],
        notes: [
            '星星外觀加 `$`，EX 保護判定加 `x`，見〈特殊語法〉與〈EACH 與 EX〉。',
            '換行與空白不影響解析。'
        ],
        seeAlso: ['simai-general-timing', 'simai-hold', 'simai-each-and-ex']
    },
    {
        id: 'simai-hold',
        category: 'simai-syntax',
        groupId: 'group-simai-standard',
        stability: 'stable',
        title: 'HOLD',
        sidebarLabel: 'HOLD',
        sidebarMono: false,
        subtitle: '按鍵編號加 `h[長度]`；長度以分音或秒數指定。〔標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '格式為編號加 `h` 加長度，例如 `5h[2:1]` 為 5 號鍵按住二分音符（2 拍）。',
            'BREAK HOLD 加 `b`，寫在 `h` 前後皆可：`5bh[2:1]`、`5hb[2:1]`。'
        ],
        tables: [
            {
                title: '長度格式',
                columns: ['格式', '意義', '限制'],
                rows: [
                    ['`[t:b]`', '分音 `t` 的 `b` 倍，以當前 BPM 計算', '`t` 須為正數'],
                    ['`[bpm#t:b]`', '同上，改以指定 BPM 計算', '`bpm` 須大於 `0`'],
                    ['`[bpm#s]`', '指定秒數（BPM 仍須大於 0）', '`bpm` 須大於 `0`'],
                    ['`[#s]`', '指定秒數', '`s` 為非負數'],
                    ['省略 `[...]`', '極短 HOLD', '0.0001 秒']
                ]
            }
        ],
        examplesTitle: 'HOLD 情境範例',
        examples: [
            {
                label: '寫法',
                code: `5 號鍵 HOLD，二分音符（2 拍） ... 5h[2:1],
在 4 號鍵直接按住 5.678 秒 ... 4h[#5.678],
以 BPM 150 計算二分音符 ... 4h[150#2:1],
在 5 號鍵放置 BREAK HOLD ... 5hb[2:1], 或 5bh[2:1],
省略時長的極短 HOLD ... 3h,`
            }
        ],
        notes: [
            '長度不能只寫數字，`[98]` 會出錯；秒數要寫 `[#98]`。',
            'HOLD 與 SLIDE 同時出現時用 `/` 同時押：`1h[4:1]/1-5[4:1]`。'
        ],
        seeAlso: ['simai-tap', 'simai-slide-basics', 'simai-touch']
    },
    {
        id: 'simai-slide-basics',
        category: 'simai-syntax',
        groupId: 'group-simai-standard',
        stability: 'stable',
        title: 'SLIDE 軌跡',
        sidebarLabel: 'SLIDE 軌跡',
        sidebarMono: false,
        subtitle: '起點、軌跡符號、終點、長度；13 種軌跡與起終點限制。〔標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '格式為起點加軌跡符號加終點加長度，例如 `1-5[4:1]`。星頭出現後預設等待 1 拍再開始移動。',
            '起終點不符下表條件時，該 SLIDE 會被標記為非法路徑。'
        ],
        tables: [
            {
                title: '軌跡符號',
                columns: ['符號', '形狀', '起終點限制', '範例'],
                rows: [
                    ['`-`', '直線', '不可同點或相鄰鍵，順逆距離需為 2 至 4 格', '`1-5[4:1]`'],
                    ['`^`', '短弧', '不可同點或正對面，自動取較短弧線', '`1^3[4:1]`'],
                    ['`>`', '弧線', '任意起終點皆合法含同點；起點 `3` 至 `6` 為逆時針，其餘為順時針', '`1>5[4:1]`'],
                    ['`<`', '反向弧線', '任意起終點皆合法含同點；方向與 `>` 相反', '`1<5[4:1]`'],
                    ['`v`', '經圓心折線', '不可同點或正對面', '`1v4[4:1]`'],
                    ['`V`', '經中繼點折線', '格式為起點加 `V`、中繼點與終點；中繼點與起點相距 2 格，終點與中繼點依方向需相距 2 至 5 格或 3 至 6 格且不與起點重疊', '`1V35[4:1]`'],
                    ['`p`', '逆時針內繞曲線', '任意起終點皆合法', '`1p5[4:1]`'],
                    ['`q`', '順時針內繞曲線', '任意起終點皆合法', '`1q5[4:1]`'],
                    ['`pp`', '逆時針大迴圈曲線', '任意起終點皆合法', '`1pp5[4:1]`'],
                    ['`qq`', '順時針大迴圈曲線', '任意起終點皆合法', '`1qq5[4:1]`'],
                    ['`s`', '閃電左折', '終點須在起點正對面，相距 4 格', '`1s5[4:1]`'],
                    ['`z`', '閃電右折', '終點須在起點正對面，相距 4 格', '`1z5[4:1]`'],
                    ['`w`', 'Wifi 扇形展開', '終點須在起點正對面，相距 4 格', '`1w5[4:1]`']
                ]
            },
            {
                title: '等待與移動時間',
                columns: ['類型', '格式', '說明'],
                rows: [
                    ['等待 1 拍（預設）', '`[t:b]`、`[bpm#t:b]`、`[bpm#s]`、`[#s]`', '`[...]` 為移動時間，格式同 HOLD 長度；不能只寫數字'],
                    ['自訂等待時間', '`[delay##t:b]`、`[delay##bpm#t:b]`、`[delay##bpm#s]`、`[delay##s]`', '`##` 前為等待秒數，後為移動時間，可直接寫秒數']
                ]
            }
        ],
        examplesTitle: 'SLIDE 基礎情境範例',
        examples: [
            {
                label: '寫法',
                code: `1 直線滑至 4，移動八分音符 × 3（1.5 拍） ... 1-4[8:3],
以 BPM 160 計算追蹤時間 ... 1-4[160#8:3],
以 BPM 160 計算 1 拍待機，追蹤時間 2 秒 ... 1-4[160#2],
等待 3 秒，再以 1.5 秒追蹤 ... 1-4[3##1.5],
等待 3 秒，移動八分音符 × 3 ... 1-4[3##8:3],
等待 3 秒，以 BPM 160 計算移動時間 ... 1-4[3##160#8:3],
僅將星頭設為 BREAK ... 1b-5[4:1],
僅將軌身設為 BREAK ... 1-5[4:1]b,
星頭與軌身皆設為 BREAK ... 1b-5[4:1]b,`
            }
        ],
        notes: [
            '星頭旗標 `b`、`m`、`x`、`@`、`?`、`!` 寫在軌跡符號之前。',
            '軌身 `b`、`m` 寫在 `[...]` 之後；寫在符號與終點之間（`1-b5[4:1]`）會警告。'
        ],
        seeAlso: ['simai-slide-advanced', 'simai-hold', 'simai-other-notations']
    },
    {
        id: 'simai-slide-advanced',
        category: 'simai-syntax',
        groupId: 'group-simai-standard',
        stability: 'stable',
        title: 'SLIDE 多分支與串接',
        sidebarLabel: 'SLIDE 多分支與串接',
        sidebarMono: false,
        subtitle: '`*` 分支共用星頭；多段軌跡連寫為串接。〔標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '`*` 連接共用同一星頭的分支，分支起點可省略。每條分支各自寫 `[...]` 長度。',
            '串接為同一分支連寫多段軌跡。只在最後寫一組 `[...]` 時為總移動時間；各段都寫時加總，等待時間以第一段為準，各段依路徑長度比例分配。'
        ],
        examplesTitle: '多分支與串接情境範例',
        examples: [
            {
                label: '寫法',
                code: `同一星頭分出兩條軌道 ... 1-4[4:3]*-6[8:5],
明確寫出第二分支起點 ... 1-4[4:3]*1-6[8:5],
各分支獨立指定軌身 BREAK ... 1-4[4:3]b*-6[8:5],
連續多段串接共用總時長 ... 1-4q7-2[1:2],
連續多段串接分段指定時長 ... 1-4[2:1]q7[2:1]-2[1:1],
整條串接軌道設為 BREAK ... 1-4q7-2[1:2]b,`
            }
        ],
        notes: [
            '串接的軌身 BREAK 寫在最後一個 `]` 之後，中間段落單獨寫不生效。',
            '多分支同位置不算重疊。'
        ],
        seeAlso: ['simai-slide-basics', 'simai-other-notations', 'simai-alpha-notes']
    },
    {
        id: 'simai-touch',
        category: 'simai-syntax',
        groupId: 'group-simai-standard',
        stability: 'stable',
        title: 'TOUCH 與 TOUCH HOLD',
        sidebarLabel: 'TOUCH 與 TOUCH HOLD',
        sidebarMono: false,
        subtitle: '感應區編號即 TOUCH；`f` 煙火、`b` Break。〔標準 simai；Break Touch 為非標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '感應區為 `A1`–`A8`、`B1`–`B8`、`D1`–`D8`、`E1`–`E8` 與中央 `C`（`C1`、`C2` 視為 `C`）。',
            'TOUCH HOLD 為感應區編號加 `h[長度]`，長度格式同 HOLD。煙火旗標 `f` 只用於 TOUCH 類，`h`、`f` 順序不限。',
            '加 `b` 為 Break Touch，計入 Break 物量。'
        ],
        examplesTitle: 'TOUCH 與特效情境範例',
        examples: [
            {
                label: '寫法',
                code: `在 B1 放置普通 TOUCH ... B1,
在中央放置 TOUCH ... C, 或 C1, 或 C2,
在中央放置 TOUCH HOLD ... Ch[4:3],
在 B7 放置煙火 TOUCH ... B7f,
在中央放置煙火 TOUCH HOLD ... Chf[1:2], 或 Cfh[1:2],
放置 Break Touch 與 Break Touch Hold ... A1b, Chb[4:1],`
            }
        ],
        notes: [
            '`f` 重複寫只生效一次，並發出警告。',
            'TOUCH 不能加 EX 旗標 `x`（視覺編輯器會擋）。'
        ],
        seeAlso: ['simai-hold', 'simai-each-and-ex', 'simai-alpha-notes']
    },
    {
        id: 'simai-each-and-ex',
        category: 'simai-syntax',
        groupId: 'group-simai-standard',
        stability: 'stable',
        title: 'EACH 與 EX',
        sidebarLabel: 'EACH 與 EX',
        sidebarMono: false,
        subtitle: '`/` 連接同時出現的音符（雙押）；`x` 為 EX 保護判定。〔標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '同一時間點的音符以 `/` 連接，可混搭 TAP、HOLD、SLIDE、TOUCH。',
            '`x` 適用於 TAP、HOLD、SLIDE 星頭，與 `b`、`h` 順序不限；SLIDE 只作用於星頭。'
        ],
        examplesTitle: '同時押與 EX 情境範例',
        examples: [
            {
                label: '寫法',
                code: `1 號 TAP 與 8 號 HOLD 同時押 ... 1/8h[2:1],
三顆音符同時押 ... 3/A3/E7,
雙普通 TAP 省略斜線簡寫 ... 12, 或 38,
1 號 EX TAP ... 1x,
3 號 EX HOLD ... 3hx[4:1], 或 3xh[4:1],
5 號 EX BREAK TAP ... 5bx, 或 5xb,
7 號 EX BREAK HOLD ... 7bxh[4:1],`
            }
        ],
        notes: [
            '兩顆普通 TAP 可省略 `/` 連寫（`12`），僅限兩個不同數字；要加旗標須寫回斜線（`1b/2x`）。',
            '同位置重疊（`11`、`3/3`、`A1/A1`）會警告；多分支 SLIDE、`?`、`!` 例外。',
            'TOUCH 不能加 `x`。'
        ],
        seeAlso: ['simai-tap', 'simai-hold', 'simai-other-notations']
    },
    {
        id: 'simai-other-notations',
        category: 'simai-syntax',
        groupId: 'group-simai-standard',
        stability: 'stable',
        title: '特殊語法',
        sidebarLabel: '特殊語法',
        sidebarMono: false,
        subtitle: '`$`、`@`、`?`、`!` 與反引號偽 EACH／BOTH。〔標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            '改變音符外觀與出現方式的旗標，宴譜常用。'
        ],
        tables: [
            {
                title: '旗標',
                columns: ['旗標', '名稱', '說明'],
                rows: [
                    ['`$`', '強制星星 TAP', '僅 TAP 可用；用於其他音符會警告並略過'],
                    ['`@`', '一般 TAP 星頭', '僅 SLIDE 可用，星頭改為一般 TAP；不可與 `?`、`!` 並用'],
                    ['省略時長的 `h`', '偽 TAP 與偽 TOUCH', '0.0001 秒的極短 HOLD，如 `3h`、`Ch`'],
                    ['反引號記號', '偽 EACH／BOTH', '反引號分隔的音符依序延後 0.001 秒，不算 EACH／BOTH'],
                    ['`?`', '無頭 SLIDE', '僅 SLIDE 可用，不生成星頭、不計 TAP 物量'],
                    ['`!`', '隱藏星頭 SLIDE', '僅 SLIDE 可用，星頭隱藏；不可與 `?` 並用']
                ]
            }
        ],
        examplesTitle: '進階演出情境範例',
        examples: [
            {
                label: '寫法',
                code: `將普通 TAP 顯示為星星 ... 1$,
將 SLIDE 星頭改為一般 TAP ... 1@-5[8:1],
極短偽 TAP 與偽 TOUCH ... 3h, Ch,
微錯位 1 毫秒的偽 EACH／BOTH ... 1\`2\`3/4,
不生成星頭的無頭 SLIDE ... 1?-5[2:1],
隱藏星頭的 SLIDE ... 1!-5[2:1],`
            }
        ],
        notes: [
            '`@`、`?`、`!` 三者互斥。',
            '同時押多顆帶旗標的音符用 `/` 分隔。'
        ],
        seeAlso: ['simai-slide-basics', 'simai-each-and-ex', 'simai-alpha-tags']
    },
    {
        id: 'simai-alpha-tags',
        category: 'simai-syntax',
        groupId: 'group-simai-alpha',
        stability: 'stable',
        title: 'MajdataAlpha 擴充語法',
        codeTitle: '<KEY*VALUE>',
        sidebarLabel: 'MajdataAlpha 擴充語法',
        sidebarMono: false,
        subtitle: '`<KEY*VALUE>` 屬性標籤：流速、尺寸、顏色、透明度、旋轉、假音符。〔非標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            'Web mai Chart X 尚未支援所有 MajdataAlpha 擴充語法，實際支援的類別以本頁所列為準。鍵名不分大小寫，`<hs*0.5>` 與 `<HS*0.5>` 相同。',
            '標籤寫在逗號區段開頭，可與 `(BPM)`、`{分音}` 交錯；寫在音符之後會被移除並出錯。'
        ],
        tables: [
            {
                title: '標籤與作用範圍',
                columns: ['標籤', '重設', '作用範圍與說明'],
                rows: [
                    ['`<HS*number>`', '`<HS*NULL>`', '持續生效。流速倍率，可為負數（`<HS*-1>`），至下一個 `<HS>` 或重設'],
                    ['`<SIZE*number>` 或 `<SIZE*(x,y)>`', '`<SIZE*NULL>`', '當前區段。單值等比縮放，`(x,y)` 分別縮放寬高'],
                    ['`<COLOR*RRGGBB>` 或 `<COLOR*RRGGBBAA>`', '`<COLOR*NULL>`', '當前區段。6 位或 8 位十六進位顏色，8 位含透明度'],
                    ['`<ALPHA*number>`', '`<ALPHA*NULL>`', '當前區段。不透明度倍率，範圍 0–1'],
                    ['`<ANGLE*number>`', '`<ANGLE*NULL>`', '當前區段。額外旋轉角度（度）'],
                    ['`<FAKE*value>`', '`<FAKE*NULL>`', '當前區段。`True`／`False`／`1`／`0`，為真時是假音符']
                ]
            }
        ],
        examplesTitle: '演出標籤情境範例',
        examples: [
            {
                label: '寫法',
                code: `持久將流速調整為 0.5 倍 ... <HS*0.5>1,
將當前區段音符替換顏色與寬高縮放 ... <COLOR*FF5500><SIZE*(1.5,1)>3/4,
將當前區段設為 40% 不透明度並旋轉 45 度 ... <ALPHA*0.4><ANGLE*45>5,
將當前區段標記為假音符 ... <FAKE*True>6/7,
將流速重設回預設 1 ... <HS*NULL>8,`
            }
        ],
        notes: [
            '只有 `<HS>` 跨區段持續，其餘只作用於當前區段。',
            '假音符不計物量、Combo、分數，不判定、無音效。',
            '標籤內的逗號不會切斷區段。'
        ],
        seeAlso: ['simai-general-timing', 'simai-alpha-notes']
    },
    {
        id: 'simai-alpha-notes',
        category: 'simai-syntax',
        groupId: 'group-simai-alpha',
        stability: 'stable',
        title: 'Mine 音符',
        sidebarLabel: 'Mine 音符',
        sidebarMono: false,
        subtitle: '`m` 旗標的寫法、判定與相關設定。〔非標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            'Mine（地雷）音符以 `m` 旗標標記，可加在 TAP、HOLD、TOUCH、TOUCH HOLD、SLIDE 星頭與軌身。'
        ],
        tables: [
            {
                title: '相關設定',
                columns: ['設定', '說明'],
                rows: [
                    ['Mine Slide 隨星星消除', '開啟時 Mine SLIDE 隨移動進度消失；關閉時完整顯示至結束'],
                    ['Mine 音符播放正解音', '非遊玩／模擬模式下 Mine 是否播放正解音']
                ]
            }
        ],
        examplesTitle: '範例',
        examples: [
            {
                label: '寫法',
                code: `Mine TAP 與 Mine HOLD ... 1m, 2hm[4:1],
Mine TOUCH 與 Mine TOUCH HOLD ... A1m, A2hm[4:1],
星頭 Mine 與軌身 Mine SLIDE ... 1m-5[4:1], 1-5[4:1]m,`
            }
        ],
        notes: [
            'Mine 判定同 MajdataPlay：頭判 ±3 幀，分 TooFast 與 Miss；Mine SLIDE 隨進度消耗判定區。',
            '軌身 `m` 寫在 `[...]` 之後；寫在符號與終點之間（`1-m5[4:1]`）會警告。'
        ],
        seeAlso: ['simai-alpha-tags', 'simai-break-touch', 'simai-touch']
    },
    {
        id: 'simai-break-touch',
        category: 'simai-syntax',
        groupId: 'group-simai-alpha',
        stability: 'stable',
        title: 'Break Touch',
        sidebarLabel: 'Break Touch',
        sidebarMono: false,
        subtitle: 'TOUCH 與 TOUCH HOLD 加 `b` 旗標。〔非標準 simai〕',
        status: {
            variant: 'free',
            label: '譜面語法參考',
            permissions: ['無需權限'],
            envs: ['WMCX 解碼器', 'Web mai Chart X'],
            apiVersion: 'Simai'
        },
        overview: [
            'Break Touch 為 TOUCH 或 TOUCH HOLD 加上 `b` 旗標，計入 Break 物量，顯示與計分同 BREAK。'
        ],
        examplesTitle: '範例',
        examples: [
            {
                label: '寫法',
                code: `Break Touch ... A3b,
Break Touch Hold ... Chb[4:1],`
            }
        ],
        notes: [
            'TOUCH 不能加 EX 旗標 `x`，Break 演出用 `b`。'
        ],
        seeAlso: ['simai-touch', 'simai-alpha-notes']
    }
];
