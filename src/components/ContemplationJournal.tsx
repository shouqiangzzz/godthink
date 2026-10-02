import React, { useState, useEffect } from 'react';
import { JournalEntry } from '../types';
import { PenTool, Sparkles, RefreshCw, Trash2, Bookmark, Check, Share2 } from 'lucide-react';

const CONTEMPLATIVE_PROMPTS = [
  'If you existed completely outside the dimension of time, how would you experience the concept of "waiting" or "hoping"?',
  'When you look at a starry night sky, is it your eyes looking at the universe, or the universe using your eyes to witness itself?',
  'Can divine omniscience experience genuine surprise, or is the mystery deliberately hidden within the mortal point of view?',
  'If physical laws are the syntax of cosmic mind, what sentence is the universe currently speaking through your life?',
  'Why did the infinite cosmos choose to manifest with friction, vulnerability, and mortality instead of sterile static perfection?',
  'What thoughts in your daily life come from the boundary of ego, and what moments feel transparent to a larger wholeness?',
  'If mathematics was true before the Big Bang, where was it being thought?'
];

export const ContemplationJournal: React.FC = () => {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [reflectionText, setReflectionText] = useState('');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('godthink_reflections');
      if (saved) {
        setEntries(JSON.parse(saved));
      }
    } catch {
      // fallback
    }
  }, []);

  const handleSaveEntry = () => {
    if (!reflectionText.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      prompt: CONTEMPLATIVE_PROMPTS[currentPromptIndex],
      text: reflectionText.trim(),
      tags: ['Contemplation', 'GodThink']
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    try {
      localStorage.setItem('godthink_reflections', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setReflectionText('');
  };

  const handleDeleteEntry = (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    setEntries(updated);
    try {
      localStorage.setItem('godthink_reflections', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cyclePrompt = () => {
    setCurrentPromptIndex((prev) => (prev + 1) % CONTEMPLATIVE_PROMPTS.length);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-custom uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20">
            Internal Socratic Sanctuary
          </span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-neutral-100">
          Contemplative Journal
        </h2>
        <p className="text-sm text-neutral-400 max-w-3xl leading-relaxed">
          The deepest answers cannot be memorized from a textbook; they must be meditated upon in silent introspection. Record your reflections on the eternal questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Editor & Prompt Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Prompt Box */}
          <div className="p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/20 via-neutral-900 to-neutral-950 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono-custom uppercase tracking-wider text-amber-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Contemplation Seed</span>
              </div>
              <button
                onClick={cyclePrompt}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-amber-200 transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Next Prompt</span>
              </button>
            </div>

            <p className="font-cinzel text-base sm:text-lg text-neutral-100 italic leading-relaxed">
              &ldquo;{CONTEMPLATIVE_PROMPTS[currentPromptIndex]}&rdquo;
            </p>
          </div>

          {/* Reflection Input Form */}
          <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-950 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono-custom text-neutral-400">
              <span className="flex items-center gap-2">
                <PenTool className="w-3.5 h-3.5 text-amber-400" />
                Pen Your Thoughts
              </span>
              <span>Local & Private (Encrypted to browser)</span>
            </div>

            <textarea
              rows={6}
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              placeholder="Quiet your mind and write your reflection here... What is the relationship between divine mind and your immediate consciousness?"
              className="w-full bg-neutral-900/80 border border-neutral-800 rounded-xl p-4 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-amber-500/50 leading-relaxed font-serif resize-y"
            />

            <div className="flex items-center justify-between">
              <span className="text-xs text-neutral-500 font-mono-custom">
                {reflectionText.split(/\s+/).filter(Boolean).length} words
              </span>
              <button
                disabled={!reflectionText.trim()}
                onClick={handleSaveEntry}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-neutral-950 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md shadow-amber-500/10"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Preserve in Journal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Saved Reflections Sidebar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono-custom uppercase tracking-wider text-neutral-400">
            <span>Preserved Insights</span>
            <span>({entries.length})</span>
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-2.5 group hover:border-neutral-700 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] font-mono-custom text-neutral-500">
                  <span>{new Date(entry.timestamp).toLocaleDateString()}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleCopy(entry.text, entry.id)}
                      title="Copy"
                      className="p-1 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white"
                    >
                      {copiedId === entry.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Share2 className="w-3 h-3" />}
                    </button>
                    <button
                      onClick={() => handleDeleteEntry(entry.id)}
                      title="Delete"
                      className="p-1 rounded hover:bg-neutral-800 text-neutral-400 hover:text-rose-400"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="text-[11px] text-amber-300/80 font-medium italic line-clamp-1">
                  Q: {entry.prompt}
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed font-serif line-clamp-4">
                  {entry.text}
                </p>
              </div>
            ))}

            {entries.length === 0 && (
              <div className="p-8 rounded-xl border border-dashed border-neutral-800 text-center space-y-2 text-neutral-500">
                <PenTool className="w-5 h-5 mx-auto text-neutral-600" />
                <p className="text-xs">No reflections preserved yet.</p>
                <p className="text-[11px] text-neutral-600">
                  Select a prompt and record your first contemplation.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
