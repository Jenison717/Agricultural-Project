import React, { useState } from 'react';
import {
  Settings,
  Save,
  RotateCcw,
  Sliders,
  Bell,
  CheckCircle2,
  Info,
  Layers,
  MapPin,
  Sprout,
  Activity,
  Sparkles
} from 'lucide-react';
import { useGreenhouse } from '../context/GreenhouseContext';
import { INITIAL_SETTINGS } from '../data/initialData';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, applySimulationScenario } = useGreenhouse();
  const [formData, setFormData] = useState(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleReset = () => {
    setFormData(INITIAL_SETTINGS);
    updateSettings(INITIAL_SETTINGS);
    applySimulationScenario('baseline');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6" id="settings-page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              System Configuration & Farm Registry
            </span>
            <span className="text-xs text-slate-400 font-mono">Academic Parameters</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Greenhouse Parameters & Decision Thresholds
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure target agronomical setpoints, actuator hysteresis, and simulated telemetry frequency.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      {/* Mandatory Demo Disclaimer */}
      <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-slate-300 flex items-start gap-3 shadow-sm">
        <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong>Configurable Demo Settings:</strong> These settings parameterize the prototype's inference engine and simulated actuators. Modifying the thresholds directly influences active recommendation rules, alert triggers, and AI yield forecasts in real time.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Section 1: Farm & Crop Metadata */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2.5">
              <Sprout className="w-4 h-4 text-emerald-400" />
              <span>1. Farm & Crop Specifications</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Farm Name</label>
                <input
                  type="text"
                  value={formData.farmName}
                  onChange={e => setFormData({ ...formData, farmName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-medium focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">Location / Block</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-medium focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Greenhouse Area (m²)</label>
                  <input
                    type="number"
                    value={formData.greenhouseArea}
                    onChange={e => setFormData({ ...formData, greenhouseArea: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Number of Zones</label>
                  <input
                    type="number"
                    value={formData.numberOfZones}
                    disabled
                    className="w-full bg-slate-950/60 border border-slate-800/60 rounded-xl px-3 py-2 text-slate-400 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Crop Type</label>
                  <input
                    type="text"
                    value={formData.cropType}
                    disabled
                    className="w-full bg-slate-950/60 border border-slate-800/60 rounded-xl px-3 py-2 text-slate-400 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Crop Variety</label>
                  <input
                    type="text"
                    value={formData.cropVariety}
                    onChange={e => setFormData({ ...formData, cropVariety: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-medium focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Agronomic Thresholds */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2.5">
              <Sliders className="w-4 h-4 text-emerald-400" />
              <span>2. Automated Decision Thresholds</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">
                  Irrigation Trigger Threshold (Min Soil Moisture %)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="30"
                    max="65"
                    value={formData.irrigationThreshold}
                    onChange={e => setFormData({ ...formData, irrigationThreshold: Number(e.target.value) })}
                    className="flex-1 h-2 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
                  />
                  <span className="w-12 text-right font-mono font-bold text-emerald-400">
                    {formData.irrigationThreshold}%
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">
                  Temperature High Warning Threshold (°C)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="25"
                    max="36"
                    value={formData.temperatureWarningThreshold}
                    onChange={e => setFormData({ ...formData, temperatureWarningThreshold: Number(e.target.value) })}
                    className="flex-1 h-2 bg-slate-800 rounded appearance-none cursor-pointer accent-rose-500"
                  />
                  <span className="w-12 text-right font-mono font-bold text-rose-400">
                    {formData.temperatureWarningThreshold}°C
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">
                  Supplemental LED Light Target (Lux)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="8000"
                    max="25000"
                    step="1000"
                    value={formData.lightThreshold}
                    onChange={e => setFormData({ ...formData, lightThreshold: Number(e.target.value) })}
                    className="flex-1 h-2 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                  />
                  <span className="w-20 text-right font-mono font-bold text-amber-400">
                    {formData.lightThreshold.toLocaleString()} Lux
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-medium">
                  Target Daylight CO₂ Enrichment (ppm)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="500"
                    max="1100"
                    step="50"
                    value={formData.co2TargetPpm}
                    onChange={e => setFormData({ ...formData, co2TargetPpm: Number(e.target.value) })}
                    className="flex-1 h-2 bg-slate-800 rounded appearance-none cursor-pointer accent-teal-500"
                  />
                  <span className="w-16 text-right font-mono font-bold text-teal-400">
                    {formData.co2TargetPpm} ppm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Simulation & Automation Speed */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>3. Prototype Simulation Engine Controls</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div>
                <div className="font-semibold text-white">Live Telemetry Simulation</div>
                <div className="text-[11px] text-slate-400">Generate subtle real-time diurnal drift</div>
              </div>
              <input
                type="checkbox"
                checked={formData.simulationActive}
                onChange={e => setFormData({ ...formData, simulationActive: e.target.checked })}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div>
                <div className="font-semibold text-white">Simulation Drift Speed</div>
                <div className="text-[11px] text-slate-400">Tick update frequency</div>
              </div>
              <div className="flex gap-1">
                {(['1x', '2x', '5x'] as const).map(speed => (
                  <button
                    type="button"
                    key={speed}
                    onClick={() => setFormData({ ...formData, simulationSpeed: speed })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                      formData.simulationSpeed === speed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {speed}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Defaults</span>
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/50 transition-all flex items-center gap-2 cursor-pointer"
            id="save-settings-btn"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
};
