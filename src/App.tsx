import React, { useState } from 'react';
import { CosmicBackground } from './components/CosmicBackground';
import { Navbar } from './components/Navbar';
import { DimensionExplorer } from './components/DimensionExplorer';
import { SpacetimeSimulator } from './components/SpacetimeSimulator';
import { CosmicGeometry } from './components/CosmicGeometry';
import { HumanVsDivine } from './components/HumanVsDivine';
import { ThoughtExperiments } from './components/ThoughtExperiments';
import { ThinkersArchive } from './components/ThinkersArchive';
import { ContemplationJournal } from './components/ContemplationJournal';
import { Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dimensions');

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col relative selection:bg-amber-500/30 selection:text-amber-200">
      {/* Dynamic Cosmic Web Background Canvas */}
      <CosmicBackground />

      {/* Main Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 z-10">
        {activeTab === 'dimensions' && (
          <DimensionExplorer onSelectInteractive={(id) => setActiveTab(id)} />
        )}
        {activeTab === 'spacetime' && <SpacetimeSimulator />}
        {activeTab === 'geometry' && <CosmicGeometry />}
        {activeTab === 'human-divine' && <HumanVsDivine />}
        {activeTab === 'experiments' && <ThoughtExperiments />}
        {activeTab === 'thinkers' && <ThinkersArchive />}
        {activeTab === 'contemplation' && <ContemplationJournal />}
      </main>

      {/* Footer */}
      <footer className="z-10 border-t border-neutral-900 bg-neutral-950/80 backdrop-blur-md py-8 mt-12 text-center text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="font-cinzel text-neutral-300 font-bold tracking-widest">
              GODTHINK
            </span>
            <span>&bull;</span>
            <span className="italic font-serif text-neutral-400">
              &ldquo;How does God think?&rdquo;
            </span>
          </div>

          <p className="max-w-xl mx-auto text-[11px] text-neutral-500 leading-relaxed">
            An open contemplative inquiry inspired by the repository{' '}
            <a
              href="https://github.com/shouqiangzzz/godthink"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400/80 hover:text-amber-300 underline underline-offset-2"
            >
              shouqiangzzz/godthink
            </a>
            . Synthesizing Spinoza, Einsteinian physics, Advaita non-duality, Logos geometry, and timeless philosophy.
          </p>

          <div className="flex items-center justify-center gap-1 text-[11px] text-neutral-600">
            <span>Crafted with cosmic wonder</span>
            <Sparkles className="w-3 h-3 text-amber-500/60" />
            <span>and reverence for the mystery</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
