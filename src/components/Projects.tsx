import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const selectedProjectIds = [
    'ds-grammar-chk',
    'auo-yield',
    'llm-usage-dashboard',
] as const;

export const Projects = () => {
    const { config, language } = useLanguage();
    const selectedProjects = selectedProjectIds
        .map((id) => config.projects.find((project) => project.id === id))
        .filter((project) => project !== undefined);
    const isZh = language === 'zh';

    return (
        <section className="home-section selected-work" id="projects" aria-labelledby="selected-work-title">
            <div className="section-heading">
                <div>
                    <p className="editorial-kicker">{isZh ? '精選作品' : 'Selected work'}</p>
                    <h2 className="home-section-title" id="selected-work-title">
                        {isZh ? '讓技術解決實際工作的問題。' : 'Technology applied to real work.'}
                    </h2>
                </div>
                <a className="editorial-text-link all-work-link" href="/projects/">
                    {isZh ? '全部案例' : 'All case studies'}
                    <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </div>

            {selectedProjects.length > 0 ? (
                <ol className="work-list">
                    {selectedProjects.map((project) => {
                        const details = project;

                        return (
                            <li key={project.id}>
                                <a className="work-link" href={`/projects/${project.id}/`}>
                                    <span className="work-copy">
                                        <span className="work-title">{details.title}</span>
                                        <span className="work-description">{details.shortDescription}</span>
                                    </span>
                                    <span className="work-company">
                                        {details.company ?? details.companyName ?? 'Independent'}
                                    </span>
                                    <ArrowUpRight className="work-arrow" size={18} aria-hidden="true" />
                                </a>
                            </li>
                        );
                    })}
                </ol>
            ) : (
                <p>{isZh ? '專案案例即將更新。' : 'Project case studies will be available soon.'}</p>
            )}
        </section>
    );
};
