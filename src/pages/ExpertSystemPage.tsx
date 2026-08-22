import React from 'react';
import {
  Lightbulb,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ArrowRight,
  Info,
  Sliders,
  Play,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { useGreenhouse } from '../context/GreenhouseContext';
import { StatusSeverity } from '../types';

export const ExpertSystemPage: React.FC = () => {
  const {
    rules,
    sensors,
    zones,
    equipment,
    toggleEquipment,
    applySimulationScenario,
    setCurrentPage,
    setSelectedZoneId
  } = useGreenhouse();

  const getSeverityBadge = (severity: StatusSeverity, active: boolean) => {
    if (!active) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          🟢 Normal (Optimal)
        </span>
      );
    }
    if (severity === 'critical') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30 animate-pulse">
          🔴 Critical Alert
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
        🟡 Attention Required
      </span>
    );
  };

  const handleExecuteRuleAction = (ruleId: string) => {
    if (ruleId === 'RULE-1') {
      toggleEquipment('irrigationPump');
    } else if (ruleId === 'RULE-2') {
      toggleEquipment('ventilationFan');
    } else if (ruleId === 'RULE-3') {
      toggleEquipment('ledGrowLights');
    } else if (ruleId === 'RULE-5') {
      setSelectedZoneId('ZONE-D');
      setCurrentPage('map');
    } else if (ruleId === 'RULE-6') {
      toggleEquipment('co2Control');
    }
  };

  return (
    <div className="space-y-6" id="expert-system-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5" /> Unit II • Expert Systems in Horticulture
            </span>
            <span className="text-xs text-slate-400 font-mono">Inference Engine v2.4</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Expert Agricultural Decision Support System
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Rule-based forward-chaining inference engine converting real-time telemetry into contextual agronomic interventions.
          </p>
        </div>
      </div>

      {/* Mandatory Academic Inference Explanation */}
      <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl text-xs text-emerald-200 flex items-start gap-3 shadow-sm">
        <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong>Knowledge Base & Inference Engine Architecture:</strong> The expert system stores domain knowledge formulated from tomato agronomy research into condition-action (IF-THEN) production rules. The inference engine continuously evaluates incoming sensor streams against the rules to generate prescriptive guidance for the farmer.
        </div>
      </div>

      {/* Rules Evaluation List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>Active Knowledge Base Rules & Decision Matrix</span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            {rules.filter(r => r.active).length} Rules Triggered
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {rules.map(rule => (
            <div
              key={rule.id}
              className={`p-4 rounded-2xl border transition-all ${
                rule.active
                  ? rule.severity === 'critical'
                    ? 'bg-rose-950/20 border-rose-700/60 shadow-lg shadow-rose-950/20'
                    : 'bg-amber-950/20 border-amber-600/50 shadow-lg shadow-amber-950/20'
                  : 'bg-slate-900/90 border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center ${
                      rule.active
                        ? rule.severity === 'critical'
                          ? 'bg-rose-500 text-white'
                          : 'bg-amber-500 text-slate-950'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}
                  >
                    #{rule.ruleNumber}
                  </div>
                  <div>
                    <div className="font-bold text-xs text-white">
                      Rule {rule.ruleNumber}: {rule.condition}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Category: <span className="text-emerald-400 font-medium">{rule.category}</span> • Target: {rule.parameter}
                    </div>
                  </div>
                </div>

                <div>{getSeverityBadge(rule.severity, rule.active)}</div>
              </div>

              {/* Rule Body */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-2 text-xs">
                <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800">
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Telemetry Trigger Condition
                  </div>
                  <p className="text-slate-300 text-[11px] leading-snug">{rule.trigger}</p>
                </div>

                <div className="md:col-span-2 p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                      Prescriptive Agronomic Recommendation
                    </div>
                    <p className="text-white text-[11px] leading-snug">{rule.recommendation}</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              {rule.active && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleExecuteRuleAction(rule.id)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Execute Decision: {rule.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
