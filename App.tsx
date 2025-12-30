import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { Workshops } from './components/Workshops';
import { LearnersCarousel } from './components/LearnersCarousel';
import { SocialProofCarousel } from './components/SocialProofCarousel';
import { SocialWall } from './components/SocialWall';
import { UpskillSection } from './components/UpskillSection';
import { CommunityEvents } from './components/CommunityEvents';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { Providers } from './components/Providers';

const App: React.FC = () => {
  return (
    <Providers>
      <div className="min-h-screen font-sans transition-colors duration-300 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 selection:bg-growth-lime selection:text-white">
        <Navbar />
        <main className="w-full">
          <Hero />
          <StatsSection />
          <Workshops />
          <LearnersCarousel />
          <SocialProofCarousel />
          <UpskillSection />
          <SocialWall />
          <CommunityEvents />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Providers>
  );
};

export default App;