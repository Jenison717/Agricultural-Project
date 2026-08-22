import React from 'react';
import {
  Sprout,
  Activity,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';
import { useGreenhouse } from '../context/GreenhouseContext';
import { SensorCard } from '../components/SensorCard';
import { EquipmentCard } from '../components/EquipmentCard';

export const DashboardPage: React.FC = () => {
  const {
    sensors,
    equipment,
    toggleEquipment,
    settings,
    hourlyHistory,
    rules,
    alerts,
    setCurrentPage,
    setSelectedZoneId
  } = useGreenhouse();

  const activeRules = rules.filter(r => r.active);
  const recentAlerts = alerts.slice(0, 3);

  return (
    <div className="space-y-6" id="dashboard-page">
      {/* Top Banner: Farm & Crop Status */}
      <div className="bg-gradient-to-r from-emerald-950/70 via-slate-900 to-teal-950/50 border border-emerald-800/40 rounded-2xl p-5 md:p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-600/30">
                Precision Greenhouse System
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Location: {settings.location}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Tomato Crop Status & Live Telemetry
            </h2>
            <p className="text-xs md:text-sm text-slate-300 mt-1 max-w-2xl">
              Real-time multi-sensor monitoring, automated climate loops, and precision drip irrigation decision support for Solanum lycopersicum.
            </p>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
              <div className="text-[10px] text-slate-400 font-medium uppercase">Growth Stage</div>
              <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">{settings.growthStage}</div>
              <div className="text-[10px] text-slate-500">Week 7 post-transplant</div>
            </div>

            <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
              <div className="text-[10px] text-slate-400 font-medium uppercase">Monitored Plants</div>
              <div className="text-xs sm:text-sm font-bold text-white mt-0.5">{settings.plantsMonitored.toLocaleString()}</div>
              <div className="text-[10px] text-slate-500">Across 6 Zones (1,000 m²)</div>
            </div>

            <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
              <div className="text-[10px] text-slate-400 font-medium uppercase">Overall Health</div>
              <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Good (91%)</span>
              </div>
              <div className="text-[10px] text-slate-500">Zone D Attention Required</div>
            </div>

            <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
              <div className="text-[10px] text-slate-400 font-medium uppercase">Est. Avg Yield</div>
              <div className="text-xs sm:text-sm font-bold text-amber-400 mt-0.5">4.35 kg/m²</div>
              <div className="text-[10px] text-slate-500">Target: 4.5 kg/m²</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sensor Cards Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Ground-Based IoT Sensor Telemetry
            </h3>
          </div>
          <button
            onClick={() => setCurrentPage('monitoring')}
            className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium"
          >
            Detailed Sensor View <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
          {sensors.map(sensor => (
            <SensorCard
              key={sensor.sensorId}
              sensor={sensor}
              onClick={() => setCurrentPage('monitoring')}
            />
          ))}
        </div>
      </div>

      {/* Equipment Status & Expert Recommendations Quick Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Equipment Controls */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Greenhouse Actuators & Equipment Status</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Automated closed-loop actuators and manual override controls
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('environment')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1"
            >
              Control Center <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <EquipmentCard
              name="Irrigation Drip Pump"
              type="irrigationPump"
              isActive={equipment.irrigationPump}
              onToggle={() => toggleEquipment('irrigationPump')}
              notes="Main pump delivering nutrient-rich water to micro-drippers."
            />
            <EquipmentCard
              name="Ventilation Exhaust Fan"
              type="ventilationFan"
              isActive={equipment.ventilationFan}
              onToggle={() => toggleEquipment('ventilationFan')}
              notes="Maintains airflow and exhausts excess solar heat accumulation."
            />
            <EquipmentCard
              name="LED Grow Light Matrix"
              type="ledGrowLights"
              isActive={equipment.ledGrowLights}
              onToggle={() => toggleEquipment('ledGrowLights')}
              notes="Supplemental red/blue spectrum for target Daily Light Integral (DLI)."
            />
            <EquipmentCard
              name="CO₂ Enrichment System"
              type="co2Control"
              isActive={equipment.co2Control}
              onToggle={() => toggleEquipment('co2Control')}
              notes="Maintains 600-800 ppm target during daylight photosynthesis."
            />
          </div>
        </div>

        {/* Live Expert Decision Support Snippet */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Smart Decision Support</h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {activeRules.length} Active Rules
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              Automated inference engine evaluates real-time agronomic rules:
            </p>

            <div className="space-y-2.5">
              {activeRules.slice(0, 2).map(r => (
                <div
                  key={r.id}
                  className="p-2.5 bg-slate-950/80 border border-amber-800/40 rounded-xl text-xs"
                >
                  <div className="font-semibold text-amber-300 flex items-center justify-between">
                    <span>Rule #{r.ruleNumber}: {r.parameter}</span>
                    <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded bg-amber-950 text-amber-400">
                      {r.category}
                    </span>
                  </div>
                  <p className="text-slate-300 text-[11px] mt-1 leading-snug">
                    {r.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('expert-system')}
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              Open Full Expert Rule Engine <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Environmental Charts Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              24-Hour Environmental Trend Curves
            </h3>
          </div>
          <span className="text-xs text-slate-400">Time interval: 2 hours</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Chart 1: Temperature vs Time */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                  Temperature vs Time (°C)
                </div>
                <div className="text-[11px] text-slate-400">Target Range: 20°C – 29°C</div>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                Current: 27.2°C
              </span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis domain={[15, 35]} stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: number) => [`${val} °C`, 'Temperature']}
                  />
                  <Area type="monotone" dataKey="temp" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#tempGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Soil Moisture vs Time */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Soil Moisture vs Time (%)
                </div>
                <div className="text-[11px] text-slate-400">Target Range: 50% – 70%</div>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                Current: 54.0%
              </span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="moistGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis domain={[30, 80]} stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: number) => [`${val} %`, 'Soil Moisture']}
                  />
                  <Area type="monotone" dataKey="moisture" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#moistGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Humidity vs Time */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                  Relative Humidity vs Time (%)
                </div>
                <div className="text-[11px] text-slate-400">Target Range: 60% – 75%</div>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                Current: 68%
              </span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hourlyHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis domain={[50, 90]} stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: number) => [`${val} %`, 'Relative Humidity']}
                  />
                  <Line type="monotone" dataKey="humidity" stroke="#38bdf8" strokeWidth={2} dot={{ r: 3, fill: '#38bdf8' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 4: Light Intensity vs Time */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  Light Intensity vs Time (Lux)
                </div>
                <div className="text-[11px] text-slate-400">Target Range: 15,000 – 35,000 Lux</div>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                Current: 18,500 lux
              </span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="luxGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: number) => [`${val.toLocaleString()} Lux`, 'Light Intensity']}
                  />
                  <Area type="monotone" dataKey="light" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#luxGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
