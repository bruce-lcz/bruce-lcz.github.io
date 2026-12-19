export type WorkflowThemeName =
    | 'indigo'
    | 'teal'
    | 'sky'
    | 'amber'
    | 'violet'
    | 'blue'
    | 'rose'
    | 'cyan'
    | 'emerald'
    | 'orange';

/** Lucide icon names used by workflow nodes. Keep this list curated so every
 * diagram uses the same outline icon family while still matching node intent.
 */
export type WorkflowIconName =
    | 'FileLock2' | 'Workflow' | 'DatabaseBackup' | 'ShieldCheck' | 'FileCheck2' | 'Monitor'
    | 'FileInput' | 'Split' | 'BrainCircuit' | 'GitCompare' | 'MapPin' | 'MonitorSmartphone'
    | 'Database' | 'RefreshCw' | 'FileOutput' | 'CalendarDays' | 'Presentation' | 'Eye' | 'Braces' | 'UserCheck' | 'SearchCheck'
    | 'ListTodo' | 'GitFork' | 'Zap' | 'LayoutDashboard' | 'Files' | 'ScanText' | 'FileDiff'
    | 'FileText' | 'FileCog' | 'Languages' | 'BookOpenCheck' | 'SpellCheck2' | 'Mic' | 'Activity' | 'Speech'
    | 'Users' | 'AlignLeft' | 'ClipboardList' | 'Upload' | 'Binary' | 'Combine' | 'FileCode2' | 'Download' | 'Link2'
    | 'Factory' | 'SlidersHorizontal' | 'Boxes' | 'Gauge' | 'Lightbulb' | 'BadgeCheck' | 'MessageCircle' | 'Search'
    | 'Table2' | 'Network' | 'Bot' | 'GitBranch' | 'Dumbbell' | 'Wand2' | 'BarChart3' | 'LineChart'
    | 'TrendingUp' | 'ShieldAlert' | 'CalendarClock' | 'Wrench' | 'ListChecks' | 'Send';

export interface WorkflowStep {
    title: string;
    icon: WorkflowIconName;
    subtitle: string;
    highlight?: boolean;
    badge?: string;
}

export interface LocalizedWorkflowStep {
    title: string;
    subtitle: string;
    badge?: string;
}

export interface WorkflowDefinition {
    eyebrow: string;
    eyebrowZh: string;
    tags: string[];
    tagsZh: string[];
    steps: WorkflowStep[];
    stepsZh: LocalizedWorkflowStep[];
    footerNote: string;
    footerNoteZh: string;
    boundaryBadge: string;
    boundaryBadgeZh: string;
    theme: WorkflowThemeName;
}

/**
 * The workflow diagrams are intentionally data-driven. Keeping labels separate
 * from the renderer prevents hand-tuned layouts from drifting between projects
 * and keeps English and Traditional Chinese labels cleanly synchronized.
 */
export const WORKFLOW_DEFINITIONS: Record<string, WorkflowDefinition> = {
    'workforce-insight-platform': {
        eyebrow: 'Access Control and Query Flow',
        eyebrowZh: '權限控管與唯讀查詢',
        tags: ['NL2SQL', 'SQLite snapshots', 'Read-only access'],
        tagsZh: ['自然語言查詢', 'SQLite 快照', '唯讀權限'],
        steps: [
            { title: 'Attendance data', icon: 'Workflow', subtitle: 'Normalize HR records' },
            { title: 'Access check', icon: 'UserCheck', subtitle: 'Team and month' },
            { title: 'SQLite snapshot', icon: 'DatabaseBackup', subtitle: 'Authorized records only', highlight: true, badge: 'Access control' },
            { title: 'NL2SQL', icon: 'ShieldCheck', subtitle: 'Read-only queries' },
            { title: 'Query log', icon: 'FileCheck2', subtitle: 'Audit trail' },
            { title: 'Dashboard', icon: 'Monitor', subtitle: 'React and FastAPI' },
        ],
        stepsZh: [
            { title: '整理差勤資料', subtitle: '統一人資紀錄格式' },
            { title: '驗證主管身分', subtitle: '確認部門與月份' },
            { title: '建立個別快照', subtitle: '只載入授權資料', badge: '權限控管' },
            { title: '自然語言轉 SQL', subtitle: '僅執行唯讀查詢' },
            { title: '保留查詢紀錄', subtitle: '方便稽核與追蹤' },
            { title: '主管查詢介面', subtitle: 'React 與 FastAPI' },
        ],
        footerNote: 'The system filters records by manager before the model generates SQL.',
        footerNoteZh: '先依主管權限篩選資料，再讓模型產生唯讀查詢。',
        boundaryBadge: 'Private snapshots · Read-only SQL',
        boundaryBadgeZh: '個別快照 · 唯讀查詢',
        theme: 'indigo',
    },
    'ds-grammar-chk': {
        eyebrow: 'Two-Pass Datasheet Review',
        eyebrowZh: '規格書的兩階段審查',
        tags: ['Figure checks', 'Terminology review', 'OpenCode MCP'],
        tagsZh: ['圖文比對', '用詞一致性', 'OpenCode MCP'],
        steps: [
            { title: 'Parse DOCX', icon: 'FileInput', subtitle: 'Text, tables and figures' },
            { title: 'Split sections', icon: 'Split', subtitle: 'Follow document structure' },
            { title: 'Local checks', icon: 'BrainCircuit', subtitle: 'Match figures and text', highlight: true, badge: 'Pass one' },
            { title: 'Global checks', icon: 'GitCompare', subtitle: 'Grammar and terminology' },
            { title: 'Map findings', icon: 'MapPin', subtitle: 'Sections and tables' },
            { title: 'Review results', icon: 'MonitorSmartphone', subtitle: 'Browser or OpenCode' },
        ],
        stepsZh: [
            { title: '解析 DOCX', subtitle: '文字、表格和圖片' },
            { title: '分段處理', subtitle: '依文件結構切分' },
            { title: '逐段檢查', subtitle: '核對圖文並排除誤報', badge: '第一階段' },
            { title: '全文檢查', subtitle: '核對語法與用詞' },
            { title: '標記原文位置', subtitle: '對應章節與表格' },
            { title: '開啟審查結果', subtitle: '網頁或 OpenCode' },
        ],
        footerNote: 'Authors can run the checks via MCP in OpenCode and return to the relevant passage.',
        footerNoteZh: '作者可在 OpenCode 透過 MCP 執行檢查，直接回到出現問題的段落。',
        boundaryBadge: 'Web interface · OpenCode MCP',
        boundaryBadgeZh: '網頁介面 · OpenCode MCP',
        theme: 'teal',
    },
    'llm-usage-dashboard': {
        eyebrow: 'Usage Reporting and Quotas',
        eyebrowZh: 'LLM 用量與配額管理',
        tags: ['Usage reports', 'Cost estimates', 'Time-based quotas'],
        tagsZh: ['用量統計', '費用估算', '分時配額'],
        steps: [
            { title: 'API gateway', icon: 'Network', subtitle: 'Request and token logs' },
            { title: 'Sync records', icon: 'RefreshCw', subtitle: 'Reporting database' },
            { title: 'Usage reports', icon: 'BarChart3', subtitle: 'Estimate API costs', highlight: true, badge: 'Weekly and monthly' },
            { title: 'Load analysis', icon: 'SearchCheck', subtitle: 'Find peaks in demand' },
            { title: 'Email reports', icon: 'Send', subtitle: 'Department summaries' },
            { title: 'Set quotas', icon: 'SlidersHorizontal', subtitle: 'Peak and off-peak rules' },
        ],
        stepsZh: [
            { title: 'API Gateway', subtitle: '讀取請求與 Token 紀錄' },
            { title: '同步資料', subtitle: '使用獨立報表資料庫' },
            { title: '統計用量', subtitle: '估算外部 API 費用', badge: '週報與月報' },
            { title: '檢查負載', subtitle: '找出尖峰時段' },
            { title: '通知主管', subtitle: '定期寄送部門摘要' },
            { title: '調整配額', subtitle: '分別設定尖峰與離峰' },
        ],
        footerNote: 'A separate database keeps reporting queries off the inference service.',
        footerNoteZh: '報表在獨立的資料庫執行，避免統計查詢占用線上推論資源。',
        boundaryBadge: 'Usage trends · Capacity planning',
        boundaryBadgeZh: '用量統計 · 容量規劃',
        theme: 'sky',
    },
    'issue-kb': {
        eyebrow: 'Finding Fixes in Weekly Reports',
        eyebrowZh: '從週報找回排錯案例',
        tags: ['Visual extraction', 'Slide grouping', 'RAG'],
        tagsZh: ['VLM 圖文解析', '跨頁整理', 'RAG 檢索'],
        steps: [
            { title: 'Import reports', icon: 'Presentation', subtitle: 'PPTX or PDF' },
            { title: 'Render slides', icon: 'FileInput', subtitle: 'Keep page references' },
            { title: 'Read slides', icon: 'Eye', subtitle: 'Text and screenshots', highlight: true, badge: 'VLM' },
            { title: 'Link slides', icon: 'Link2', subtitle: 'Group by topic' },
            { title: 'Review cases', icon: 'UserCheck', subtitle: 'Check issues and fixes' },
            { title: 'Search cases', icon: 'SearchCheck', subtitle: 'Cite source slides' },
        ],
        stepsZh: [
            { title: '匯入週報', subtitle: 'PPTX 或 PDF' },
            { title: '轉成影像', subtitle: '保留原始頁碼' },
            { title: 'VLM 解析', subtitle: '讀取文字與截圖', badge: '圖文辨識' },
            { title: '合併相關頁面', subtitle: '依問題與主題分組' },
            { title: '人工複核', subtitle: '確認問題與解法' },
            { title: '搜尋案例', subtitle: '附上原始頁碼' },
        ],
        footerNote: 'The prototype links problem descriptions, screenshots and fixes across slides.',
        footerNoteZh: '原型將同一個問題的描述、截圖與解法串在一起，供工程師回查。',
        boundaryBadge: 'Proof of concept · Source references',
        boundaryBadgeZh: '概念驗證 · 可回查來源',
        theme: 'amber',
    },
    'genai-enablement': {
        eyebrow: 'OpenCode Deployment and Support',
        eyebrowZh: 'OpenCode 導入與技術支援',
        tags: ['Offline package', 'CLI diagnostics', 'Malaysia pilot'],
        tagsZh: ['免安裝套件', 'CLI 診斷', '馬來西亞廠區試行'],
        steps: [
            { title: 'Identify tasks', icon: 'MessageCircle', subtitle: 'Look for repeated steps' },
            { title: 'Write Skills', icon: 'Wand2', subtitle: 'Share common routines' },
            { title: 'Offline package', icon: 'ShieldCheck', subtitle: 'Models and permissions', highlight: true, badge: 'Portable' },
            { title: 'CLI tools', icon: 'Activity', subtitle: 'Usage and queue status' },
            { title: 'User guides', icon: 'FileCode2', subtitle: 'Configuration and FAQs' },
            { title: 'Site pilot', icon: 'Users', subtitle: 'Support Malaysia IT' },
        ],
        stepsZh: [
            { title: '了解工作流程', subtitle: '找出重複任務' },
            { title: '建立 Skills', subtitle: '讓團隊共用操作流程' },
            { title: '離線套件', subtitle: '預設模型與權限', badge: '免安裝' },
            { title: 'CLI 查詢', subtitle: '用量與排隊狀態' },
            { title: '操作指南', subtitle: '專案設定與常見問題' },
            { title: '跨廠試行', subtitle: '支援馬來西亞 IT 團隊' },
        ],
        footerNote: 'I turned recurring support questions into bilingual guides for headquarters and the Malaysia site.',
        footerNoteZh: '我把一對一諮詢中常見的問題整理成雙語指南，供總部和馬來西亞團隊使用。',
        boundaryBadge: 'Isolated networks · Preset permissions',
        boundaryBadgeZh: '隔離網路 · 預設權限',
        theme: 'violet',
    },
    'pixart-genai-hub': {
        eyebrow: 'Internal LLM Platform Operations',
        eyebrowZh: '內部 LLM 平台建置與維運',
        tags: ['On-premises inference', 'Priority scheduling', 'API access control'],
        tagsZh: ['地端部署', '優先排程', 'API 存取管理'],
        steps: [
            { title: 'Size hardware', icon: 'Boxes', subtitle: 'Capacity planning' },
            { title: 'Deploy models', icon: 'Zap', subtitle: 'On-site inference' },
            { title: 'Web chat', icon: 'LayoutDashboard', subtitle: 'Employee access' },
            { title: 'vLLM scheduling', icon: 'SlidersHorizontal', subtitle: 'Prioritize critical requests', highlight: true, badge: 'Capacity' },
            { title: 'API gateway', icon: 'Network', subtitle: 'Keys and usage logs' },
            { title: 'Operations', icon: 'Wrench', subtitle: 'Monitor and tune services' },
        ],
        stepsZh: [
            { title: '評估硬體', subtitle: '規劃算力與採購規格' },
            { title: '地端部署', subtitle: '載入並更新模型' },
            { title: '網頁對話', subtitle: '供同事直接使用' },
            { title: 'vLLM 排程', subtitle: '優先處理重要請求', badge: '分配算力' },
            { title: 'API Gateway', subtitle: '管理金鑰與用量' },
            { title: '日常維運', subtitle: '持續調整服務設定' },
        ],
        footerNote: 'Web chat and internal applications share models with priority scheduling for peak demand.',
        footerNoteZh: '網頁對話和部門應用共用地端模型，透過優先排程處理尖峰負載。',
        boundaryBadge: 'Local inference · Usage tracking',
        boundaryBadgeZh: '地端推論 · 用量追蹤',
        theme: 'blue',
    },
    'legal-contract-comparison': {
        eyebrow: 'Comparing Signed Contracts',
        eyebrowZh: '合約原稿與簽署版比對',
        tags: ['On-premises OCR', 'Change highlighting', 'Side-by-side review'],
        tagsZh: ['地端 OCR', '差異標示', '雙欄比對'],
        steps: [
            { title: 'Upload contracts', icon: 'Files', subtitle: 'Original and signed scan' },
            { title: 'Local OCR', icon: 'ScanText', subtitle: 'Extract scanned text' },
            { title: 'Filter noise', icon: 'ShieldCheck', subtitle: 'Watermarks and tables', highlight: true, badge: 'LLM' },
            { title: 'Compare text', icon: 'GitCompare', subtitle: 'Identify edits' },
            { title: 'Compare versions', icon: 'FileDiff', subtitle: 'Color-coded edits' },
            { title: 'Legal review', icon: 'UserCheck', subtitle: 'Check each clause' },
        ],
        stepsZh: [
            { title: '上傳兩份合約', subtitle: '原稿與簽署掃描檔' },
            { title: '地端 OCR', subtitle: '擷取掃描文字' },
            { title: '過濾雜訊', subtitle: '浮水印與跨頁表格', badge: '降低誤報' },
            { title: '標示差異', subtitle: '找出新增與刪除內容' },
            { title: '雙欄對照', subtitle: '綠色新增、紅色刪除' },
            { title: '法務審查', subtitle: '逐項核對條款' },
        ],
        footerNote: 'Files stay on the internal network. Legal staff verify each flagged change.',
        footerNoteZh: '文件全程留在公司內網，最後由法務人員判斷條款是否有變動。',
        boundaryBadge: 'On-premises · In daily use',
        boundaryBadgeZh: '地端處理 · 日常使用中',
        theme: 'rose',
    },
    'patent-translation-service': {
        eyebrow: 'Patent Drafting and Terminology',
        eyebrowZh: '專利初譯與術語核對',
        tags: ['On-premises translation', 'Patent glossary', 'Human review'],
        tagsZh: ['地端翻譯', '專利術語庫', '人工複核'],
        steps: [
            { title: 'Collect terms', icon: 'Database', subtitle: 'Existing patents' },
            { title: 'Build glossary', icon: 'Table2', subtitle: 'English and Chinese' },
            { title: 'Translate sections', icon: 'Languages', subtitle: 'Draft on site' },
            { title: 'Check terms', icon: 'BookOpenCheck', subtitle: 'Apply glossary', highlight: true, badge: 'Consistency' },
            { title: 'Proofread draft', icon: 'SpellCheck2', subtitle: 'Review terms and style' },
            { title: 'Legal review', icon: 'BadgeCheck', subtitle: 'Patent engineers' },
        ],
        stepsZh: [
            { title: '擷取術語', subtitle: '整理既有專利詞彙' },
            { title: '建立對照表', subtitle: '簡繁中文與英文' },
            { title: '分段初譯', subtitle: '在內網產生草稿' },
            { title: '核對術語', subtitle: '依對照表統一譯法', badge: '用詞一致' },
            { title: '全文校稿', subtitle: '檢查語句與用詞' },
            { title: '法務複核', subtitle: '由專利工程師確認' },
        ],
        footerNote: 'Patent engineers start with an internal draft and review the passages that need revision.',
        footerNoteZh: '法務團隊先取得內部初稿，再針對需要調整的段落進行修改。',
        boundaryBadge: 'Local translation · Lower outsourcing costs',
        boundaryBadgeZh: '地端翻譯 · 降低委外成本',
        theme: 'amber',
    },
    'auto-minutes-system': {
        eyebrow: 'R&D Transcription Trial',
        eyebrowZh: '研發會議轉錄試行',
        tags: ['On-premises ASR', 'Speaker diarization', 'Agenda summaries'],
        tagsZh: ['地端語音辨識', '講者區分', '議程摘要'],
        steps: [
            { title: 'Record meeting', icon: 'Mic', subtitle: 'Keep audio on site' },
            { title: 'Transcribe', icon: 'Speech', subtitle: 'Open-source ASR' },
            { title: 'Identify speakers', icon: 'Users', subtitle: 'Group speech by turn' },
            { title: 'Add agenda', icon: 'ListTodo', subtitle: 'Group by topic' },
            { title: 'Summarize', icon: 'AlignLeft', subtitle: 'Draft meeting notes', highlight: true, badge: 'LLM' },
            { title: 'Pause trial', icon: 'ShieldAlert', subtitle: 'Errors in technical terms' },
        ],
        stepsZh: [
            { title: '實體會議錄音', subtitle: '錄音留在內網' },
            { title: '語音轉文字', subtitle: '使用開源模型' },
            { title: '區分講者', subtitle: '依發言者分段' },
            { title: '加入議程', subtitle: '整理討論主題' },
            { title: '產生摘要', subtitle: '整理會議紀錄草稿', badge: 'LLM' },
            { title: '試用後暫停', subtitle: '術語辨識率不足' },
        ],
        footerNote: 'Errors in bilingual terminology affected summaries, so I paused development after testing.',
        footerNoteZh: '中英文交替時，辨識錯誤會影響摘要內容，因此試用後暫停開發。',
        boundaryBadge: 'Internal trial · Paused',
        boundaryBadgeZh: '內部試用 · 已暫停',
        theme: 'violet',
    },
    'asc-merge-c-generator': {
        eyebrow: 'ASC Merge and Conversion',
        eyebrowZh: 'ASC 合併與轉檔流程',
        tags: ['Open WebUI Skill', 'Ordered file merge', 'C code generation'],
        tagsZh: ['Open WebUI Skill', '依序合併', 'C 程式碼產生'],
        steps: [
            { title: 'Define output', icon: 'MessageCircle', subtitle: 'Check file format' },
            { title: 'Upload ASC', icon: 'Upload', subtitle: 'One or more files' },
            { title: 'Confirm order', icon: 'Wand2', subtitle: 'Guided options', highlight: true, badge: 'Skill' },
            { title: 'Read bytes', icon: 'Binary', subtitle: 'Preserve comments' },
            { title: 'Merge files', icon: 'Combine', subtitle: 'Generate C code' },
            { title: 'Download files', icon: 'Download', subtitle: 'Get .c and .asc files' },
        ],
        stepsZh: [
            { title: '確認需求', subtitle: '核對輸出格式' },
            { title: '上傳 ASC 檔', subtitle: '支援單檔與多檔' },
            { title: '確認順序', subtitle: '依引導選擇操作', badge: 'Skill' },
            { title: '解析原始檔', subtitle: '處理編碼並保留註解' },
            { title: '合併與轉換', subtitle: '產生 C 初始化程式碼' },
            { title: '下載結果', subtitle: '取得 .c 與 .asc 檔' },
        ],
        footerNote: 'The Skill guides the user, and Python handles file conversion in the specified order.',
        footerNoteZh: 'Skill 負責引導操作，Python 工具依照指定順序讀取與轉換檔案。',
        boundaryBadge: 'Built in about a week · In use',
        boundaryBadgeZh: '約一週完成 · 系統設計團隊使用中',
        theme: 'blue',
    },
    'auo-yield': {
        eyebrow: 'Yield Model Validation',
        eyebrowZh: '良率模型跨廠驗證',
        tags: ['Data integration', 'Site validation', 'Troubleshooting'],
        tagsZh: ['資料整合', '跨廠驗證', '現場排錯'],
        steps: [
            { title: 'Pilot model', icon: 'Factory', subtitle: 'Reference site' },
            { title: 'Review processes', icon: 'Lightbulb', subtitle: 'Compare equipment' },
            { title: 'Map fields', icon: 'SlidersHorizontal', subtitle: 'Check definitions', highlight: true, badge: 'Validation' },
            { title: 'Connect data', icon: 'Boxes', subtitle: 'Site SQL pipelines' },
            { title: 'Test model', icon: 'BadgeCheck', subtitle: 'Verify inputs and outputs' },
            { title: 'Deploy models', icon: 'Wrench', subtitle: 'Troubleshoot on site' },
        ],
        stepsZh: [
            { title: '確認基準', subtitle: '採用首座工廠的模型' },
            { title: '了解製程', subtitle: '核對各廠設備差異' },
            { title: '統一欄位', subtitle: '確認名稱與定義', badge: '資料驗證' },
            { title: '串接資料', subtitle: '整合各廠 SQL 流程' },
            { title: '驗證模型', subtitle: '檢查輸入與結果' },
            { title: '上線與排錯', subtitle: '追蹤各廠使用情況' },
        ],
        footerNote: 'The project raised yield by 1.43% and reduced defects by 12.62% in the target processes.',
        footerNoteZh: '整體專案在目標製程的良率提升 1.43%，缺陷減少 12.62%。',
        boundaryBadge: 'About 300 hours saved per month',
        boundaryBadgeZh: '每月約節省 300 人時',
        theme: 'emerald',
    },
    'auo-assistant': {
        eyebrow: 'Factory Data Discovery',
        eyebrowZh: '工廠資料查詢原型',
        tags: ['Data Lake', 'GPT-4', 'RAG and knowledge graphs'],
        tagsZh: ['Data Lake', 'GPT-4', 'RAG 與知識圖譜'],
        steps: [
            { title: 'Gather questions', icon: 'MessageCircle', subtitle: 'Identify metrics' },
            { title: 'Map schemas', icon: 'Database', subtitle: 'Field definitions' },
            { title: 'Design prompts', icon: 'BrainCircuit', subtitle: 'Step-by-step queries', highlight: true, badge: 'GPT-4' },
            { title: 'Add context', icon: 'Network', subtitle: 'RAG and knowledge graphs' },
            { title: 'Ask questions', icon: 'SearchCheck', subtitle: 'Find available records' },
            { title: 'Test prototype', icon: 'Users', subtitle: 'Work with interns' },
        ],
        stepsZh: [
            { title: '確認問題', subtitle: '了解工程師要查的指標' },
            { title: '整理資料表', subtitle: '彙整欄位定義' },
            { title: '設計提示詞', subtitle: '引導模型分步查詢', badge: 'GPT-4' },
            { title: '補充製程知識', subtitle: 'RAG 與知識圖譜' },
            { title: '自然語言查詢', subtitle: '尋找可用資料' },
            { title: '驗證原型', subtitle: '與實習生共同測試' },
        ],
        footerNote: 'I led interns in combining schema definitions and manufacturing knowledge in a search assistant.',
        footerNoteZh: '我帶領實習生把資料表定義與製程知識整合到查詢助理中。',
        boundaryBadge: 'GPT-4 · Data Lake',
        boundaryBadgeZh: 'GPT-4 · Data Lake',
        theme: 'cyan',
    },
    'auo-pm': {
        eyebrow: 'Maintenance Forecasting',
        eyebrowZh: '設備保養與多步預測',
        tags: ['LSTM', 'Custom loss', 'Multi-step forecasting'],
        tagsZh: ['LSTM', '自訂損失函數', '多步預測'],
        steps: [
            { title: 'University project', icon: 'Users', subtitle: 'AUO technical contact' },
            { title: 'Prepare data', icon: 'ListChecks', subtitle: 'Define acceptance tests' },
            { title: 'Build model', icon: 'TrendingUp', subtitle: 'Independent baseline' },
            { title: 'Compare models', icon: 'Combine', subtitle: 'Combine findings' },
            { title: 'Refine LSTM', icon: 'Gauge', subtitle: 'Custom loss and forecasts', highlight: true, badge: 'PyTorch' },
            { title: 'Measure error', icon: 'BadgeCheck', subtitle: 'RMSE down 20%' },
        ],
        stepsZh: [
            { title: '產學合作', subtitle: '擔任公司技術窗口' },
            { title: '準備資料', subtitle: '設計驗證標準' },
            { title: '內部建模', subtitle: '獨立開發對照模型' },
            { title: '驗收與整合', subtitle: '比較兩個版本' },
            { title: '調整 LSTM', subtitle: '自訂損失函數與多步預測', badge: '模型改良' },
            { title: '評估成效', subtitle: '預測誤差降低 20%' },
        ],
        footerNote: 'The model forecasts defect trends over multiple time steps to help plan maintenance.',
        footerNoteZh: '改良後的模型能預測多個時間點的缺陷趨勢，協助工程師安排設備保養。',
        boundaryBadge: 'About 90 hours saved per month',
        boundaryBadgeZh: '每月約節省 90 人時',
        theme: 'orange',
    },
    'address-normalization': {
        eyebrow: 'Address Cleaning and Validation',
        eyebrowZh: '臺灣地址整理與驗證',
        tags: ['Address parsing', 'Normalization', 'Sample reviews'],
        tagsZh: ['地址解析', '資料正規化', '抽樣驗證'],
        steps: [
            { title: 'Import records', icon: 'MapPin', subtitle: 'Multiple data sources' },
            { title: 'Parse addresses', icon: 'Braces', subtitle: 'District, street and number' },
            { title: 'Normalize fields', icon: 'SlidersHorizontal', subtitle: 'Standardize formats', highlight: true, badge: 'Parsing rules' },
            { title: 'Check records', icon: 'Database', subtitle: 'PostgreSQL lookup' },
            { title: 'Review samples', icon: 'ListChecks', subtitle: 'Django interface' },
            { title: 'Export records', icon: 'BadgeCheck', subtitle: 'Prepare for GIS analysis' },
        ],
        stepsZh: [
            { title: '匯入地址', subtitle: '彙整不同來源的資料' },
            { title: '拆解欄位', subtitle: '縣市、區、路段與門牌' },
            { title: '正規化', subtitle: '統一各欄位的寫法', badge: '解析規則' },
            { title: '比對參考資料', subtitle: '查詢 PostgreSQL' },
            { title: '抽樣複核', subtitle: '用 Django 介面核對' },
            { title: '整理結果', subtitle: '供後續 GIS 分析' },
        ],
        footerNote: 'The research won the Best Student Paper Award at TGIS 2019.',
        footerNoteZh: '研究成果獲 TGIS 2019 最佳學生論文獎。',
        boundaryBadge: 'Normalization · Sample reviews',
        boundaryBadgeZh: '地址正規化 · 抽樣驗證',
        theme: 'teal',
    },
};
