import { USES } from './uses';
import { Config } from './types';
import { PERSONAL_INFO, SOCIAL_LINKS, COMPANIES } from './common';
import { UNIFIED_PROJECTS } from './projects';

export const configEn: Config = {
    identity: {
        name: PERSONAL_INFO.name,
        role: 'AI Application Engineer · Enterprise AI & Deployment',
        tagline: 'I build AI tools for R&D, legal and manufacturing teams.',
        about: [
            'At PixArt, I built and now run our internal LLM platform. I develop tools for datasheet review, contract comparison and attendance queries.',
            'Previously at AUO, I developed a preventive maintenance model and deployed a yield optimization model across factories.',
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
            releaseSummary: 'I built PixArt’s first internal LLM platform and developed applications with engineering, legal, Design Support and management teams.',
            company: 'PixArt Imaging Inc.',
            companyMeta: {
                ...COMPANIES.pixart,
                description: 'A global fabless semiconductor company focused on CMOS image sensors and related IC design.',
                industry: 'Semiconductor / IC Design',
            },
            role: 'Information Engineer (Generative AI / LLM Projects)',
            period: 'Aug 2025 - Present',
            description: 'I manage on-premises inference, the API gateway and usage quotas. I also support OpenCode users at headquarters and the pilot in Malaysia.',
            techStack: ['Python', 'FastAPI', 'vLLM', 'OpenCode & MCP', 'NL2SQL', 'Docker'],
            achievements: [
                'Helped size the hardware, deployed models on site and built a web chat interface. Used vLLM priority scheduling to manage peak demand.',
                'Added usage reporting to the API gateway, estimated equivalent external API costs and set separate quotas for peak and off-peak hours.',
                'Spent 30–40% of my time advising teams and worked individually with 20+ colleagues. Supplied a portable OpenCode package, bilingual guides and CLI tools for the Malaysia pilot.',
                'Built contract comparison and patent translation tools for legal staff, an attendance dashboard for managers and datasheet checks for engineers.',
                'Prototyped a searchable weekly report archive with a VLM and RAG. Paused a separate transcription trial when the model repeatedly missed technical terms in bilingual meetings.',
            ],
            changelog: [
                {
                    tag: 'new',
                    text: 'Helped size the hardware, deployed models on site and built a web chat interface. Used vLLM priority scheduling to manage peak demand.',
                },
                {
                    tag: 'new',
                    text: 'Added usage reporting to the API gateway, estimated equivalent external API costs and set separate quotas for peak and off-peak hours.',
                },
                {
                    tag: 'impact',
                    text: 'Spent 30–40% of my time advising teams and worked individually with 20+ colleagues. Supplied a portable OpenCode package, bilingual guides and CLI tools for the Malaysia pilot.',
                },
                {
                    tag: 'impact',
                    text: 'Built contract comparison and patent translation tools for legal staff, an attendance dashboard for managers and datasheet checks for engineers.',
                },
                {
                    tag: 'improved',
                    text: 'Prototyped a searchable weekly report archive with a VLM and RAG. Paused a separate transcription trial when the model repeatedly missed technical terms in bilingual meetings.',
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
            releaseSummary: 'I developed a maintenance forecasting model, rolled out a yield model across factories and mentored interns building a data assistant.',
            company: 'AUO Corporation - Advanced Manufacturing Center',
            companyMeta: {
                ...COMPANIES.auo,
                description: 'A global company specializing in display technology and smart manufacturing.',
                industry: 'Manufacturing / Display Technology',
            },
            role: 'AI Engineer / Project Leader',
            period: 'Aug 2021 - Aug 2025',
            description: 'As project leader from 2023 to 2025, I led engineers and interns through requirements analysis, data preparation, model validation and deployment.',
            techStack: ['Python', 'Azure OpenAI (GPT-4)', 'PyTorch', 'SQL / Data Lake', 'RAG', 'FastAPI'],
            achievements: [
                'As AUO’s technical contact for a university partnership, I independently built an LSTM model that reduced defect prediction RMSE by 20% and saved about 90 hours a month.',
                'Joined an existing yield project to adapt data pipelines and validation for new sites. Across the target processes, the project raised yield by 1.43%, reduced defects by 12.62% and saved about 300 hours per month.',
                'Led interns in building a GPT-4 assistant that helps engineers discover available factory data and metrics in plain language.',
                'Received AUO’s Smart Manufacturing Level 3 Elite Talent recognition. AUO approved the maintenance forecasting work as an internal defensive patent.',
            ],
            changelog: [
                {
                    tag: 'new',
                    text: 'As AUO’s technical contact for a university partnership, I independently built an LSTM model that reduced defect prediction RMSE by 20% and saved about 90 hours a month.',
                },
                {
                    tag: 'impact',
                    text: 'Joined an existing yield project to adapt data pipelines and validation for new sites. Across the target processes, the project raised yield by 1.43%, reduced defects by 12.62% and saved about 300 hours per month.',
                },
                {
                    tag: 'new',
                    text: 'Led interns in building a GPT-4 assistant that helps engineers discover available factory data and metrics in plain language.',
                },
                {
                    tag: 'impact',
                    text: 'Received AUO’s Smart Manufacturing Level 3 Elite Talent recognition. AUO approved the maintenance forecasting work as an internal defensive patent.',
                },
            ],
            relatedProjectIds: ['auo-pm', 'auo-yield', 'auo-assistant'],
        },
        {
            id: 'academia-sinica',
            type: 'past',
            version: 'v1.0',
            releaseTag: 'Initial Release',
            releaseSummary: 'At the GIS Center, I standardized Taiwanese addresses and set up a sampling process to check the results.',
            company: 'Academia Sinica - GIS Center',
            companyMeta: {
                ...COMPANIES.sinica,
                description: "Taiwan's leading academic research institution.",
                industry: 'Academic Research',
            },
            role: 'Research Intern',
            period: 'Feb 2019 - Jul 2019',
            description: 'I wrote address parsing rules and built a web interface for researchers to review samples.',
            techStack: ['Python', 'Django', 'PostgreSQL', 'Data Cleaning'],
            achievements: [
                'Parsed addresses with Python, checked them against PostgreSQL reference data and built a Django review interface.',
                'Won the Best Student Paper Award at TGIS 2019.',
            ],
            changelog: [
                {
                    tag: 'new',
                    text: 'Parsed addresses with Python, checked them against PostgreSQL reference data and built a Django review interface.',
                },
                {
                    tag: 'impact',
                    text: 'Won the Best Student Paper Award at TGIS 2019.',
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
        ...project.translations.en,
    })),
    education: [
        {
            school: 'National Yunlin University of Science and Technology',
            degree: "Master's Degree",
            field: 'Industrial Engineering and Management',
            period: '2019 - 2021',
            version: 'v0.2',
            releaseTag: 'Beta',
            thesis: 'Improve the Predicted Efficiency of Crowd Flow in Large Areas Based on the R-tree and the SPACE-MDL-LSTM',
            logo: COMPANIES.yuntech.logo,
        },
        {
            school: 'National Yunlin University of Science and Technology',
            degree: "Bachelor's Degree",
            field: 'Industrial Engineering and Management',
            period: '2015 - 2019',
            version: 'v0.1',
            releaseTag: 'Alpha',
            thesis: 'Optimization of machine dispatching in flexible production processes',
            logo: COMPANIES.yuntech.logo,
        },
    ],
    awards: [
        {
            year: '2025',
            title: 'Smart Manufacturing Level 3 Elite Talent',
            organization: 'AUO Corporation',
        },
        {
            year: '2020',
            title: 'Best Student Paper Award',
            organization: 'Taiwan Geographic Information Society Conference (TGIS)',
        },
        {
            year: '2019',
            title: 'Best Student Paper Award',
            organization: 'Taiwan Geographic Information Society Conference (TGIS)',
        },
    ],
    skills: USES.map((group) => ({
        category: group.titleEn,
        description: group.descriptionEn,
        items: group.tools.map((tool) => tool.name),
    })),
};
