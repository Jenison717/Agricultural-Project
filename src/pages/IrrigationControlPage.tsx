import React from 'react';
import {
  Droplet,
  Sliders,
  Power,
  TrendingDown,
  Info,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Gauge,
  Sparkles,
  Zap,
  BarChart3
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { useGreenhouse } from '../context/GreenhouseContext';

export const IrrigationControlPage: React.FC = () => {
  const {
    sensors,
    zones,
    equipment,
    toggleEquipment,
    settings,
    updateSettings,
    waterHistory,
    addAlert
  } = useGreenhouse();

  const avgMoisture = sensors.find(s => s.sensorType === 'soilMoisture')?.value ?? 54;
  const zoneD = zones.find(z => z.zoneId === 'ZONE-D') || zones[3];
  const isPumpOn = equipment.irrigationPump;

  const handlePumpToggle = () => {
    toggleEquipment('irrigationPump');
  };

  const handleThresholdChange = (val: number) => {
    updateSettings({ irrigationThreshold: val });
  };

  return (
    <div className="space-y-6" id="irrigation-control-page">
      {/* Page Title & Control Overview */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <Droplet className="w-3 h-3" /> Precision Drip Irrigation & Water Conservation
            </span>
            <span className="text-xs text-slate-400 font-mono">Micro-Drip Network</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Soil Moisture Management & Pump Control Loop
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Automated threshold-based drip scheduling, water-saving diagnostics, and zone-specific solenoid controls.
          </p>
        </div>

        {/* Master Pump Status & Mode */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => updateSettings({ autoIrrigation: true })}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                settings.autoIrrigation
                  ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Automatic Mode
            </button>
            <button
              onClick={() => updateSettings({ autoIrrigation: false })}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                !settings.autoIrrigation
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Manual Mode
            </button>
          </div>

          <button
            onClick={handlePumpToggle}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              isPumpOn
                ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-950/50'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/50'
            }`}
            id="irrigation-pump-main-btn"
          >
            <Power className="w-4 h-4" />
            <span>{isPumpOn ? 'Turn Pump OFF' : 'Turn Pump ON'}</span>
          </button>
        </div>
      </div>

      {/* Mandatory Academic Rule Simulation Banner */}
      <div className="bg-slate-900/90 border border-emerald-800/40 rounded-2xl p-5 shadow-lg space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>Rule-Based Decision Simulation Logic</span>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            Automated Threshold: &lt; {settings.irrigationThreshold}%
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-2.5">
            <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
              1
            </div>
            <div>
              <div className="font-semibold text-slate-200">
                IF soil moisture &lt; {settings.irrigationThreshold}% configured threshold:
              </div>
              <div className="text-amber-400 font-mono text-[11px] mt-0.5">
                ➔ Recommend immediate drip irrigation cycle (15-20 min).
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-2.5">
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
              2
            </div>
            <div>
              <div className="font-semibold text-slate-200">
                IF soil moisture reaches {settings.targetMoistureMax}% target:
              </div>
              <div className="text-emerald-400 font-mono text-[11px] mt-0.5">
                ➔ Recommend stopping irrigation to prevent root hypoxia.
              </div>
            </div>
          </div>
        </div>

        {/* Water Saving Recommendation Banner */}
        <div className="p-3.5 bg-amber-950/30 border border-amber-800/50 rounded-xl flex items-start gap-3 text-xs text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Water-Saving Agronomic Recommendation:</strong> Zone D has lower soil moisture ({zoneD.soilMoisture}%) than other zones ({avgMoisture}% avg). Consider targeted precision micro-irrigation only for Zone D instead of flooding the entire 1,000 m² greenhouse floor, conserving ~22% total water volume.
          </div>
        </div>

        <div className="text-[11px] text-slate-500 italic">
          * Prototype Notice: This control dashboard simulates automated precision irrigation decision algorithms; it does not connect to physical hydraulic pumps.
        </div>
      </div>

      {/* Moisture Status Cards & Threshold Slider */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Current State Gauges */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Gauge className="w-4 h-4 text-emerald-400" />
            <span>Soil Moisture Telemetry</span>
          </h3>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400">Greenhouse Avg Moisture</div>
              <div className="text-3xl font-extrabold font-mono text-white mt-1">
                {avgMoisture}%
              </div>
              <div className="text-[11px] text-emerald-400 mt-0.5">Optimal Range: 50% – 70%</div>
            </div>

            <div className="w-16 h-16 rounded-full border-4 border-emerald-500/30 flex items-center justify-center bg-emerald-950/40">
              <Droplet className="w-8 h-8 text-emerald-400" />
            </div>
          </div>

          {/* Quick Zone Moisture Bars */}
          <div className="space-y-2 text-xs">
            <div className="text-slate-400 font-semibold mb-1">Zone Moisture Distribution:</div>
            {zones.map(z => (
              <div key={z.zoneId} className="flex items-center gap-3">
                <span className="w-16 font-mono text-[11px] text-slate-300">{z.name.split(' ')[0]}</span>
                <div className="flex-1 bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      z.soilMoisture < 45 ? 'bg-rose-500' : z.soilMoisture < 55 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${z.soilMoisture}%` }}
                  />
                </div>
                <span className={`w-10 text-right font-mono font-bold ${z.soilMoisture < 45 ? 'text-rose-400' : 'text-slate-300'}`}>
                  {z.soilMoisture}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Target Moisture Slider & Actuator Settings */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            <span>Configurable Threshold Triggers</span>
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-medium">Auto-Irrigation Trigger Threshold:</span>
                <span className="font-mono font-bold text-emerald-400">{settings.irrigationThreshold}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="60"
                value={settings.irrigationThreshold}
                onChange={e => handleThresholdChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>30% (Dry)</span>
                <span>45% (Recommended)</span>
                <span>60% (Moist)</span>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Current Pump State:</span>
                <span className={`font-mono font-bold ${isPumpOn ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {isPumpOn ? 'ACTIVE (Pumping 65 L/min)' : 'STANDBY (Idle)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Last Irrigation Cycle:</span>
                <span className="text-slate-300 font-mono">Today, 14:15 (200 Liters)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Control Mode:</span>
                <span className="text-emerald-300 font-medium">
                  {settings.autoIrrigation ? 'Closed-Loop Automatic' : 'Manual Override'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Water Efficiency Metrics */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-emerald-400" />
            <span>Water Conservation Stats</span>
          </h3>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Today's Usage</div>
              <div className="text-lg font-bold font-mono text-white mt-0.5">760 L</div>
              <div className="text-[10px] text-slate-500">Target: 1,150 L</div>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="text-[10px] uppercase text-emerald-400 font-semibold">Water Saved</div>
              <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">24%</div>
              <div className="text-[10px] text-slate-500">vs Broadcast Irrigation</div>
            </div>
          </div>

          <div className="p-3 bg-emerald-950/20 border border-emerald-800/30 rounded-xl text-xs text-emerald-300 leading-relaxed">
            Precision soil-moisture feedback prevents excessive leaching and guarantees root oxygenation, resulting in firmer tomato fruit texture and reduced fungal pathogen incidence.
          </div>
        </div>
      </div>

      {/* Weekly Water Usage Bar Chart */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <span>Weekly Water Consumption vs Baseline Target (Liters)</span>
            </h3>
            <p className="text-xs text-slate-400">Comparing actual precision drip water volume against non-automated standard farm target.</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={waterHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="waterUsedLiters" name="Actual Drip Usage (L)" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="targetLiters" name="Standard Target Baseline (L)" fill="#475569" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
