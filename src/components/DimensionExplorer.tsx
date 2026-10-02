import React, { useState } from 'react';
import { DIMENSIONS } from '../data/dimensions';
import { Dimension } from '../types';
import { Clock, Binary, Eye, Network, Sparkles, Compass, ChevronRight, Quote, BookOpen, Layers } from 'lucide-react';

interface DimensionExplorerProps {
  onSelectInteractive?: (dimensionId: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Clock,
  Binary,
  Eye,
  Network,
  Sparkles,
  Compass,
};

export const DimensionExplorer: React.FC<DimensionExplorerProps> = ({ onSelectInteractive }) => {
  const [selectedDimension, setSelectedDimension] = useState<Dimension>(DIMENSIONS[0]);

  return (
    <div className="space-y-12">
      {/* Hero statement */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs tracking-wider uppercase">
          <Sparkles className="w-3 h-3" />
          The Fundamental Question
        </div>
        <h1 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-b from-neutral-100 via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
          How Does God Think?
        </h1>
        <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
          From Spinoza and Einstein to ancient Upanishads and modern quantum mechanics, thinkers have probed whether divine intelligence resembles a human mind with thoughts, or something vastly more unified, simultaneous, and profound.
        </p>
      </div>

      {/* Grid of 6 Dimensions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {DIMENSIONS.map((dim) => {
          const Icon = iconMap[dim.iconName] || Compass;
          const isSelected = selectedDimension.id === dim.id;

          return (
            <div
              key={dim.id}
              onClick={() => setSelectedDimension(dim)}
              className={`group relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                isSelected
                  ? 'bg-neutral-900/90 border-amber-500/60 shadow-xl shadow-amber-500/5 ring-1 ring-amber-500/30'
                  : 'bg-neutral-950/60 border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900/40'
              }`}
            >
              {/* Subtle accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all pointer-events-none" />

              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl border transition-colors ${
                  isSelected 
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' 
                    : 'bg-neutral-900 border-neutral-800 text-neutral-400 group-hover:text-amber-300 group-hover:border-neutral-700'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono-custom text-neutral-500 uppercase tracking-wider">
                  {dim.tradition.split(',')[0]}
                </span>
              </div>

              <h3 className="font-cinzel text-lg font-bold text-neutral-100 group-hover:text-amber-200 transition-colors">
                {dim.title}
              </h3>
              <p className="text-xs text-amber-400/80 font-medium mb-2">
                {dim.subtitle}
              </p>
              <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed mb-4">
                {dim.summary}
              </p>

              <div className="flex items-center text-xs font-medium text-amber-400/90 group-hover:translate-x-1 transition-transform">
                <span>Explore perspective</span>
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Dimension Deep Dive */}
      <div className="rounded-2xl border border-amber-500/30 bg-neutral-900/60 backdrop-blur-md p-6 sm:p-8 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono-custom uppercase tracking-widest text-amber-400">
                Pillar of Inquiry
              </span>
              <span className="text-neutral-600">•</span>
              <span className="text-xs text-neutral-400">{selectedDimension.tradition}</span>
            </div>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-neutral-100">
              {selectedDimension.title}
            </h2>
            <p className="text-sm sm:text-base text-amber-200/90 mt-1 italic">
              {selectedDimension.subtitle} &mdash; {selectedDimension.tagline}
            </p>
          </div>

          {onSelectInteractive && (
            <button
              onClick={() => {
                if (selectedDimension.id === 'timelessness') onSelectInteractive('spacetime');
                else if (selectedDimension.id === 'mathematics') onSelectInteractive('geometry');
                else onSelectInteractive('human-divine');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-medium shadow-sm transition-all whitespace-nowrap self-start md:self-auto"
            >
              <Layers className="w-4 h-4 text-amber-400" />
              Launch Interactive Simulation
            </button>
          )}
        </div>

        {/* Deep Dive Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs uppercase tracking-wider font-mono-custom text-neutral-400 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              Philosophical & Scientific Exegesis
            </h4>

            <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
              {selectedDimension.deepDive.map((paragraph, idx) => (
                <p key={idx} className="bg-neutral-950/40 p-4 rounded-xl border border-neutral-800/80">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Metaphor Spotlight */}
            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-amber-950/20 to-neutral-900 border border-amber-500/20 space-y-2">
              <div className="text-xs font-mono-custom uppercase tracking-wider text-amber-300">
                Intuitive Parable / Metaphor
              </div>
              <p className="text-sm text-neutral-200 italic font-serif">
                &ldquo;{selectedDimension.metaphor}&rdquo;
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Key Quote */}
            <div className="p-5 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-3">
              <Quote className="w-6 h-6 text-amber-400/60" />
              <blockquote className="text-sm text-neutral-200 italic leading-relaxed">
                &ldquo;{selectedDimension.keyQuote.text}&rdquo;
              </blockquote>
              <div className="pt-2 border-t border-neutral-800/60 text-xs">
                <div className="font-semibold text-amber-200">
                  {selectedDimension.keyQuote.author}
                </div>
                {selectedDimension.keyQuote.source && (
                  <div className="text-neutral-500 mt-0.5">
                    {selectedDimension.keyQuote.source}
                  </div>
                )}
              </div>
            </div>

            {/* Key Concepts */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-mono-custom text-neutral-400">
                Core Conceptual Framework
              </h4>
              <div className="space-y-2.5">
                {selectedDimension.keyConcepts.map((concept, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg bg-neutral-950/50 border border-neutral-800/80">
                    <span className="text-xs font-bold text-amber-300 font-mono-custom block mb-1">
                      {concept.term}
                    </span>
                    <p className="text-xs text-neutral-400 leading-normal">
                      {concept.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
