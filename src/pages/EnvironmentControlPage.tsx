import React from 'react';
import {
  Thermometer,
  Droplets,
  SunMedium,
  Wind,
  Fan,
  Snowflake,
  Info,
  Power,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Clock
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useGreenhouse } from '../context/GreenhouseContext';
import { EquipmentCard } from '../components/EquipmentCard';

export const EnvironmentControlPage: React.FC = () => {
  const {
    sensors,
    equipment,
    toggleEquipment,
    settings,
    hourlyHistory,
    updateSettings
  } = useGreenhouse();

  const tempSensor = sensors.find(s => s.sensorType === 'temperature');
  const humSensor = sensors.find(s => s.sensorType === 'humidity');
  const lightSensor = sensors.find(s => s.sensorType === 'light');
  const co2Sensor = sensors.find(s => s.sensorType === 'co2');

  return (
    <div className="space-y-6" id="environment-control-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Unit II • Environment Control Systems
            </span>
            <span className="text-xs text-slate-400 font-mono">Microclimate Loop</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Greenhouse Environmental & Actuator Management
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Precision regulation of thermal gradients, vapor pressure deficit (VPD), artificial supplemental lighting, ventilation, and CO₂ gas enrichment.
          </p>
        </div>
      </div>

      {/* Mandatory CO2 & Photosynthesis Explanation Banner */}
      <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl text-xs text-emerald-200 flex items-start gap-3 shadow-sm">
        <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong>Photosynthesis & CO₂ Monitoring in Greenhouses:</strong> Carbon dioxide (CO₂) is the fundamental substrate for tomato photosynthetic carbon fixation ($C_3$ pathway). In enclosed greenhouses, daylight photosynthesis rapidly depletes ambient CO₂ below 350 ppm, severely capping crop growth rate. Monitoring and enriching CO₂ to 600–900 ppm during daylight increases fruit yield by 15–25%.
          <span className="block text-[11px] text-emerald-400/80 mt-1">
            * Note: This software simulates automated recommendations and control states rather than physically dispensing pressurized gas.
          </span>
        </div>
      </div>

      {/* 4 Environmental Subsystems Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 1. TEMPERATURE & COOLING */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
                <Thermometer className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">1. Temperature & Cooling Management</h3>
                <p className="text-[11px] text-slate-400">Optimal vegetative range: 21°C – 28°C</p>
              </div>
            </div>
            <span className="text-sm font-extrabold font-mono text-white bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              {tempSensor?.value ?? 27.2}°C
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <EquipmentCard
              name="Evaporative Cooling System"
              type="coolingSystem"
              isActive={equipment.coolingSystem}
              onToggle={() => toggleEquipment('coolingSystem')}
              notes="Wet pad and extraction cooling cycle."
            />
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Thermal Setpoint:</span>
                <span className="font-bold text-white font-mono">{settings.temperatureWarningThreshold}°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Automated Cooling:</span>
                <span className="text-emerald-400 font-semibold">Enabled (&gt;29°C trigger)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Canopy Status:</span>
                <span className="text-emerald-300">Optimal (No heat stress)</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. HUMIDITY & MISTING */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                <Droplets className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">2. Relative Humidity & Misting Foggers</h3>
                <p className="text-[11px] text-slate-400">Optimal range: 60% – 75% RH</p>
              </div>
            </div>
            <span className="text-sm font-extrabold font-mono text-white bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              {humSensor?.value ?? 68}%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <EquipmentCard
              name="High-Pressure Fogging"
              type="mistingSystem"
              isActive={equipment.mistingSystem}
              onToggle={() => toggleEquipment('mistingSystem')}
              notes="Micro-droplet humidity augmentation."
            />
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Vapor Deficit (VPD):</span>
                <span className="font-bold text-sky-300 font-mono">0.85 kPa (Optimal)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Fungal Risk Index:</span>
                <span className="text-emerald-400 font-semibold">Low (Clean canopy)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Target Fogging Trigger:</span>
                <span className="text-slate-300 font-mono">&lt; 50% RH</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. ARTIFICIAL LIGHTING */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <SunMedium className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">3. Artificial Supplemental LED Lighting</h3>
                <p className="text-[11px] text-slate-400">Photoperiod & Daily Light Integral (DLI)</p>
              </div>
            </div>
            <span className="text-sm font-extrabold font-mono text-white bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              {lightSensor?.value.toLocaleString() ?? '18,500'} lux
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <EquipmentCard
              name="LED Grow Light Array"
              type="ledGrowLights"
              isActive={equipment.ledGrowLights}
              onToggle={() => toggleEquipment('ledGrowLights')}
              notes="Full-spectrum 660nm Red / 450nm Blue LEDs."
            />
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Daily Operating Hours:</span>
                <span className="font-bold text-white font-mono">14 hrs / day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Min Lux Threshold:</span>
                <span className="font-mono text-amber-300">&lt; {settings.lightThreshold.toLocaleString()} Lux</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Solar Supplement:</span>
                <span className="text-emerald-400 font-semibold">Auto Standby (Sufficient Sun)</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. VENTILATION & EXHAUST */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Fan className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">4. Ventilation & Air Circulation</h3>
                <p className="text-[11px] text-slate-400">Roof extraction louvers & horizontal fans</p>
              </div>
            </div>
            <span className="text-sm font-extrabold font-mono text-emerald-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              {equipment.ventilationFan ? 'RUNNING' : 'STOPPED'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <EquipmentCard
              name="Extraction Roof Fans"
              type="ventilationFan"
              isActive={equipment.ventilationFan}
              onToggle={() => toggleEquipment('ventilationFan')}
              notes="Exhausts humid hot air out of roof vents."
            />
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Trigger Temperature:</span>
                <span className="font-bold text-white font-mono">&gt; 26.5°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Air Exchange Rate:</span>
                <span className="text-slate-300 font-mono">18 ACH (Air changes/hr)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Boundary Layer:</span>
                <span className="text-emerald-400 font-semibold">Reduced leaf resistance</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CO2 Monitoring & Diurnal Chart */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                5. CO₂ Concentration & Daylight Photosynthetic Curve
              </h3>
              <p className="text-xs text-slate-400">
                Continuous NDIR CO₂ sensor telemetry with scheduled enrichment dosers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-teal-300 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              Current: {co2Sensor?.value ?? 620} ppm
            </span>
            <button
              onClick={() => toggleEquipment('co2Control')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                equipment.co2Control === 'Enriching'
                  ? 'bg-teal-600 hover:bg-teal-500 text-white shadow-lg'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
              }`}
            >
              {equipment.co2Control === 'Enriching' ? 'Active Enriching (800 ppm)' : 'Enrichment Standby'}
            </button>
          </div>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis domain={[400, 1000]} stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                formatter={(val: number) => [`${val} ppm`, 'CO₂ Concentration']}
              />
              <Area type="monotone" dataKey="co2" stroke="#14b8a6" strokeWidth={2.5} fillOpacity={1} fill="url(#co2Grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
