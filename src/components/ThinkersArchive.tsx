import React, { useState, useMemo } from 'react';
import { THINKERS } from '../data/thinkers';
import { ThinkerQuote } from '../types';
import { Search, Quote, Sparkles, Filter } from 'lucide-react';

export const ThinkersArchive: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTradition, setSelectedTradition] = useState<string>('All');

  const traditions = ['All', 'Scientific', 'Philosophical', 'Mystical', 'Mathematical', 'Eastern Wisdom'];

  const filteredThinkers = useMemo(() => {
    return THINKERS.filter((item: ThinkerQuote) => {
      const matchesTradition = selectedTradition === 'All' || item.tradition === selectedTradition;
      const matchesSearch =
        item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.commentary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesTradition && matchesSearch;
    });
  }, [searchQuery, selectedTradition]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-custom uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20">
            Historical & Scientific Corpus
          </span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-neutral-100">
          Wisdom Archive
        </h2>
        <p className="text-sm text-neutral-400 max-w-3xl leading-relaxed">
          From quantum physicists seeking universal equations to mystics touching unitive silence, discover how the keenest minds across civilizations conceptualized divine intelligence.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Tradition Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="w-3.5 h-3.5 text-neutral-500 shrink-0 mr-1" />
          {traditions.map((trad) => (
            <button
              key={trad}
              onClick={() => setSelectedTradition(trad)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedTradition === trad
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40 shadow-sm'
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {trad}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by thinker, keyword, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>
      </div>

      {/* Thinkers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredThinkers.map((item) => (
          <div
            key={item.id}
            className="group p-6 rounded-2xl border border-neutral-800/80 bg-neutral-950/70 hover:border-neutral-700 hover:bg-neutral-900/40 transition-all duration-300 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-cinzel text-lg font-bold text-neutral-100 group-hover:text-amber-200 transition-colors">
                      {item.author}
                    </h3>
                    <span className="text-xs text-neutral-500 font-mono-custom">
                      ({item.era})
                    </span>
                  </div>
                  <span className="text-[11px] font-mono-custom text-amber-400/90 uppercase tracking-wider block mt-0.5">
                    {item.tradition}
                  </span>
                </div>
                <Quote className="w-5 h-5 text-amber-500/40 group-hover:text-amber-400/70 transition-colors shrink-0" />
              </div>

              {/* Quote text */}
              <blockquote className="text-sm sm:text-base text-neutral-200 font-serif italic leading-relaxed pl-3 border-l-2 border-amber-500/40">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              {/* Commentary */}
              <p className="text-xs text-neutral-400 leading-relaxed bg-neutral-900/50 p-3.5 rounded-xl border border-neutral-800/60">
                {item.commentary}
              </p>
            </div>

            <div className="pt-2 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-neutral-500 italic">
                Source: {item.source}
              </span>
              <div className="flex items-center gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-neutral-900 text-neutral-400 border border-neutral-800 font-mono-custom"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {filteredThinkers.length === 0 && (
          <div className="col-span-full py-16 text-center text-neutral-500 space-y-2">
            <Sparkles className="w-6 h-6 mx-auto text-neutral-600" />
            <p className="text-sm">No perspectives match your inquiry search.</p>
          </div>
        )}
      </div>
    </div>
  );
};
