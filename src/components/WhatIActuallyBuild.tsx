import { useLanguage } from '../context/LanguageContext';

const methods = {
    zh: [
        {
            title: '先處理資料與權限邊界',
            description: '從實際工作流程找出敏感資料、唯讀範圍與需要人工確認的步驟。',
            tools: '依角色控管權限 · 人工複核',
        },
        {
            title: '依任務選擇模型與工具',
            description: '組合地端 vLLM、OCR、ASR、VLM、RAG 或受控 SQL，解決特定任務。',
            tools: 'vLLM · OCR · RAG · VLM · SQL',
        },
        {
            title: '把系統整合進日常工作',
            description: '整合 FastAPI 服務與舊格式資料，為團隊提供可持續使用的介面。',
            tools: 'Python · FastAPI · 內部應用',
        },
        {
            title: '讓系統可檢查、可維護',
            description: '量測推論效能、驗證輸出並保留來源，再依使用者回饋改善。',
            tools: 'LLMOps · 輸出驗證 · 來源追溯',
        },
    ],
    en: [
        {
            title: 'Start with data and access',
            description: 'Map sensitive information, read-only boundaries, and the points where people stay in control.',
            tools: 'Role-scoped access · Human review',
        },
        {
            title: 'Pick tools for the task',
            description: 'Combine on-prem vLLM, OCR, ASR, VLM, RAG, or guarded SQL to meet a specific need.',
            tools: 'vLLM · OCR · RAG · VLM · SQL',
        },
        {
            title: 'Fit the system into the workflow',
            description: 'Connect FastAPI services and legacy data to interfaces teams can use day to day.',
            tools: 'Python · FastAPI · Internal applications',
        },
        {
            title: 'Make the system verifiable',
            description: 'Measure inference, validate outputs, preserve source references, and improve against real feedback.',
            tools: 'LLMOps · Validation · Traceability',
        },
    ],
} as const;

export const WhatIActuallyBuild = () => {
    const { language } = useLanguage();
    const isZh = language === 'zh';
    const content = methods[language];

    return (
        <section className="home-section work-method" id="what-i-build" aria-labelledby="method-title">
            <div className="section-heading method-heading">
                <h2 className="home-section-title" id="method-title">
                    {isZh ? '從真實工作流程開始。' : 'Start with the work itself.'}
                </h2>
                <p>
                    {isZh
                        ? '先弄清楚資料、權限和使用情境，再決定如何使用模型。'
                        : 'Understand the data, access, and people involved before choosing a model.'}
                </p>
            </div>

            <ol className="method-list">
                {content.map((step, index) => (
                    <li key={step.title}>
                        <span className="method-index" aria-hidden="true">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                            <p className="method-tools">{step.tools}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
};
