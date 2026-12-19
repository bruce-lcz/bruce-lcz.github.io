import { USES } from './uses';
import { Config } from './types';
import { PERSONAL_INFO, SOCIAL_LINKS, COMPANIES } from './common';
import { UNIFIED_PROJECTS } from './projects';

export const configZh: Config = {
    identity: {
        name: PERSONAL_INFO.nameZh,
        role: 'AI 應用工程師 · 企業 AI 導入與系統開發',
        tagline: '我為研發、法務與製造團隊開發 AI 工具。',
        about: [
            '我在原相科技建置並維運內部 LLM 平台，和研發、法務及主管一起開發規格書審查、合約比對與工時查詢工具。',
            '過去在友達光電，我開發設備保養預測模型，也將良率模型導入不同廠區。',
        ],
        email: PERSONAL_INFO.email,
        avatar: PERSONAL_INFO.avatar,
    },
    links: {
        github: SOCIAL_LINKS.github,
        linkedin: SOCIAL_LINKS.linkedin,
        email: SOCIAL_LINKS.email,
    },
    experience: [
        {
            id: 'pixart',
            type: 'current',
            version: 'v3.0',
            releaseTag: 'Latest',
            releaseSummary: '我建置了原相第一套內部 LLM 平台，並和研發、法務、設計支援團隊及主管合作開發應用。',
            company: 'PixArt Imaging Inc.',
            companyMeta: {
                ...COMPANIES.pixart,
                description: '專注於 CMOS 影像感測器與相關晶片的 IC 設計公司。',
                industry: '半導體／IC 設計',
            },
            role: '資訊工程師（生成式 AI／LLM 專案）',
            period: '2025 年 8 月－至今',
            description: '我負責地端模型部署、API Gateway 和用量管理，也協助同事使用 OpenCode，並支援馬來西亞廠區試行。',
            techStack: ['Python', 'FastAPI', 'vLLM', 'OpenCode & MCP', 'NL2SQL', 'Docker'],
            achievements: [
                '參與硬體規格評估，部署地端模型與網頁聊天介面。透過 vLLM 優先排程緩解尖峰時段的排隊問題。',
                '在 API Gateway 加入用量統計，估算等量外部 API 的費用，並依尖峰與離峰時段調整配額。',
                '約三到四成的工作時間用於內部技術諮詢，曾一對一協助 20 多位同事。另提供 OpenCode 免安裝套件、雙語指南與 CLI 查詢工具，協助馬來西亞廠區試行。',
                '為法務開發合約比對與專利翻譯工具，為主管建置工時查詢平台，也讓工程師能在網頁或 OpenCode 內檢查規格書。',
                '以 VLM 和 RAG 製作週報知識庫原型。另試行會議轉錄工具，因模型常誤判中英夾雜的技術術語，決定暫停開發。',
            ],
            changelog: [
                {
                    tag: 'new',
                    text: '參與硬體規格評估，部署地端模型與網頁聊天介面。透過 vLLM 優先排程緩解尖峰時段的排隊問題。',
                },
                {
                    tag: 'new',
                    text: '在 API Gateway 加入用量統計，估算等量外部 API 的費用，並依尖峰與離峰時段調整配額。',
                },
                {
                    tag: 'impact',
                    text: '約三到四成的工作時間用於內部技術諮詢，曾一對一協助 20 多位同事。另提供 OpenCode 免安裝套件、雙語指南與 CLI 查詢工具，協助馬來西亞廠區試行。',
                },
                {
                    tag: 'impact',
                    text: '為法務開發合約比對與專利翻譯工具，為主管建置工時查詢平台，也讓工程師能在網頁或 OpenCode 內檢查規格書。',
                },
                {
                    tag: 'improved',
                    text: '以 VLM 和 RAG 製作週報知識庫原型。另試行會議轉錄工具，因模型常誤判中英夾雜的技術術語，決定暫停開發。',
                },
            ],
            relatedProjectIds: [
                'pixart-genai-hub',
                'genai-enablement',
                'llm-usage-dashboard',
                'workforce-insight-platform',
                'ds-grammar-chk',
                'patent-translation-service',
                'legal-contract-comparison',
                'asc-merge-c-generator',
                'issue-kb',
                'auto-minutes-system',
            ],
        },
        {
            id: 'auo',
            type: 'past',
            version: 'v2.0',
            releaseTag: 'LTS',
            releaseSummary: '我獨立開發設備保養預測模型，協助多座工廠導入良率模型，並帶領實習生開發資料查詢助理。',
            company: 'AUO Corporation－先進製造中心',
            companyMeta: {
                ...COMPANIES.auo,
                description: '專注於顯示科技與智慧製造的跨國企業。',
                industry: '製造／顯示科技',
            },
            role: 'AI 工程師／專案負責人',
            period: '2021 年 8 月－2025 年 8 月',
            description: '2023 年起擔任專案負責人，帶領工程師與實習生釐清需求、整理製程資料、驗證模型，並協助各廠上線。',
            techStack: ['Python', 'Azure OpenAI (GPT-4)', 'PyTorch', 'SQL / Data Lake', 'RAG', 'FastAPI'],
            achievements: [
                '擔任產學合作案的公司端技術窗口，獨立開發 LSTM 模型。改善後，缺陷預測誤差（RMSE）降低 20%，每月約節省 90 人時。',
                '在專案中期接手良率模型的跨廠導入，統一資料格式並規劃驗證。整體專案在目標製程的良率提升 1.43%，缺陷減少 12.62%，每月約節省 300 人時。',
                '帶領實習生開發 GPT-4 資料查詢助理，讓工程師能直接提問，了解工廠 Data Lake 有哪些資料與指標。',
                '獲選友達智慧製造三級菁英人才。設備保養預測成果也獲公司核准為內部防禦性專利。',
            ],
            changelog: [
                {
                    tag: 'new',
                    text: '擔任產學合作案的公司端技術窗口，獨立開發 LSTM 模型。改善後，缺陷預測誤差（RMSE）降低 20%，每月約節省 90 人時。',
                },
                {
                    tag: 'impact',
                    text: '在專案中期接手良率模型的跨廠導入，統一資料格式並規劃驗證。整體專案在目標製程的良率提升 1.43%，缺陷減少 12.62%，每月約節省 300 人時。',
                },
                {
                    tag: 'new',
                    text: '帶領實習生開發 GPT-4 資料查詢助理，讓工程師能直接提問，了解工廠 Data Lake 有哪些資料與指標。',
                },
                {
                    tag: 'impact',
                    text: '獲選友達智慧製造三級菁英人才。設備保養預測成果也獲公司核准為內部防禦性專利。',
                },
            ],
            relatedProjectIds: ['auo-pm', 'auo-yield', 'auo-assistant'],
        },
        {
            id: 'academia-sinica',
            type: 'past',
            version: 'v1.0',
            releaseTag: 'Initial Release',
            releaseSummary: '我在中研院 GIS 中心整理臺灣地址資料，為後續研究建立一致的地址格式與抽樣檢查流程。',
            company: '中央研究院－GIS 中心',
            companyMeta: {
                ...COMPANIES.sinica,
                description: '臺灣重要的國家級學術研究機構。',
                industry: '學術研究',
            },
            role: '研究實習生',
            period: '2019 年 2 月－2019 年 7 月',
            description: '撰寫地址解析規則，並建立網頁介面，方便研究人員抽樣核對清理結果。',
            techStack: ['Python', 'Django', 'PostgreSQL', 'Data Cleaning'],
            achievements: [
                '用 Python 拆解地址欄位，搭配 PostgreSQL 比對資料，並以 Django 建立抽樣檢查介面。',
                '研究成果獲 TGIS 2019 最佳學生論文獎。',
            ],
            changelog: [
                {
                    tag: 'new',
                    text: '用 Python 拆解地址欄位，搭配 PostgreSQL 比對資料，並以 Django 建立抽樣檢查介面。',
                },
                {
                    tag: 'impact',
                    text: '研究成果獲 TGIS 2019 最佳學生論文獎。',
                },
            ],
            relatedProjectIds: ['address-normalization'],
        },
    ],
    projects: UNIFIED_PROJECTS.map((project) => ({
        id: project.id,
        category: project.category,
        timeline: project.timeline,
        visualType: project.visualType,
        period: project.period,
        companyId: project.companyId,
        heroBadges: project.heroBadges,
        heroImage: project.heroImage,
        techStack: project.techStack,
        media: project.media,
        link: project.link,
        ...project.translations.zh,
    })),
    education: [
        {
            school: '國立雲林科技大學',
            degree: '碩士',
            field: '工業工程與管理',
            period: '2019 - 2021',
            version: 'v0.2',
            releaseTag: 'Beta',
            thesis: '基於 R-tree 與 SPACE-MDL-LSTM 之大範圍人流預測效率改善研究',
            logo: COMPANIES.yuntech.logo,
        },
        {
            school: '國立雲林科技大學',
            degree: '學士',
            field: '工業工程與管理',
            period: '2015 - 2019',
            version: 'v0.1',
            releaseTag: 'Alpha',
            thesis: '彈性生產流程之機台派工最佳化研究',
            logo: COMPANIES.yuntech.logo,
        },
    ],
    awards: [
        {
            year: '2025',
            title: '智慧製造三級菁英人才',
            organization: '友達光電',
        },
        {
            year: '2020',
            title: '最佳學生論文獎',
            organization: '臺灣地理資訊學會年會暨學術研討會（TGIS）',
        },
        {
            year: '2019',
            title: '最佳學生論文獎',
            organization: '臺灣地理資訊學會年會暨學術研討會（TGIS）',
        },
    ],
    skills: USES.map((group) => ({
        category: group.titleZh,
        description: group.descriptionZh,
        items: group.tools.map((tool) => tool.nameZh),
    })),
};
