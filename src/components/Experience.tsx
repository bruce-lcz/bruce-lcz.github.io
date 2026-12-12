import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Experience = () => {
    const { config, language } = useLanguage();
    const isZh = language === 'zh';

    return (
        <section className="home-section career-preview" id="experience" aria-labelledby="career-title">
            <div className="section-heading">
                <div>
                    <p className="editorial-kicker">{isZh ? '職涯經歷' : 'Experience'}</p>
                    <h2 className="home-section-title" id="career-title">
                        {isZh ? '從智慧製造，到企業 AI。' : 'From smart manufacturing to enterprise AI.'}
                    </h2>
                </div>
                <a className="editorial-text-link all-work-link" href="/timeline/">
                    {isZh ? '完整經歷' : 'Full timeline'}
                    <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </div>

            <ol className="career-list">
                {config.experience.map((job) => (
                    <li key={job.id}>
                        <p className="career-period">{job.period}</p>
                        <div>
                            <h3>{job.role}</h3>
                            <p className="career-company">
                                {job.company}
                                {job.companyMeta?.industry ? ` · ${job.companyMeta.industry}` : ''}
                            </p>
                            <p className="career-description">{job.description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
};
