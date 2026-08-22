import React from 'react';
import {
  Thermometer,
  Droplets,
  Sprout,
  Sun,
  Wind,
  FlaskConical,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { SensorReading, SensorType } from '../types';

interface SensorCardProps {
  sensor: SensorReading;
  onClick?: () => void;
}

const getSensorIcon = (type: SensorType) => {
  switch (type) {
    case 'temperature':
      return Thermometer;
    case 'humidity':
      return Droplets;
    case 'soilMoisture':
      return Sprout;
    case 'light':
      return Sun;
    case 'co2':
      return Wind;
    case 'ph':
      return FlaskConical;
    default:
      return Thermometer;
  }
};

const getSensorColor = (type: SensorType) => {
  switch (type) {
    case 'temperature':
      return { iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20', accent: 'text-rose-400' };
    case 'humidity':
      return { iconBg: 'bg-sky-500/10 text-sky-400 border-sky-500/20', accent: 'text-sky-400' };
    case 'soilMoisture':
      return { iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', accent: 'text-emerald-400' };
    case 'light':
      return { iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20', accent: 'text-amber-400' };
    case 'co2':
      return { iconBg: 'bg-teal-500/10 text-teal-400 border-teal-500/20', accent: 'text-teal-400' };
    case 'ph':
      return { iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', accent: 'text-indigo-400' };
    default:
      return { iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', accent: 'text-emerald-400' };
  }
};

export const SensorCard: React.FC<SensorCardProps> = ({ sensor, onClick }) => {
  const Icon = getSensorIcon(sensor.sensorType);
  const color = getSensorColor(sensor.sensorType);

  const statusBadge = () => {
    if (sensor.status === 'critical') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30">
          <AlertCircle className="w-2.5 h-2.5" /> Critical
        </span>
      );
    }
    if (sensor.status === 'warning') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <AlertTriangle className="w-2.5 h-2.5" /> Warning
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
        <CheckCircle2 className="w-2.5 h-2.5" /> Normal
      </span>
    );
  };

  const trendIcon = () => {
    if (sensor.trend === 'up') return <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />;
    if (sensor.trend === 'down') return <TrendingDown className="w-3.5 h-3.5 text-amber-400" />;
    return <Minus className="w-3.5 h-3.5 text-slate-500" />;
  };

  return (
    <div
      onClick={onClick}
      id={`sensor-card-${sensor.sensorType}`}
      className="bg-slate-900/90 border border-slate-800 hover:border-emerald-800/60 rounded-xl p-4 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-950/20 group relative overflow-hidden cursor-pointer"
    >
      {/* Top row */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg border ${color.iconBg}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-xs text-slate-200 group-hover:text-white">
              {sensor.name}
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              ID: {sensor.sensorId}
            </div>
          </div>
        </div>

        <div>{statusBadge()}</div>
      </div>

      {/* Main Value Display */}
      <div className="flex items-baseline justify-between mt-1">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight font-mono">
            {typeof sensor.value === 'number'
              ? sensor.sensorType === 'light'
                ? sensor.value.toLocaleString()
                : sensor.value.toFixed(sensor.sensorType === 'ph' ? 2 : 1)
              : sensor.value}
          </span>
          <span className="text-xs font-semibold text-slate-400 font-sans">
            {sensor.unit}
          </span>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-md">
          {trendIcon()}
          <span className="capitalize">{sensor.trend}</span>
        </div>
      </div>

      {/* Optimal Range & Target Bar */}
      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span>Target: {sensor.minOptimal} – {sensor.maxOptimal} {sensor.unit}</span>
        <span className="text-[10px] text-slate-500 font-mono">{sensor.timestamp}</span>
      </div>
    </div>
  );
};
