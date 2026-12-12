import { Hero } from './components/Hero';
import { WhatIActuallyBuild } from './components/WhatIActuallyBuild';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Awards } from './components/Awards';
const Home = () => {
    return (
        <div className="home-editorial">
            <Hero />

            <div className="home-sections">
                <Projects />
                <WhatIActuallyBuild />
                <Experience />
                <Skills />
                <Education />
                <Awards />
            </div>
        </div>
    );
};

import { LanguageProvider } from './context/LanguageContext';
import { MotionConfig } from 'framer-motion';

function App() {
    return (
        <MotionConfig reducedMotion="user">
            <LanguageProvider>
                <Home />
            </LanguageProvider>
        </MotionConfig>
    );
}

export default App;
