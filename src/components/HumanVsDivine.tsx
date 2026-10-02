import React, { useState } from 'react';
import { User, Sparkles, ArrowRightLeft, ShieldAlert, Heart, Eye } from 'lucide-react';

interface Scenario {
  id: string;
  title: string;
  context: string;
  humanThinking: string;
  humanEmotion: string;
  divineThinking: string;
  divineTruth: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'falling-leaf',
    title: 'An Autumn Leaf Falls to the Earth',
    context: 'A maple leaf turns amber, detaches from a branch in an October breeze, and lands in damp soil.',
    humanThinking: 'Linear decay: "Summer is dead; winter approaches. Entropy is taking away beauty and life."',
    humanEmotion: 'Melancholy, awareness of mortality, passage of fleeting time.',
    divineThinking: 'Recirculation of stellar carbon: The leaf is not departing life; it is enriching the soil to nourish root mycelium that will feed spring blossoms.',
    divineTruth: 'In the eternal tapestry, the branch, the falling leaf, the decomposition, and the future sapling are one continuous biological dance.'
  },
  {
    id: 'suffering',
    title: 'A Person Experiences Heartbreak or Loss',
    context: 'A deeply cherished relationship ends or a loved one passes away.',
    humanThinking: 'Why me? How could this happen? If God is good, why would this pain be permitted?',
    humanEmotion: 'Grief, betrayal, anger, vulnerability, fragmentation of identity.',
    divineThinking: 'The breaking open of the shell of ego: Pain is the price of genuine freedom and vulnerability. Without the boundary of mortal loss, devotion and love cannot exist.',
    divineTruth: 'Divine consciousness does not stand aloof from the weeping person; it weeps within them as their very heart, experiencing the sacred depth of loving another.'
  },
  {
    id: 'supernova',
    title: 'A Massive Star Catastrophically Explodes',
    context: 'A supergiant star collapses under gravity, igniting in a hypernova that destroys all surrounding planets.',
    humanThinking: 'Apocalyptic cosmic catastrophe: total annihilation and violent destruction.',
    humanEmotion: 'Terror at the ruthless, indifferent ferocity of the cosmos.',
    divineThinking: 'Cosmic alchemy: Without stellar explosions, no element heavier than helium would exist. The explosion generates gold, calcium, and iron.',
    divineTruth: 'Destruction is genesis in disguise. The atoms that form human eyes, thoughts, and bone marrow are the shattered debris of this exact explosion.'
  },
  {
    id: 'decision',
    title: 'Agonizing Over a Critical Life Decision',
    context: 'A young adult sits awake at 2 AM deciding between two diverging career and life paths.',
    humanThinking: 'Analysis paralysis: "What if I make the wrong choice and ruin my life forever? Which path is the best?"',
    humanEmotion: 'Anxiety, FOMO (fear of missing out), weight of regret.',
    divineThinking: 'Freedom in self-expression: There is no single scripted script you are being tested on. The universe desires to discover what happens when you choose courageously.',
    divineTruth: 'Every choice carves a unique path of self-knowledge. Both paths return to the same infinite ocean of Being.'
  }
];

export const HumanVsDivine: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(SCENARIOS[0]);
  const [activeLens, setActiveLens] = useState<'both' | 'human' | 'divine'>('both');

  const comparativeAxes = [
    {
      axis: 'Temporal Reality',
      human: 'Sequential: Fleeting "now" pinned between a vanishing past and an unknown future.',
      divine: 'Simultaneous: All spacetime coordinates eternally co-present in immutable wholeness.'
    },
    {
      axis: 'Epistemology (Knowing)',
      human: 'Inferential: Gathers data, deduces through logic, forgets, remains uncertain.',
      divine: 'Direct Being: Reality is not studied from outside; reality is self-aware from within.'
    },
    {
      axis: 'Relationship to the Other',
      human: 'Dualistic: "I" versus "Thou"; self against world; us against them.',
      divine: 'Non-Dual: No external other. All beings are fingers of the same singular hand.'
    },
    {
      axis: 'Motivation & Purpose',
      human: 'Acquisitive: Motivated by scarcity, survival, legacy, comfort, and fear.',
      divine: 'Expressive (Lila): Radiating boundless existence without need or lack, like sunlight.'
    },
    {
      axis: 'Judgment & Morality',
      human: 'Conditional: Evaluates through tribal norms, guilt, revenge, and retribution.',
      divine: 'Ontological Grace: Causes rain to fall on the just and the unjust alike; holding all in existence.'
    }
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-custom uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20">
            The Perspective Shift
          </span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-neutral-100">
          Human Mind vs Divine Mind
        </h2>
        <p className="text-sm text-neutral-400 max-w-3xl leading-relaxed">
          How does the finite mind perceive events compared to infinite awareness? When we anthropomorphize God, we project our fears, plans, and linear judgments onto an intelligence whose reality is wholeness.
        </p>
      </div>

      {/* Interactive Scenario Lens Switcher */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-cinzel text-base sm:text-lg font-bold text-neutral-200 flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-amber-400" />
            Examine Scenarios Through Dual Lenses
          </h3>

          <div className="flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800 text-xs">
            <button
              onClick={() => setActiveLens('both')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeLens === 'both' ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40' : 'text-neutral-400'
              }`}
            >
              Side-by-Side
            </button>
            <button
              onClick={() => setActiveLens('human')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeLens === 'human' ? 'bg-neutral-800 text-neutral-200 border border-neutral-700' : 'text-neutral-400'
              }`}
            >
              Human Lens
            </button>
            <button
              onClick={() => setActiveLens('divine')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeLens === 'divine' ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/40' : 'text-neutral-400'
              }`}
            >
              Divine Lens
            </button>
          </div>
        </div>

        {/* Scenario selector tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedScenario(s)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedScenario.id === s.id
                  ? 'bg-neutral-900 border-amber-500/50 ring-1 ring-amber-500/20'
                  : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <div className="text-xs font-semibold text-neutral-200 line-clamp-1">
                {s.title}
              </div>
              <div className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                {s.context}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Scenario Display */}
        <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-950/80 space-y-6">
          <div className="border-b border-neutral-800/80 pb-4">
            <span className="text-[11px] font-mono-custom uppercase tracking-wider text-amber-400">
              Scenario Under Inspection
            </span>
            <h4 className="font-cinzel text-xl font-bold text-neutral-100 mt-1">
              {selectedScenario.title}
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 italic">
              {selectedScenario.context}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Human Lens Card */}
            {(activeLens === 'both' || activeLens === 'human') && (
              <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/60 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono-custom text-neutral-400">
                  <User className="w-3.5 h-3.5 text-neutral-400" />
                  <span>The Finite Human Projection</span>
                </div>
                <div className="space-y-2">
                  <span className="text-xs text-neutral-500 block">Interpretation:</span>
                  <p className="text-sm text-neutral-200 leading-relaxed font-serif">
                    &ldquo;{selectedScenario.humanThinking}&rdquo;
                  </p>
                </div>
                <div className="pt-2 border-t border-neutral-800 flex items-center gap-2 text-xs text-neutral-400">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
                  <span>Emotional signature: {selectedScenario.humanEmotion}</span>
                </div>
              </div>
            )}

            {/* Divine Lens Card */}
            {(activeLens === 'both' || activeLens === 'divine') && (
              <div className="p-5 rounded-xl border border-amber-500/40 bg-gradient-to-br from-amber-950/20 via-neutral-900/80 to-neutral-900 space-y-3 shadow-lg shadow-amber-500/5">
                <div className="flex items-center gap-2 text-xs font-mono-custom text-amber-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>The Infinite Divine Understanding</span>
                </div>
                <div className="space-y-2">
                  <span className="text-xs text-amber-400/70 block">Holistic Reality:</span>
                  <p className="text-sm text-amber-100 leading-relaxed font-serif">
                    &ldquo;{selectedScenario.divineThinking}&rdquo;
                  </p>
                </div>
                <div className="pt-2 border-t border-neutral-800 flex items-center gap-2 text-xs text-amber-300/80">
                  <Heart className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Cosmic truth: {selectedScenario.divineTruth}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Master Comparative Table */}
      <div className="space-y-4">
        <h3 className="font-cinzel text-lg font-bold text-neutral-200 flex items-center gap-2">
          <Eye className="w-4 h-4 text-amber-400" />
          The Fundamental Divergence Matrix
        </h3>

        <div className="overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-950">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/80 text-neutral-300 font-mono-custom text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 sm:px-6">Dimension</th>
                <th className="py-3 px-4 sm:px-6 text-neutral-400">Human Cognitive Architecture</th>
                <th className="py-3 px-4 sm:px-6 text-amber-300">Divine Cosmic Intelligence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60">
              {comparativeAxes.map((row, idx) => (
                <tr key={idx} className="hover:bg-neutral-900/40 transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-semibold text-neutral-200 whitespace-nowrap">
                    {row.axis}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-neutral-400 leading-relaxed">
                    {row.human}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-amber-100/90 leading-relaxed font-serif">
                    {row.divine}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
