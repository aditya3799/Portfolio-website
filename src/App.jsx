import React from 'react';
import CustomCursor from './components/CustomCursor';
import StickySocials from './components/StickySocials';
import Header from './components/Header';
import Hero from './components/Hero';
import SkillsMatrix from './components/SkillsMatrix';
import ExperienceTimeline from './components/ExperienceTimeline';
import EducationSection from './components/EducationSection';
import ResearchSection from './components/ResearchSection';
import ProjectsBento from './components/ProjectsBento';
import BeyondTerminal from './components/BeyondTerminal';
import Footer from './components/Footer';
import DataNexus from './components/DataNexus';
import ContributionGraph from './components/ContributionGraph';

function App() {
  return (
    <div className="relative min-h-screen selection:bg-peacock selection:text-white z-0">
      
      {/* Dynamic Ambient Background */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-midnight">
        {/* Subtle Grid Overlay */}
        <div className="absolute inset-0 bg-grid-custom opacity-30"></div>
        
        {/* Glowing Graphic Blobs (Massive Dark Aurora) */}
        <div className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-peacock/5 blur-[150px] mix-blend-screen animate-blob pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-olive/5 blur-[150px] mix-blend-screen animate-blob-slow pointer-events-none"></div>
        <div className="absolute top-[20%] left-[30%] w-[60vw] h-[60vw] rounded-full bg-purple-900/5 blur-[150px] mix-blend-screen animate-blob pointer-events-none" style={{ animationDelay: '2s' }}></div>
        
        {/* Full-Screen Data Nexus */}
        <DataNexus />
      </div>

      <CustomCursor />
      <StickySocials />
      <Header />
      <main>
        <Hero />
        <SkillsMatrix />
        <ExperienceTimeline />
        <ResearchSection />
        <EducationSection />
        <ProjectsBento />
        <BeyondTerminal />
        <ContributionGraph />
      </main>
      <Footer />
    </div>
  );
}

export default App;
