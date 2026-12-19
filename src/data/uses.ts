export interface Tool {
  name: string;
  nameZh: string;
  descriptionEn: string;
  descriptionZh: string;
}

export interface ToolCategory {
  id: string;
  titleEn: string;
  titleZh: string;
  descriptionEn: string;
  descriptionZh: string;
  tools: Tool[];
}

export const USES: ToolCategory[] = [
  {
    id: 'ai-application',
    titleEn: 'AI application development',
    titleZh: 'AI 應用開發',
    descriptionEn: 'I identify time-consuming tasks with users and decide whether to build an app, write a Skill or extend existing tools.',
    descriptionZh: '我和使用者一起找出耗時的步驟，再決定要做成網頁應用、Skill，或整合到現有工具。',
    tools: [
      {
        name: 'Requirements analysis',
        nameZh: '需求分析',
        descriptionEn: 'I work with engineers, legal staff and managers to define use cases, data sources and acceptance criteria.',
        descriptionZh: '先跟研發、法務和主管確認使用情境、資料來源與驗收標準。'
      },
      {
        name: 'NL2SQL and access control',
        nameZh: 'NL2SQL 與權限控管',
        descriptionEn: 'At login, the system builds a SQLite snapshot containing only the records a manager can access. Queries run against that snapshot.',
        descriptionZh: '主管登入時，系統依權限建立 SQLite 快照，後續查詢只讀取快照中的資料。'
      },
      {
        name: 'Document review with VLMs and OCR',
        nameZh: '文件審查（VLM、OCR）',
        descriptionEn: 'I use OCR to read scanned contracts and vision-language models to check figures in datasheets and interpret screenshots in weekly reports.',
        descriptionZh: '用 OCR 辨識掃描合約，並以視覺語言模型比對規格書的圖文、解讀週報截圖。'
      },
      {
        name: 'RAG and terminology management',
        nameZh: 'RAG 與術語管理',
        descriptionEn: 'I retrieve source slides with ChromaDB and use a glossary to check patent terminology across English and both Chinese scripts.',
        descriptionZh: '週報查詢用 ChromaDB 找出相關頁面。專利翻譯則使用簡繁中文與英文術語對照表，方便人工核對。'
      },
      {
        name: 'OpenCode Skills and MCP',
        nameZh: 'OpenCode Skills 與 MCP',
        descriptionEn: 'I use Skills for recurring tasks and MCP to run datasheet checks inside OpenCode.',
        descriptionZh: '用 Skills 處理重複任務，透過 MCP 讓工程師在 OpenCode 裡直接檢查規格書。'
      },
      {
        name: 'AI-assisted prototyping',
        nameZh: 'AI 輔助原型開發',
        descriptionEn: 'I design and test prototypes and use AI to speed up implementation. The ASC conversion tool took about a week.',
        descriptionZh: '我負責架構設計與驗證，利用 AI 加快實作，曾在約一週內完成 ASC 轉檔工具。'
      }
    ]
  },
  {
    id: 'llm-platform',
    titleEn: 'LLM platforms and operations',
    titleZh: 'LLM 平台與維運',
    descriptionEn: 'I deploy models, manage capacity and support users at headquarters and at our pilot site in Malaysia.',
    descriptionZh: '我負責公司內部的模型部署、用量管理與技術支援，也協助海外廠區試用 OpenCode。',
    tools: [
      {
        name: 'On-premises inference with vLLM',
        nameZh: 'vLLM 地端部署',
        descriptionEn: 'I help size hardware, deploy a web chat interface and schedule inference requests by priority.',
        descriptionZh: '從評估硬體規格到架設網頁聊天介面，並透過 vLLM 優先排程分配推論資源。'
      },
      {
        name: 'API Gateway and quotas',
        nameZh: 'API Gateway 與用量管理',
        descriptionEn: 'I track usage by API key, estimate equivalent external API costs and set peak and off-peak quotas.',
        descriptionZh: '以個人 API Key 統計用量、估算外部 API 費用，並設定尖峰與離峰配額。'
      },
      {
        name: 'Deployment on isolated networks',
        nameZh: '離線部署與權限設定',
        descriptionEn: 'I package OpenCode for air-gapped networks with model endpoints and access policies configured in advance.',
        descriptionZh: '為隔離網路製作免安裝套件，預先設定公司模型與存取權限。'
      },
      {
        name: 'Cross-site deployment',
        nameZh: '跨廠導入',
        descriptionEn: 'I worked with local IT in Malaysia to pilot the package using bilingual guides and troubleshooting notes.',
        descriptionZh: '和馬來西亞廠區的 IT 團隊分享套件、雙語文件與排錯經驗，協助當地試行。'
      },
      {
        name: 'Technical support and training',
        nameZh: '內部技術支援',
        descriptionEn: 'I added CLI commands to check usage and queue status and turned recurring questions into practical guides.',
        descriptionZh: '提供 CLI 指令查詢用量與排隊狀態，並將常見問題整理成操作指南。'
      }
    ]
  },
  {
    id: 'data-field',
    titleEn: 'Systems and data integration',
    titleZh: '系統與資料整合',
    descriptionEn: 'I connect backend services to factory data, reconcile schema differences and validate results before and after launch.',
    descriptionZh: '我串接後端服務與工廠資料，處理各廠的欄位差異，並在上線前後驗證結果。',
    tools: [
      {
        name: 'Python and FastAPI',
        nameZh: 'Python、FastAPI',
        descriptionEn: 'I build internal APIs, automation scripts and data processing services.',
        descriptionZh: '用來開發內部 API、自動化腳本與資料處理服務。'
      },
      {
        name: 'SQL, PostgreSQL and SQLite',
        nameZh: 'SQL、PostgreSQL、SQLite',
        descriptionEn: 'I query production data, organize attendance records and create separate data snapshots for managers.',
        descriptionZh: '查詢製程資料、整理差勤紀錄，並為每位主管建立獨立的資料快照。'
      },
      {
        name: 'Docker',
        nameZh: 'Docker',
        descriptionEn: 'I package services and dependencies for consistent deployments across environments.',
        descriptionZh: '將內部應用與相依套件打包，讓不同環境使用相同設定。'
      },
      {
        name: 'Cross-site data validation',
        nameZh: '跨廠資料驗證',
        descriptionEn: 'I compare process definitions, equipment names and data formats across sites to verify model inputs.',
        descriptionZh: '逐廠核對製程定義、機台名稱與資料格式，確認模型收到正確的輸入。'
      },
      {
        name: 'On-site troubleshooting',
        nameZh: '現場問題排查',
        descriptionEn: 'I investigate data and system issues with local engineers during rollouts.',
        descriptionZh: '新廠上線時，我和現場工程師一起追查資料異常與系統錯誤。'
      },
      {
        name: 'React and TypeScript',
        nameZh: 'React、TypeScript',
        descriptionEn: 'I use AI-assisted development to build contract comparison views and attendance dashboards.',
        descriptionZh: '搭配 AI 輔助開發合約比對介面與主管工時儀表板。'
      }
    ]
  },
  {
    id: 'applied-ml',
    titleEn: 'Machine learning and forecasting',
    titleZh: '機器學習與時間序列預測',
    descriptionEn: 'I use manufacturing data to forecast equipment anomalies and help engineers plan maintenance.',
    descriptionZh: '我用製程資料預測設備異常趨勢，協助現場工程師安排保養時間。',
    tools: [
      {
        name: 'PyTorch',
        nameZh: 'PyTorch',
        descriptionEn: 'I train and evaluate LSTM models for preventive maintenance.',
        descriptionZh: '用 PyTorch 訓練和評估設備保養預測模型。'
      },
      {
        name: 'Multi-step forecasting with LSTM',
        nameZh: '多步時間序列預測（LSTM）',
        descriptionEn: 'I forecast multiple time steps so engineers can see how risk changes over time.',
        descriptionZh: '一次預測未來多個時間點，讓工程師看出異常趨勢。'
      },
      {
        name: 'Custom loss functions',
        nameZh: '自訂損失函數（Custom Loss）',
        descriptionEn: 'I design loss functions that account for both prediction errors and trend consistency.',
        descriptionZh: '設計損失函數，讓模型同時考量各時間點的誤差與整體趨勢。'
      },
      {
        name: 'Data cleaning and normalization',
        nameZh: '資料清理與正規化',
        descriptionEn: 'I standardize records with parsing rules and check the results by reviewing samples.',
        descriptionZh: '以解析規則統一原始資料的格式，再透過抽樣檢查驗證結果。'
      }
    ]
  }
];
