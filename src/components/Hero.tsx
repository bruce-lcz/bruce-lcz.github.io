import { ArrowDownRight, ArrowUpRight, FileDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Hero = () => {
    const { config, language } = useLanguage();
    const { identity, links, experience } = config;
    const isZh = language === 'zh';
    const currentRole = experience.find(({ type }) => type === 'current');
    const previousRole = experience.find(({ type }) => type === 'past');
    const currentCompany = currentRole?.id === 'pixart'
        ? (isZh ? '原相科技' : 'PixArt Imaging')
        : (currentRole?.company ?? 'PixArt Imaging');
    const previousCompany = previousRole?.id === 'auo'
        ? (isZh ? '友達光電' : 'AUO')
        : (previousRole?.company ?? 'AUO');

    return (
        <section className="profile-intro" id="profile" aria-labelledby="profile-name">
            <div className="profile-copy">
                <h1 className="profile-name" id="profile-name" translate="no">
                    {identity.name}
                </h1>
                <p className="profile-role">
                    {identity.role}
                </p>
                <p className="profile-summary">
                    {identity.about.join(isZh ? '' : ' ')}
                </p>

                <div className="profile-actions">
                    <a className="editorial-button editorial-button-primary" href="#projects">
                        {isZh ? '看代表作品' : 'Explore selected work'}
                        <ArrowDownRight size={17} aria-hidden="true" />
                    </a>
                    <a className="editorial-text-link" href="/resume/">
                        <FileDown size={16} aria-hidden="true" />
                        {isZh ? '查看履歷' : 'Resume and CV'}
                    </a>
                    <a
                        className="editorial-text-link profile-contact"
                        href={`mailto:${links.email}`}
                    >
                        {isZh ? '聯絡我' : 'Get in touch'}
                        <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                </div>
            </div>

            <aside className="profile-notes" aria-label={isZh ? '簡要經歷' : 'At a glance'}>
                <img
                    className="profile-avatar"
                    src={identity.avatar}
                    alt={identity.name}
                    width={320}
                    height={320}
                    fetchPriority="high"
                />
                <dl className="profile-history">
                    <div>
                        <dt>{isZh ? '現職' : 'Now'}</dt>
                        <dd>{currentCompany}</dd>
                    </div>
                    <div>
                        <dt>{isZh ? '曾任' : 'Previously'}</dt>
                        <dd>{previousCompany}</dd>
                    </div>
                    <div>
                        <dt>{isZh ? '所在地' : 'Based in'}</dt>
                        <dd>{isZh ? '台灣・新竹' : 'Hsinchu, Taiwan'}</dd>
                    </div>
                </dl>
            </aside>
        </section>
    );
};
