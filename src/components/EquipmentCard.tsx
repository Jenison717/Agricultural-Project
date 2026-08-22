import React from 'react';
import {
  Power,
  RotateCw,
  Droplet,
  Fan,
  SunMedium,
  Wind,
  Snowflake,
  Sparkles
} from 'lucide-react';
import { EquipmentState } from '../types';

interface EquipmentCardProps {
  name: string;
  type: keyof EquipmentState;
  isActive: boolean | string;
  onToggle: () => void;
  autoMode?: boolean;
  runtime?: string;
  notes?: string;
}

const getEquipmentIcon = (type: keyof EquipmentState) => {
  switch (type) {
    case 'irrigationPump':
      return Droplet;
    case 'ventilationFan':
      return Fan;
    case 'ledGrowLights':
      return SunMedium;
    case 'co2Control':
      return Wind;
    case 'coolingSystem':
      return Snowflake;
    case 'mistingSystem':
      return Sparkles;
    default:
      return Power;
  }
};

export const EquipmentCard: React.FC<EquipmentCardProps> = ({
  name,
  type,
  isActive,
  onToggle,
  autoMode = true,
  runtime = '4.2 hrs today',
  notes
}) => {
  const Icon = getEquipmentIcon(type);
  const isRunning = typeof isActive === 'boolean' ? isActive : isActive !== 'Standby';

  return (
    <div
      id={`equipment-${type}`}
      className={`p-3.5 rounded-xl border transition-all duration-200 ${
        isRunning
          ? 'bg-emerald-950/20 border-emerald-500/40 shadow-sm shadow-emerald-950/30'
          : 'bg-slate-900/80 border-slate-800'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-lg border ${
              isRunning
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                : 'bg-slate-800 border-slate-700 text-slate-500'
            }`}
          >
            <Icon className={`w-4 h-4 ${isRunning && type === 'ventilationFan' ? 'animate-spin' : ''}`} />
          </div>

          <div>
            <div className="font-semibold text-xs text-white flex items-center gap-2">
              <span>{name}</span>
              {autoMode && (
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                  AUTO
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Status:{' '}
              <span
                className={`font-semibold font-mono ${
                  isRunning ? 'text-emerald-400' : 'text-slate-500'
                }`}
              >
                {typeof isActive === 'boolean' ? (isActive ? 'ON' : 'OFF') : isActive}
              </span>
            </div>
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={onToggle}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            isRunning
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
          }`}
          id={`toggle-btn-${type}`}
        >
          <Power className="w-3 h-3" />
          <span>{isRunning ? 'Running' : 'Start'}</span>
        </button>
      </div>

      {notes && <p className="text-[10px] text-slate-400 mt-2 italic">{notes}</p>}
    </div>
  );
};
