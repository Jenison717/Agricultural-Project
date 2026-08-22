import React, { useState } from 'react';
import {
  Sprout,
  Camera,
  Layers,
  TrendingUp,
  Activity,
  Info,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Scan,
  Maximize2
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { useGreenhouse } from '../context/GreenhouseContext';

export const CropGrowthPage: React.FC = () => {
  const { cropGrowth, settings } = useGreenhouse();
  const currentWeek = cropGrowth[cropGrowth.length - 1];

  const [activeTab, setActiveTab] = useState<'height' | 'leafArea' | 'growthRate'>('height');

  return (
    <div className="space-y-6" id="crop-growth-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Unit I & II • Online Plant Growth Monitoring & Remote Sensing
            </span>
            <span className="text-xs text-slate-400 font-mono">Week 7 Development</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Tomato Vegetative Biometrics & Remote Sensing Feed
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Non-destructive digital crop measurement, canopy expansion modeling, and simulated optical disease detection.
          </p>
        </div>
      </div>

      {/* 5 Core Biometric Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
          <div className="text-[11px] text-slate-400 font-medium uppercase">Plant Height</div>
          <div className="text-2xl font-extrabold font-mono text-white mt-1">
            {currentWeek.plantHeight} <span className="text-xs font-sans text-slate-400">cm</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +18.5 cm this week
          </div>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
          <div className="text-[11px] text-slate-400 font-medium uppercase">Total Leaf Area</div>
          <div className="text-2xl font-extrabold font-mono text-teal-400 mt-1">
            {currentWeek.leafArea} <span className="text-xs font-sans text-slate-400">cm²</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">LAI: 3.2 (Optimal canopy)</div>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
          <div className="text-[11px] text-slate-400 font-medium uppercase">Number of Leaves</div>
          <div className="text-2xl font-extrabold font-mono text-white mt-1">
            {currentWeek.leafCount} <span className="text-xs font-sans text-slate-400">leaves</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">6 flowering trusses</div>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
          <div className="text-[11px] text-slate-400 font-medium uppercase">Growth Rate</div>
          <div className="text-2xl font-extrabold font-mono text-emerald-400 mt-1">
            {currentWeek.growthRate} <span className="text-xs font-sans text-slate-400">cm/day</span>
          </div>
          <div className="text-[10px] text-emerald-400 mt-1">Flowering peak phase</div>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl col-span-2 sm:col-span-1">
          <div className="text-[11px] text-slate-400 font-medium uppercase">Crop Health Score</div>
          <div className="text-2xl font-extrabold font-mono text-emerald-400 mt-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{currentWeek.healthScore}%</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">NDVI Index: {currentWeek.ndvi}</div>
        </div>
      </div>

      {/* Simulated Camera Remote Sensing Card & Growth Model */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Remote Sensing & Simulated Camera Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Remote Sensing / Camera Monitoring
              </h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono flex items-center gap-1">
              <Scan className="w-3 h-3" /> CV Analysis
            </span>
          </div>

          {/* Simulated Camera Viewfinder Frame */}
          <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950 aspect-video flex flex-col items-center justify-center p-4 text-center">
            {/* Viewfinder crosshairs */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />

            <div className="text-4xl mb-2">🍅🌿</div>
            <div className="text-xs font-bold text-white">
              Simulated Camera-Based Crop Monitoring
            </div>
            <p className="text-[10px] text-slate-400 max-w-xs mt-1">
              RGB + Near-Infrared (NIR) simulated canopy feed for automated chlorophyll index calculation.
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-900/90 text-[10px] text-emerald-400 font-mono border border-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              Optical Telemetry Live (Simulated)
            </div>
          </div>

          {/* Diagnostic Observations Checklist */}
          <div className="space-y-2 text-xs">
            <div className="font-semibold text-slate-300">Automated Computer Vision Observations:</div>

            <div className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400">Leaf Colour & Pigment:</span>
              <span className="font-bold text-emerald-400 font-mono">Healthy (Deep Green)</span>
            </div>

            <div className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400">Plant Growth Trajectory:</span>
              <span className="font-bold text-white font-mono">Normal (Optimal Elongation)</span>
            </div>

            <div className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400">Disease Indication:</span>
              <span className="font-bold text-emerald-400 font-mono">Low (&lt; 2% Blight Risk)</span>
            </div>

            <div className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-400">Overall Crop Health:</span>
              <span className="font-bold text-emerald-300 font-mono">Good (91% Rating)</span>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 italic">
            * Academic Disclaimer: This is a simulated visual crop inspection component demonstrating remote sensing capabilities for precision agriculture.
          </p>
        </div>

        {/* Right: 7-Week Growth Trajectory Charts */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Tomato Phenological Development Curve (Weeks 1 – 7)</span>
              </h3>
              <p className="text-xs text-slate-400">
                Tracking vegetative elongation from transplanting to fruit setting.
              </p>
            </div>

            {/* Tab switch */}
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setActiveTab('height')}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  activeTab === 'height'
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Height (cm)
              </button>
              <button
                onClick={() => setActiveTab('leafArea')}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  activeTab === 'leafArea'
                    ? 'bg-teal-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Leaf Area (cm²)
              </button>
              <button
                onClick={() => setActiveTab('growthRate')}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  activeTab === 'growthRate'
                    ? 'bg-amber-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Growth Rate
              </button>
            </div>
          </div>

          {/* Main Chart */}
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {activeTab === 'height' ? (
                <AreaChart data={cropGrowth} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="heightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(v) => `W${v.split(' ')[1]}`} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: number) => [`${val} cm`, 'Plant Height']}
                  />
                  <Area type="monotone" dataKey="plantHeight" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#heightGrad)" />
                </AreaChart>
              ) : activeTab === 'leafArea' ? (
                <AreaChart data={cropGrowth} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(v) => `W${v.split(' ')[1]}`} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: number) => [`${val} cm²`, 'Leaf Area']}
                  />
                  <Area type="monotone" dataKey="leafArea" stroke="#14b8a6" strokeWidth={2.5} fillOpacity={1} fill="url(#leafGrad)" />
                </AreaChart>
              ) : (
                <BarChart data={cropGrowth} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(v) => `W${v.split(' ')[1]}`} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: number) => [`${val} cm/day`, 'Growth Rate']}
                  />
                  <Bar dataKey="growthRate" name="Daily Growth (cm/day)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Growth Stage Progression Bar */}
          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs">
            <div className="font-semibold text-slate-300 mb-2">Tomato Phenological Growth Stages:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Weeks 1-2</div>
                <div className="font-bold text-slate-200">Vegetative</div>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Weeks 3-4</div>
                <div className="font-bold text-slate-200">Canopy Branching</div>
              </div>
              <div className="p-2 rounded bg-emerald-950 border border-emerald-600/50 text-emerald-300">
                <div className="text-emerald-400 font-bold">Weeks 5-7 (Active)</div>
                <div className="font-bold">Flowering & Fruit Set</div>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Weeks 8-12</div>
                <div className="font-bold text-slate-200">Fruit Ripening</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
