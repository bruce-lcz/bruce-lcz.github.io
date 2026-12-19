import { useLanguage } from '../context/LanguageContext';

const methods = {
    zh: [
        {
            title: '釐清需求，再選工具',
            description: '我會先看同事怎麼完成工作。重複的檔案轉換可以寫成 Skill，需要比對文件的法務團隊則適合用獨立介面。',
            tools: '需求分析 · 工具選擇',
        },
        {
            title: '先確認誰能看到哪些資料',
            description: '合約留在公司內網處理。主管查詢工時前，系統會依權限建立個別資料快照。',
            tools: '地端部署 · 權限控管',
        },
        {
            title: '讓工具配合既有流程',
            description: '研發工程師可以直接在 OpenCode 裡檢查規格書，其他同事則能透過網頁完成相同的檢查。',
            tools: 'MCP 整合 · 網頁應用',
        },
        {
            title: '用試行結果決定下一步',
            description: '我協助馬來西亞廠區試用 OpenCode。另一個會議轉錄專案則因技術術語辨識率不足，在試用後暫停開發。',
            tools: '使用者回饋 · 成效評估',
        },
    ],
    en: [
        {
            title: 'Choose the right tool',
            description: 'I start by watching how people work. A Skill can automate file conversions, while contract reviewers need a dedicated comparison view.',
            tools: 'Requirements · Tool selection',
        },
        {
            title: 'Define access before development',
            description: 'Contracts stay on the company network. For attendance queries, the system builds a separate data snapshot for each manager.',
            tools: 'On-premises deployment · Access control',
        },
        {
            title: 'Work with existing tools',
            description: 'Engineers can review datasheets directly in OpenCode through MCP. Other teams can run the same checks in a browser.',
            tools: 'MCP integration · Web apps',
        },
        {
            title: 'Decide what to expand',
            description: 'I helped the Malaysia site pilot OpenCode. In a separate trial, I paused work on meeting transcription when the model struggled with technical terms.',
            tools: 'User feedback · Evaluation',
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
                    {isZh ? '我如何開發 AI 工具' : 'How I build AI tools'}
                </h2>
                <p>
                    {isZh
                        ? '從同事每天要做的事開始，找出最值得改善的步驟。'
                        : 'I look for the steps that take the most effort in a team’s daily work.'}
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
