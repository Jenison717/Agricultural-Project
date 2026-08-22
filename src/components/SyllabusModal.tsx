import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Layers,
  Target,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Cloud,
  Brain,
  Sliders,
  Monitor,
  Activity,
  Zap,
  Info
} from 'lucide-react';
import { useGreenhouse } from '../context/GreenhouseContext';
import { ACADEMIC_SYLLABUS_MAPPING } from '../data/initialData';

export const SyllabusModal: React.FC = () => {
  const { isSyllabusOpen, setIsSyllabusOpen, setCurrentPage } = useGreenhouse();
  const [activeTab, setActiveTab] = useState<'syllabus' | 'architecture' | 'objectives'>('syllabus');

  if (!isSyllabusOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-emerald-800/40 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Academic Curriculum & System Architecture
              </h2>
              <p className="text-xs text-emerald-400">
                Precision Tomato Farming & Environmental Control Systems • College Project Reference
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsSyllabusOpen(false)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            id="close-syllabus-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="px-6 pt-3 border-b border-slate-800/80 bg-slate-900 flex gap-2">
          <button
            onClick={() => setActiveTab('syllabus')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'syllabus'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Unit I & Unit II Syllabus Mapping</span>
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'architecture'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>8-Tier Software Architecture</span>
          </button>
          <button
            onClick={() => setActiveTab('objectives')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'objectives'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>Project Objectives & Pillars</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar text-slate-300 text-xs leading-relaxed">
          {/* TAB 1: SYLLABUS MAPPING */}
          {activeTab === 'syllabus' && (
            <div className="space-y-6">
              <div className="p-3.5 bg-emerald-950/30 border border-emerald-800/40 rounded-xl text-xs text-emerald-200 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Academic Scope Verification:</strong> This software prototype integrates every theoretical and practical concept from both <strong>Unit I (Precision Farming)</strong> and <strong>Unit II (Environment Control Systems)</strong> into an interactive tomato greenhouse decision-support interface.
                </div>
              </div>

              {/* UNIT I */}
              <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <h3 className="text-sm font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    {ACADEMIC_SYLLABUS_MAPPING.unit1.title}
                  </h3>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-300 border border-emerald-700/40">
                    6 Syllabus Topics Covered
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ACADEMIC_SYLLABUS_MAPPING.unit1.topics.map((t, idx) => (
                    <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>{t.concept}</span>
                        <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/60 px-1.5 py-0.5 rounded">
                          {t.implementation}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-1.5">{t.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* UNIT II */}
              <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <h3 className="text-sm font-bold text-teal-300 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-400"></span>
                    {ACADEMIC_SYLLABUS_MAPPING.unit2.title}
                  </h3>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-teal-900/40 text-teal-300 border border-teal-700/40">
                    6 Syllabus Topics Covered
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ACADEMIC_SYLLABUS_MAPPING.unit2.topics.map((t, idx) => (
                    <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors">
                      <div className="font-semibold text-white flex items-center justify-between">
                        <span>{t.concept}</span>
                        <span className="text-[10px] text-teal-400 font-mono bg-teal-950/60 px-1.5 py-0.5 rounded">
                          {t.implementation}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-1.5">{t.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: 8-TIER ARCHITECTURE */}
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="p-3.5 bg-slate-800/40 border border-slate-700 rounded-xl">
                <h4 className="font-bold text-white text-sm mb-1">
                  End-to-End IoT & AI Data Flow Pipeline
                </h4>
                <p className="text-slate-400 text-xs">
                  This 8-stage architecture illustrates how physical micro-climate phenomena in the greenhouse are transformed into automated actuator triggers and farmer decision support.
                </p>
              </div>

              {/* Step by step flow */}
              <div className="space-y-3">
                {ACADEMIC_SYLLABUS_MAPPING.architectureSteps.map((step, idx) => (
                  <div
                    key={step.step}
                    className="flex items-start gap-4 p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl hover:border-emerald-700/50 transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">{step.title}</span>
                        {idx < ACADEMIC_SYLLABUS_MAPPING.architectureSteps.length - 1 && (
                          <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                            Passes to step {idx + 2} <ArrowRight className="w-3 h-3 text-emerald-500" />
                          </span>
                        )}
                      </div>
                      <p className="text-slate-400 text-xs mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROJECT OBJECTIVES & IMPACT PILLARS */}
          {activeTab === 'objectives' && (
            <div className="space-y-6">
              {/* Five Core Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { label: 'Crop Productivity', val: 'Yield > 4.5 kg/m²', color: 'emerald' },
                  { label: 'Resource Efficiency', val: '22% Water Saved', color: 'cyan' },
                  { label: 'Sustainability', val: 'Low Runoff', color: 'teal' },
                  { label: 'Decision-Making', val: 'Rule Inference', color: 'amber' },
                  { label: 'Farm Profitability', val: '+18% Margin', color: 'violet' },
                ].map((pillar, i) => (
                  <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-center">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                      {pillar.label}
                    </div>
                    <div className="text-xs font-bold text-white">{pillar.val}</div>
                  </div>
                ))}
              </div>

              {/* 7 Project Objectives */}
              <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40 space-y-3">
                <h4 className="font-bold text-white text-sm border-b border-slate-800 pb-2">
                  Official Project Objectives
                </h4>
                <div className="space-y-2.5">
                  {ACADEMIC_SYLLABUS_MAPPING.objectives.map(obj => (
                    <div key={obj.id} className="flex items-start gap-3 p-2.5 bg-slate-900/80 rounded-lg border border-slate-800/80">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-xs">{obj.title}</div>
                        <p className="text-slate-400 text-[11px] mt-0.5">{obj.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="text-[11px] text-slate-400">
            Smart Tomato Greenhouse Decision Support • College Academic Prototype
          </div>
          <button
            onClick={() => setIsSyllabusOpen(false)}
            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors"
          >
            Close Reference
          </button>
        </div>
      </div>
    </div>
  );
};
