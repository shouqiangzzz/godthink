import React, { useState } from 'react';
import { THOUGHT_EXPERIMENTS } from '../data/thoughtExperiments';
import { ThoughtExperiment } from '../types';
import { Sparkles, ArrowRight, CheckCircle2, HelpCircle, Lightbulb } from 'lucide-react';

export const ThoughtExperiments: React.FC = () => {
  const [selectedExperiment, setSelectedExperiment] = useState<ThoughtExperiment>(THOUGHT_EXPERIMENTS[0]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isResolutionRevealed, setIsResolutionRevealed] = useState<boolean>(false);

  const handleSelectExperiment = (exp: ThoughtExperiment) => {
    setSelectedExperiment(exp);
    setCurrentStepIndex(0);
    setIsResolutionRevealed(false);
  };

  const currentStep = selectedExperiment.steps[currentStepIndex];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-custom uppercase bg-amber-500/10 text-amber-300 border border-amber-500/20">
            Gedankenexperimente
          </span>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-neutral-100">
          Cosmic Thought Experiments
        </h2>
        <p className="text-sm text-neutral-400 max-w-3xl leading-relaxed">
          Walk step-by-step through rigorous philosophical mental models that dislodge finite human presuppositions and open direct intuitive insight into the nature of divine intellect.
        </p>
      </div>

      {/* Experiment Selector Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {THOUGHT_EXPERIMENTS.map((exp) => {
          const isSelected = selectedExperiment.id === exp.id;
          return (
            <button
              key={exp.id}
              onClick={() => handleSelectExperiment(exp)}
              className={`p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-neutral-900 border-amber-500/60 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30'
                  : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
              }`}
            >
              <div className="text-[11px] font-mono-custom text-neutral-500 uppercase tracking-wider mb-1">
                {exp.authorOrTradition}
              </div>
              <div className="font-cinzel text-sm font-bold text-neutral-100">
                {exp.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Experiment Interactive Area */}
      <div className="p-6 sm:p-8 rounded-2xl border border-neutral-800 bg-neutral-950/90 space-y-8 relative overflow-hidden">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono-custom text-amber-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Inquiry</span>
          </div>
          <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-neutral-100">
            {selectedExperiment.title}
          </h3>
          <p className="text-sm text-amber-200/90 font-serif italic bg-amber-950/20 border border-amber-500/20 p-4 rounded-xl mt-3 leading-relaxed">
            &ldquo;{selectedExperiment.premise}&rdquo;
          </p>
        </div>

        {/* Step Progress Tracker */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono-custom text-neutral-400">
            <span>Progression: Step {currentStepIndex + 1} of {selectedExperiment.steps.length}</span>
            <span>{isResolutionRevealed ? 'Paradox Resolved' : 'Contemplating'}</span>
          </div>
          <div className="flex gap-2">
            {selectedExperiment.steps.map((_, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentStepIndex(idx)}
                className={`h-2 flex-1 rounded-full cursor-pointer transition-all duration-300 ${
                  idx <= currentStepIndex ? 'bg-amber-400' : 'bg-neutral-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Current Step Content */}
        <div className="p-6 rounded-2xl border border-neutral-800/80 bg-neutral-900/50 space-y-5">
          <div className="flex items-center justify-between">
            <h4 className="font-cinzel text-lg font-bold text-neutral-200">
              {currentStep.label}
            </h4>
            <span className="text-xs font-mono-custom text-neutral-500">
              0{currentStepIndex + 1} / 0{selectedExperiment.steps.length}
            </span>
          </div>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            {currentStep.description}
          </p>

          {/* Inquiry Question Box */}
          <div className="p-4 rounded-xl bg-neutral-950 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono-custom uppercase tracking-wider text-amber-300">
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              Inquiry for the Mind
            </div>
            <p className="text-sm text-neutral-200 italic font-serif">
              {currentStep.inquiryPrompt}
            </p>
          </div>
        </div>

        {/* Step Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            disabled={currentStepIndex === 0}
            onClick={() => setCurrentStepIndex((prev) => Math.max(0, prev - 1))}
            className="px-4 py-2 rounded-xl text-xs bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Previous Step
          </button>

          <div className="flex items-center gap-3">
            {currentStepIndex < selectedExperiment.steps.length - 1 ? (
              <button
                onClick={() => setCurrentStepIndex((prev) => prev + 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-medium bg-amber-500 hover:bg-amber-400 text-neutral-950 transition-all font-semibold"
              >
                <span>Continue to Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => setIsResolutionRevealed(!isResolutionRevealed)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-amber-500 to-indigo-500 hover:opacity-90 text-white font-semibold transition-all shadow-lg shadow-amber-500/10"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{isResolutionRevealed ? 'Hide Synthesis' : 'Synthesize Resolution'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Paradox Resolution Reveal Box */}
        {isResolutionRevealed && (
          <div className="p-6 rounded-2xl border border-amber-500/50 bg-gradient-to-br from-amber-950/30 via-neutral-900 to-neutral-950 space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-xs font-mono-custom text-amber-300 uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Cosmological Resolution</span>
            </div>
            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-serif">
              {selectedExperiment.paradoxResolution}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
