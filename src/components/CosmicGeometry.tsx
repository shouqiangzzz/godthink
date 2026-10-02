import React, { useState, useEffect, useRef } from 'react';
import { Binary, Sparkles, RefreshCw, Compass } from 'lucide-react';

type GeometryPattern = 'golden-spiral' | 'flower-of-life' | 'torus-field' | 'harmonic-chladni';

export const CosmicGeometry: React.FC = () => {
  const [pattern, setPattern] = useState<GeometryPattern>('golden-spiral');
  const [harmonicRatio, setHarmonicRatio] = useState<number>(1.6180339); // Golden Ratio
  const [symmetry, setSymmetry] = useState<number>(8);
  const [frequency, setFrequency] = useState<number>(3);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.5);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 420);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 420;
    };
    window.addEventListener('resize', handleResize);

    let angle = 0;

    const render = () => {
      angle += 0.005 * rotationSpeed;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle);

      if (pattern === 'golden-spiral') {
        // Golden Ratio Phyllotaxis & Spiral
        const numPoints = 260;
        const goldenAngle = harmonicRatio * Math.PI * 2;

        for (let i = 0; i < numPoints; i++) {
          const r = Math.sqrt(i) * 9.5;
          const theta = i * goldenAngle;
          const x = r * Math.cos(theta);
          const y = r * Math.sin(theta);

          const progress = i / numPoints;
          ctx.beginPath();
          ctx.arc(x, y, 1.5 + progress * 2.5, 0, Math.PI * 2);
          
          const alpha = 0.2 + progress * 0.8;
          ctx.fillStyle = `rgba(245, 158, 11, ${alpha})`;
          ctx.fill();

          // Connect spiral arcs
          if (i > 0) {
            const prevR = Math.sqrt(i - 1) * 9.5;
            const prevTheta = (i - 1) * goldenAngle;
            ctx.beginPath();
            ctx.moveTo(prevR * Math.cos(prevTheta), prevR * Math.sin(prevTheta));
            ctx.lineTo(x, y);
            ctx.strokeStyle = `rgba(251, 191, 36, ${alpha * 0.2})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      } else if (pattern === 'flower-of-life') {
        // Intersecting sacred geometric circles
        const baseRadius = 45;
        const rings = symmetry;

        for (let ring = 1; ring <= 3; ring++) {
          const r = baseRadius * ring;
          const circlesInRing = rings * ring;
          for (let c = 0; c < circlesInRing; c++) {
            const a = (c / circlesInRing) * Math.PI * 2;
            const cx = r * Math.cos(a);
            const cy = r * Math.sin(a);

            ctx.beginPath();
            ctx.arc(cx, cy, baseRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.4 / ring})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        // Center circle
        ctx.beginPath();
        ctx.arc(0, 0, baseRadius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (pattern === 'torus-field') {
        // 3D-like Toroidal cosmic flux
        const lines = symmetry * 4;
        const maxR = Math.min(width, height) * 0.42;

        for (let i = 0; i < lines; i++) {
          const t = (i / lines) * Math.PI * 2;
          ctx.beginPath();

          for (let step = 0; step < 70; step++) {
            const u = (step / 70) * Math.PI * 2;
            const tubeR = 40 + Math.sin(u * frequency) * 15;
            const torusX = (maxR * 0.6 + tubeR * Math.cos(u)) * Math.cos(t + angle * 0.5);
            const torusY = (maxR * 0.6 + tubeR * Math.cos(u)) * Math.sin(t + angle * 0.5);

            if (step === 0) ctx.moveTo(torusX, torusY);
            else ctx.lineTo(torusX, torusY);
          }

          ctx.strokeStyle = `rgba(96, 165, 250, 0.3)`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      } else if (pattern === 'harmonic-chladni') {
        // Chladni modal resonance pattern
        const n = frequency;
        const m = symmetry;
        const numResonators = 200;

        for (let i = 0; i < numResonators; i++) {
          const r = (i / numResonators) * (height * 0.45);
          const theta = i * 0.3;
          const resonance = Math.cos(n * theta) * Math.sin(m * (r / 20));

          const x = r * Math.cos(theta + resonance);
          const y = r * Math.sin(theta + resonance);

          ctx.beginPath();
          ctx.arc(x, y, Math.abs(resonance) * 3 + 1, 0, Math.PI * 2);
          ctx.fillStyle = resonance > 0 ? 'rgba(245, 158, 11, 0.7)' : 'rgba(168, 85, 247, 0.7)';
          ctx.fill();
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [pattern, harmonicRatio, symmetry, frequency, rotationSpeed]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-custom uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20">
            Logos & Mathematical Grammar
          </span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-neutral-100">
          The Geometry of Cosmic Reason
        </h2>
        <p className="text-sm text-neutral-400 max-w-3xl leading-relaxed">
          Pythagoras, Galileo, and Leibniz believed that divine thought is not a linguistic monologue, but the pure unfolding of mathematical harmony, symmetry, and algorithmic beauty.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Visualizer Canvas */}
        <div className="lg:col-span-2 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono-custom text-neutral-400">
            <span className="flex items-center gap-2 text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Dynamic Harmonic Field
            </span>
            <span className="text-neutral-500">Continuous Evaluation</span>
          </div>

          <div className="w-full rounded-xl bg-neutral-900/60 border border-neutral-800/80 overflow-hidden flex items-center justify-center">
            <canvas ref={canvasRef} className="w-full block" />
          </div>

          {/* Pattern Presets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {[
              { id: 'golden-spiral', label: 'Golden Spiral (Φ)', desc: 'Phyllotaxis & Growth' },
              { id: 'flower-of-life', label: 'Flower of Life', desc: 'Overlapping Geometries' },
              { id: 'torus-field', label: 'Torus Manifold', desc: 'Recirculating Flux' },
              { id: 'harmonic-chladni', label: 'Chladni Nodes', desc: 'Vibrational Harmonics' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setPattern(item.id as GeometryPattern)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  pattern === item.id
                    ? 'bg-neutral-900 border-amber-500/60 text-amber-200 ring-1 ring-amber-500/20'
                    : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
                }`}
              >
                <div className="text-xs font-semibold">{item.label}</div>
                <div className="text-[10px] text-neutral-500 mt-0.5">{item.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Controls & Tuners */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/50 space-y-5">
            <h3 className="font-cinzel text-base font-bold text-neutral-200 flex items-center gap-2">
              <Binary className="w-4 h-4 text-amber-400" />
              Harmonic Constants
            </h3>

            {/* Symmetry Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono-custom text-neutral-400">
                <span>Rotational Symmetry</span>
                <span className="text-amber-300 font-bold">{symmetry}-fold</span>
              </div>
              <input
                type="range"
                min="3"
                max="16"
                step="1"
                value={symmetry}
                onChange={(e) => setSymmetry(parseInt(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
              />
            </div>

            {/* Frequency Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono-custom text-neutral-400">
                <span>Vibrational Frequency</span>
                <span className="text-amber-300 font-bold">{frequency} ν</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={frequency}
                onChange={(e) => setFrequency(parseInt(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
              />
            </div>

            {/* Rotation / Flux Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono-custom text-neutral-400">
                <span>Angular Momentum</span>
                <span className="text-amber-300 font-bold">{(rotationSpeed * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={rotationSpeed}
                onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
              />
            </div>

            {/* Harmonic Ratio Presets */}
            <div className="pt-2 space-y-2">
              <span className="text-xs font-mono-custom text-neutral-400 block">
                Fundamental Ratio (Cosmic Code):
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Golden Ratio (Φ)', val: 1.6180339 },
                  { label: 'Circle Invariant (π)', val: 3.1415926 },
                  { label: 'Natural Growth (e)', val: 2.7182818 },
                  { label: 'Perfect Fifth (3:2)', val: 1.5000000 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setHarmonicRatio(preset.val)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-custom border text-left transition-colors ${
                      Math.abs(harmonicRatio - preset.val) < 0.001
                        ? 'bg-amber-500/20 text-amber-200 border-amber-500/40'
                        : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setSymmetry(8);
                setFrequency(3);
                setHarmonicRatio(1.6180339);
                setRotationSpeed(0.5);
              }}
              className="w-full py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-neutral-200 text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Reset Canonical Harmony
            </button>
          </div>

          {/* Deep Insight */}
          <div className="p-5 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/20 to-neutral-900 space-y-2">
            <div className="text-xs font-mono-custom uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              The Platonic Reality
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              When we observe sunflowers, spiral galaxies, seashell spirals, and DNA double helixes, they all execute the exact same logarithmic spiral (r = ae^(bθ)). This implies mind is not an accidental byproduct of biology; mathematics is the cosmic blueprint according to which matter condenses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
