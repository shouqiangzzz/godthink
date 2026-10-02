import React, { useState } from 'react';
import { celestialAudio } from '../utils/audio';
import { Volume2, VolumeX, Sparkles, Compass, Brain, Clock, Binary, BookOpen, PenTool } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isPlayingSound, setIsPlayingSound] = useState(false);

  const toggleSound = () => {
    const playing = celestialAudio.toggle();
    setIsPlayingSound(playing);
  };

  const navItems = [
    { id: 'dimensions', label: 'Dimensions of Mind', icon: Brain },
    { id: 'spacetime', label: 'Spacetime Tapestry', icon: Clock },
    { id: 'geometry', label: 'Mathematical Logos', icon: Binary },
    { id: 'human-divine', label: 'Perspective Shift', icon: Compass },
    { id: 'experiments', label: 'Thought Experiments', icon: Sparkles },
    { id: 'thinkers', label: 'Wisdom Archive', icon: BookOpen },
    { id: 'contemplation', label: 'Contemplation', icon: PenTool },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-neutral-950/80 border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div 
            onClick={() => setActiveTab('dimensions')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-indigo-500/20 border border-amber-500/40 flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:border-amber-400 transition-all duration-300">
              <span className="text-xl">🌌</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-cinzel text-lg font-bold tracking-wider bg-gradient-to-r from-amber-200 via-amber-100 to-amber-400 bg-clip-text text-transparent">
                  GODTHINK
                </span>
                <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-mono-custom">
                  Inquiry
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-light italic">
                &ldquo;How does God think?&rdquo;
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30 shadow-sm'
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-neutral-500'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions: Ambient Audio & Repo Link */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSound}
              title={isPlayingSound ? 'Mute celestial drone' : 'Play celestial harmonic drone'}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-all duration-300 ${
                isPlayingSound
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-md shadow-amber-500/20 animate-pulse'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
              }`}
            >
              {isPlayingSound ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Celestial Drone: ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
                  <span className="hidden sm:inline">Celestial Drone</span>
                </>
              )}
            </button>

            <a
              href="https://github.com/shouqiangzzz/godthink"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              <span className="font-mono-custom text-[11px] text-neutral-400">shouqiangzzz/godthink</span>
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Horizontal Nav Scroll */}
        <div className="flex xl:hidden overflow-x-auto py-2 border-t border-neutral-900/80 gap-1 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-neutral-500'}`} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
