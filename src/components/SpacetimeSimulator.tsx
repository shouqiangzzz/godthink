import React, { useState, useEffect, useRef } from 'react';
import { Eye, Clock, Sparkles, Play, Pause, RotateCcw, Info } from 'lucide-react';

interface CosmicEpoch {
  id: string;
  name: string;
  timeLabel: string;
  fraction: number; // 0 to 1
  humanPerception: string;
  divinePerception: string;
  color: string;
}

const EPOCHS: CosmicEpoch[] = [
  {
    id: 'origin',
    name: 'Cosmic Genesis (Big Bang)',
    timeLabel: 't = 0 (13.8 Billion Years Ago)',
    fraction: 0.05,
    humanPerception: 'Unimaginably distant past. Extinct origin point known only through faint cosmic microwave background radiation.',
    divinePerception: 'The prime ignition is blazing right now in eternal immediacy—the initial expansion is not finished; it is perpetually birthing reality.',
    color: '#f59e0b'
  },
  {
    id: 'stars',
    name: 'Stellar Nucleosynthesis',
    timeLabel: 't = 12 Billion Years Ago',
    fraction: 0.25,
    humanPerception: 'Dead ancient stars that exploded long before Earth existed.',
    divinePerception: 'The forge of heavy elements—every atom of carbon and iron being crafted with conscious necessity for future life.',
    color: '#ec4899'
  },
  {
    id: 'earth',
    name: 'Earth & First Biology',
    timeLabel: 't = 4 Billion Years Ago',
    fraction: 0.50,
    humanPerception: 'Prehistoric rocks and single-celled organisms buried under strata.',
    divinePerception: 'The self-organizing awakening of matter into organic senses—the cosmos growing fingers and chloroplasts.',
    color: '#10b981'
  },
  {
    id: 'present',
    name: 'This Present Breath',
    timeLabel: 't = Now (October 2026)',
    fraction: 0.75,
    humanPerception: 'The only moment we feel alive. Fleeting, anxious, slipping away in milliseconds into memory.',
    divinePerception: 'Not an isolated slice between past and future, but an eternal coordinate in the jewel of spacetime. You are permanently real.',
    color: '#60a5fa'
  },
  {
    id: 'future',
    name: 'Cosmic Maturation',
    timeLabel: 't = +50 Billion Years',
    fraction: 0.95,
    humanPerception: 'Terrifying unknown, dark void of heat death or speculation.',
    divinePerception: 'Already complete and radiant in stillness. The final chord of the cosmic music sounding in harmony with the first note.',
    color: '#a855f7'
  }
];

export const SpacetimeSimulator: React.FC = () => {
  const [mode, setMode] = useState<'linear' | 'eternal'>('eternal');
  const [selectedEpoch, setSelectedEpoch] = useState<CosmicEpoch>(EPOCHS[3]);
  const [linearTime, setLinearTime] = useState<number>(0.75);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto progression in linear mode
  useEffect(() => {
    if (!isPlaying || mode !== 'linear') return;
    const interval = setInterval(() => {
      setLinearTime((prev) => {
        const next = prev + 0.003;
        return next > 1 ? 0 : next;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying, mode]);

  // Canvas visual rendering of the Spacetime Crystal / Worldlines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 360);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 360;
    };
    window.addEventListener('resize', handleResize);

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      const paddingX = 60;
      const startX = paddingX;
      const endX = width - paddingX;
      const centerY = height / 2;

      // Draw background spacetime grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let x = startX; x <= endX; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 20);
        ctx.lineTo(x, height - 20);
        ctx.stroke();
      }
      for (let y = 30; y < height; y += 35) {
        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.lineTo(endX, y);
        ctx.stroke();
      }

      // Draw worldlines (threads of reality)
      const numThreads = 9;
      for (let i = 0; i < numThreads; i++) {
        const offset = (i - (numThreads - 1) / 2) * 26;
        ctx.beginPath();
        ctx.moveTo(startX, centerY);

        for (let x = startX; x <= endX; x += 15) {
          const progress = (x - startX) / (endX - startX);
          // Wave oscillation representing quantum probabilities and physical trajectories
          const wave = Math.sin(progress * 8 + tick + i) * (18 + Math.sin(progress * Math.PI) * 25);
          const y = centerY + offset * Math.sin(progress * Math.PI) + wave;

          if (x === startX) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (mode === 'eternal') {
          // In eternal mode, all threads glow vibrantly
          const grad = ctx.createLinearGradient(startX, 0, endX, 0);
          grad.addColorStop(0, 'rgba(245, 158, 11, 0.8)');
          grad.addColorStop(0.3, 'rgba(236, 72, 153, 0.7)');
          grad.addColorStop(0.6, 'rgba(96, 165, 250, 0.8)');
          grad.addColorStop(1, 'rgba(168, 85, 247, 0.8)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        } else {
          // In linear mode, past is faded, future is dark, only the "now" slice is bright
          const grad = ctx.createLinearGradient(startX, 0, endX, 0);
          const nowPos = Math.max(0, Math.min(1, linearTime));
          
          grad.addColorStop(Math.max(0, nowPos - 0.2), 'rgba(255, 255, 255, 0.05)');
          grad.addColorStop(nowPos, 'rgba(251, 191, 36, 0.95)');
          grad.addColorStop(Math.min(1, nowPos + 0.05), 'rgba(255, 255, 255, 0.02)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Draw Epoch markers
      EPOCHS.forEach((epoch) => {
        const epochX = startX + epoch.fraction * (endX - startX);
        const isSelected = selectedEpoch.id === epoch.id;

        // Vertical light filament
        ctx.beginPath();
        ctx.moveTo(epochX, 30);
        ctx.lineTo(epochX, height - 30);
        ctx.strokeStyle = isSelected
          ? epoch.color
          : mode === 'eternal'
          ? 'rgba(255, 255, 255, 0.15)'
          : 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = isSelected ? 2 : 1;
        if (isSelected) {
          ctx.setLineDash([4, 4]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Epoch node circle
        ctx.beginPath();
        ctx.arc(epochX, centerY, isSelected ? 8 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = epoch.color;
        ctx.fill();

        if (isSelected || mode === 'eternal') {
          ctx.beginPath();
          ctx.arc(epochX, centerY, isSelected ? 16 : 8, 0, Math.PI * 2);
          ctx.fillStyle = `${epoch.color}33`;
          ctx.fill();
        }
      });

      // If linear mode, draw the "Moving Now Knife-Edge"
      if (mode === 'linear') {
        const nowX = startX + linearTime * (endX - startX);
        ctx.beginPath();
        ctx.moveTo(nowX, 15);
        ctx.lineTo(nowX, height - 15);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // "Now" marker text
        ctx.fillStyle = '#fef3c7';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillText('HUMAN "NOW"', nowX - 32, 22);

        // Halo
        ctx.beginPath();
        ctx.arc(nowX, centerY, 10, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.6)';
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [mode, selectedEpoch, linearTime]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-custom uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20">
              Interactive Cosmological Model
            </span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-neutral-100">
            The Spacetime Tapestry
          </h2>
          <p className="text-sm text-neutral-400 mt-1">
            Compare the mortal experience of fleeting chronological moments with the eternal divine apprehension of the Block Universe.
          </p>
        </div>

        {/* Mode Selector Toggle */}
        <div className="flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800 self-start md:self-auto">
          <button
            onClick={() => setMode('linear')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
              mode === 'linear'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Human Linear Lens
          </button>
          <button
            onClick={() => setMode('eternal')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
              mode === 'eternal'
                ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Divine Eternal Lens (Sub Specie Aeternitatis)
          </button>
        </div>
      </div>

      {/* Interactive Canvas Container */}
      <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between text-xs text-neutral-400 font-mono-custom">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>Manifold: 4D Spacetime Block</span>
          </div>
          <div className="flex items-center gap-3">
            {mode === 'linear' && (
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlaying ? 'Pause Time' : 'Flow Time'}</span>
              </button>
            )}
            <button
              onClick={() => {
                setLinearTime(0.75);
                setSelectedEpoch(EPOCHS[3]);
              }}
              title="Reset"
              className="p-1 rounded bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-white"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* The visual canvas */}
        <div className="w-full overflow-hidden rounded-xl border border-neutral-800/80 bg-neutral-900/40">
          <canvas ref={canvasRef} className="w-full block" />
        </div>

        {/* Linear slider control if in linear mode */}
        {mode === 'linear' && (
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-mono-custom text-neutral-400">
              <span>Origin (t=0)</span>
              <span className="text-amber-300 font-bold">Mortal Horizon: {(linearTime * 100).toFixed(0)}%</span>
              <span>Future (+Infinity)</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.001"
              value={linearTime}
              onChange={(e) => setLinearTime(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
            />
          </div>
        )}

        {/* Epoch Selection Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
          {EPOCHS.map((epoch) => {
            const isSelected = selectedEpoch.id === epoch.id;
            return (
              <button
                key={epoch.id}
                onClick={() => setSelectedEpoch(epoch)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-neutral-900 border-amber-500/50 ring-1 ring-amber-500/20'
                    : 'bg-neutral-950/40 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: epoch.color }}
                  />
                  <span className="text-[11px] font-mono-custom text-neutral-400">
                    {epoch.timeLabel.split(' ')[0]}
                  </span>
                </div>
                <div className="text-xs font-semibold text-neutral-200 line-clamp-1">
                  {epoch.name}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Perception Comparative Analysis of Selected Epoch */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Human Linear Perception */}
        <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/50 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-custom uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-neutral-400" />
              Human / Mortal Lens
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-neutral-400 font-mono-custom">
              Sequential
            </span>
          </div>
          <h4 className="font-cinzel text-lg font-bold text-neutral-200">
            {selectedEpoch.name}
          </h4>
          <p className="text-sm text-neutral-300 leading-relaxed">
            {selectedEpoch.humanPerception}
          </p>
          <div className="pt-2 text-xs text-neutral-500 italic">
            Constraint: Trapped in entropy&apos;s arrow; unable to access any moment outside the immediate subjective present.
          </div>
        </div>

        {/* Divine Eternal Perception */}
        <div className="p-6 rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-950/20 via-neutral-900/80 to-neutral-900 p-6 space-y-3 shadow-lg shadow-amber-500/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-custom uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Divine Mind Lens (Sub Specie Aeternitatis)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30 font-mono-custom">
              Simultaneous
            </span>
          </div>
          <h4 className="font-cinzel text-lg font-bold text-amber-100">
            Eternal Co-Presence
          </h4>
          <p className="text-sm text-amber-100/90 leading-relaxed">
            {selectedEpoch.divinePerception}
          </p>
          <div className="pt-2 text-xs text-amber-300/70 italic">
            Perspective: To the absolute consciousness, every epoch is eternally alive and luminous. Nothing is lost, forgotten, or deferred.
          </div>
        </div>
      </div>

      {/* Philosophical Insight Card */}
      <div className="p-5 rounded-xl bg-neutral-900/40 border border-neutral-800 text-xs sm:text-sm text-neutral-400 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-neutral-200">The Boethian Synthesis:</strong> In the 6th century, the philosopher Boethius was condemned to death in prison and wrestled with how God can know all our choices without violating free will. His breakthrough was temporal transcendence: God does not foresee tomorrow with advance prediction; God witnesses our tomorrow as present truth, just as an observer standing atop a mountain watches travelers along different parts of a valley road at once.
        </p>
      </div>
    </div>
  );
};
