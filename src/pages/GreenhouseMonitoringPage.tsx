import React, { useState } from 'react';
import {
  Activity,
  RefreshCw,
  Info,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Clock,
  Layers,
  Thermometer,
  Droplets,
  Sprout,
  Sun,
  Wind,
  FlaskConical
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { useGreenhouse } from '../context/GreenhouseContext';
import { SensorCard } from '../components/SensorCard';
import { SensorType } from '../types';

export const GreenhouseMonitoringPage: React.FC = () => {
  const { sensors, refreshSensorData, hourlyHistory, settings } = useGreenhouse();
  const [selectedMetric, setSelectedMetric] = useState<'all' | SensorType>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    refreshSensorData();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'critical') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
          <AlertCircle className="w-3 h-3" /> Critical
        </span>
      );
    }
    if (status === 'warning') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <AlertTriangle className="w-3 h-3" /> Warning
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
        <CheckCircle2 className="w-3 h-3" /> Normal
      </span>
    );
  };

  return (
    <div className="space-y-6" id="greenhouse-monitoring-page">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Unit I & II • Ground-Based Sensor System
            </span>
            <span className="text-xs text-slate-400 font-mono">Sampling: 10 sec</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Greenhouse Environmental Sensor Telemetry
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Continuous real-time telemetry from microclimate & soil sensors inside the tomato greenhouse.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/50 transition-all cursor-pointer"
          id="monitoring-refresh-btn"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Refresh Live Sensor Telemetry</span>
        </button>
      </div>

      {/* Mandatory Explanation Banner */}
      <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl text-xs text-emerald-200 flex items-start gap-3 shadow-sm">
        <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong>Ground-based Sensors Explanation:</strong> Ground-based sensors continuously collect environmental information from the greenhouse canopy and root zone. Real-time telemetry prevents thermal stress, blossom-end rot, and waterlogging while optimizing photosynthetic growth conditions for precision tomato farming.
        </div>
      </div>

      {/* 6 Sensor Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {sensors.map(sensor => (
          <SensorCard key={sensor.sensorId} sensor={sensor} />
        ))}
      </div>

      {/* Historical Sensor Comparison Chart */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Multi-Sensor Diurnal Trends & Historical Analysis</span>
            </h3>
            <p className="text-xs text-slate-400">
              Normalized 24-hour time series representing day/night cycles and actuator responses.
            </p>
          </div>

          {/* Metric Selector Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {[
              { id: 'all', label: 'Overview' },
              { id: 'temperature', label: 'Temp (°C)' },
              { id: 'soilMoisture', label: 'Moisture (%)' },
              { id: 'humidity', label: 'Humidity (%)' },
              { id: 'co2', label: 'CO₂ (ppm)' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedMetric(tab.id as any)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedMetric === tab.id
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart View */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyHistory} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />

              {(selectedMetric === 'all' || selectedMetric === 'temperature') && (
                <Line type="monotone" name="Temperature (°C)" dataKey="temp" stroke="#f43f5e" strokeWidth={2.5} dot={{ r: 3 }} />
              )}
              {(selectedMetric === 'all' || selectedMetric === 'soilMoisture') && (
                <Line type="monotone" name="Soil Moisture (%)" dataKey="moisture" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
              )}
              {(selectedMetric === 'all' || selectedMetric === 'humidity') && (
                <Line type="monotone" name="Humidity (%)" dataKey="humidity" stroke="#38bdf8" strokeWidth={2} dot={{ r: 2 }} />
              )}
              {selectedMetric === 'co2' && (
                <Line type="monotone" name="CO₂ (ppm)" dataKey="co2" stroke="#14b8a6" strokeWidth={2.5} dot={{ r: 3 }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sensor Detail Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            <span>Calibrated Sensor Telemetry Register</span>
          </h3>
          <span className="text-xs text-slate-500 font-mono">6 Connected Hardware Nodes</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950/50">
                <th className="py-3 px-4">Sensor Name & ID</th>
                <th className="py-3 px-4">Monitored Zone</th>
                <th className="py-3 px-4">Current Value</th>
                <th className="py-3 px-4">Optimal Range</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Last Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {sensors.map(sensor => (
                <tr key={sensor.sensorId} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-medium text-white flex items-center gap-2">
                    <span className="font-mono text-emerald-400 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-[10px]">
                      {sensor.sensorId}
                    </span>
                    <span>{sensor.name}</span>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-400">{sensor.zoneId}</td>
                  <td className="py-3 px-4 font-bold text-white font-mono text-sm">
                    {typeof sensor.value === 'number'
                      ? sensor.sensorType === 'light'
                        ? sensor.value.toLocaleString()
                        : sensor.value.toFixed(1)
                      : sensor.value}{' '}
                    <span className="text-xs font-normal text-slate-400 font-sans">{sensor.unit}</span>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-400">
                    {sensor.minOptimal} – {sensor.maxOptimal} {sensor.unit}
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(sensor.status)}</td>
                  <td className="py-3 px-4 text-slate-500 font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-600" />
                    <span>{sensor.timestamp}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
