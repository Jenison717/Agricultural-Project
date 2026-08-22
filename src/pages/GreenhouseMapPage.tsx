import React, { useState } from 'react';
import {
  MapPin,
  Compass,
  Layers,
  Info,
  Droplet,
  Thermometer,
  Sprout,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Eye,
  Crosshair,
  Sliders
} from 'lucide-react';
import { useGreenhouse } from '../context/GreenhouseContext';
import { ZoneData } from '../types';

export const GreenhouseMapPage: React.FC = () => {
  const {
    zones,
    settings,
    selectedZoneId,
    setSelectedZoneId,
    toggleEquipment,
    equipment
  } = useGreenhouse();

  const [activeLayer, setActiveLayer] = useState<'status' | 'moisture' | 'yield' | 'ndvi'>('status');

  const selectedZone = zones.find(z => z.zoneId === selectedZoneId) || zones[0];

  const getZoneBgColor = (zone: ZoneData) => {
    if (activeLayer === 'moisture') {
      if (zone.soilMoisture < 45) return 'bg-rose-950/40 border-rose-600/60 text-rose-300';
      if (zone.soilMoisture < 55) return 'bg-amber-950/40 border-amber-500/60 text-amber-300';
      return 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300';
    }
    if (activeLayer === 'yield') {
      if (zone.estimatedYield < 3.5) return 'bg-amber-950/40 border-amber-500/60 text-amber-300';
      if (zone.estimatedYield >= 4.5) return 'bg-emerald-950/50 border-emerald-400 text-emerald-300';
      return 'bg-teal-950/40 border-teal-500/60 text-teal-300';
    }
    if (activeLayer === 'ndvi') {
      if (zone.ndvIndex < 0.7) return 'bg-rose-950/40 border-rose-500/60 text-rose-300';
      if (zone.ndvIndex < 0.8) return 'bg-amber-950/40 border-amber-500/60 text-amber-300';
      return 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300';
    }

    // Default status mode
    if (zone.cropHealth === 'Attention Required') {
      return 'bg-rose-950/30 border-rose-500/70 text-rose-300 shadow-rose-950/30';
    }
    if (zone.cropHealth === 'Moderate') {
      return 'bg-amber-950/30 border-amber-500/70 text-amber-300 shadow-amber-950/30';
    }
    return 'bg-emerald-950/20 border-emerald-600/50 text-emerald-300 shadow-emerald-950/20';
  };

  return (
    <div className="space-y-6" id="greenhouse-map-page">
      {/* Header & GIS Overview */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Unit I • Spatial GIS & GPS Mapping
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Coordinates: {settings.latitude}° N, {settings.longitude}° E
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Greenhouse Spatial Grid & Microclimate Map
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Spatial 6-zone matrix representing microclimate variability across the 1,000 m² greenhouse canopy.
          </p>
        </div>

        {/* GIS Layer Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
          <span className="text-[11px] text-slate-400 px-2 font-medium">GIS Layer:</span>
          {[
            { id: 'status', label: 'Crop Health' },
            { id: 'moisture', label: 'Soil Moisture' },
            { id: 'yield', label: 'Yield (kg/m²)' },
            { id: 'ndvi', label: 'NDVI Canopy' },
          ].map(layer => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id as any)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                activeLayer === layer.id
                  ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mandatory GIS/GPS Academic Explanation Banner */}
      <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl text-xs text-emerald-200 flex items-start gap-3 shadow-sm">
        <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-emerald-300">GPS / GIS Mapping in Precision Farming:</strong> GPS is used to identify the farm and greenhouse geospatial location, while GIS (Geographic Information System) organizes and visualizes spatial variability such as soil moisture gradients, temperature shifts, canopy NDVI, and localized yield across different greenhouse bays and zones.
          <span className="block text-[11px] text-emerald-400/80 mt-1">
            * Note: This interface is a conceptual academic GIS representation with simulated spatial telemetry.
          </span>
        </div>
      </div>

      {/* Main Grid & Zone Inspector Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: 6-Zone Interactive Spatial Grid */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Greenhouse Bay Layout (1,000 m² • 6 Zones)
              </h3>
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              [North-West ➔ South-East Orientation]
            </div>
          </div>

          {/* 6-Zone Matrix Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {zones.map(zone => {
              const isSelected = zone.zoneId === selectedZoneId;
              const colorClasses = getZoneBgColor(zone);

              return (
                <div
                  key={zone.zoneId}
                  onClick={() => setSelectedZoneId(zone.zoneId)}
                  id={`zone-card-${zone.zoneId}`}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer relative overflow-hidden group ${colorClasses} ${
                    isSelected ? 'ring-2 ring-emerald-400 shadow-xl scale-[1.02]' : 'hover:scale-[1.01]'
                  }`}
                >
                  {/* Zone Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-slate-900/80 border border-slate-700 flex items-center justify-center font-bold text-xs font-mono text-white">
                        {zone.zoneId.split('-')[1]}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-white">{zone.name}</div>
                        <div className="text-[10px] text-slate-400">{zone.plantsCount} plants</div>
                      </div>
                    </div>

                    {/* Crop Health Badge */}
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        zone.cropHealth === 'Healthy'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : zone.cropHealth === 'Moderate'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                      }`}
                    >
                      {zone.cropHealth}
                    </span>
                  </div>

                  {/* 4 Metric Pills */}
                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-[11px] flex items-center gap-1">
                        <Droplet className="w-3 h-3 text-emerald-400" /> Moisture:
                      </span>
                      <span className={`font-mono font-bold ${zone.soilMoisture < 45 ? 'text-rose-400 font-bold' : 'text-slate-200'}`}>
                        {zone.soilMoisture}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-[11px] flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-rose-400" /> Temp:
                      </span>
                      <span className="font-mono font-bold text-slate-200">{zone.temperature}°C</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-[11px] flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-amber-400" /> Est. Yield:
                      </span>
                      <span className="font-mono font-bold text-amber-300">{zone.estimatedYield} kg/m²</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-[11px] flex items-center gap-1">
                        <Sprout className="w-3 h-3 text-teal-400" /> NDVI:
                      </span>
                      <span className="font-mono font-bold text-teal-300">{zone.ndvIndex}</span>
                    </div>
                  </div>

                  {zone.status === 'warning' && (
                    <div className="mt-2 text-[10px] text-amber-300 flex items-center gap-1 bg-amber-950/60 p-1.5 rounded border border-amber-700/50">
                      <AlertTriangle className="w-3 h-3 text-amber-400 flex-shrink-0" />
                      <span>{zone.notes}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Status Legend */}
          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span className="font-semibold text-slate-300">Map Legend:</span>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span>Healthy (Optimal)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span>Moderate</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span>Attention Required</span>
              </div>
            </div>
            <div className="text-[11px] text-slate-500">Click any zone to inspect</div>
          </div>
        </div>

        {/* Right: Selected Zone Inspector */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider">
                  Zone Inspector
                </span>
                <h3 className="text-base font-bold text-white">{selectedZone.name}</h3>
              </div>
              <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
                {selectedZone.zoneId}
              </span>
            </div>

            {/* Diagnostic Parameters */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400">Crop Health Index</span>
                <span className="font-bold text-white font-mono">{selectedZone.healthScore}% ({selectedZone.cropHealth})</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400">Soil Moisture</span>
                <span className={`font-bold font-mono ${selectedZone.soilMoisture < 45 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {selectedZone.soilMoisture}%
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400">Temperature</span>
                <span className="font-bold text-white font-mono">{selectedZone.temperature}°C</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400">Estimated Yield Production</span>
                <span className="font-bold text-amber-400 font-mono">{selectedZone.estimatedYield} kg/m²</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400">Last Irrigated</span>
                <span className="text-slate-400 font-mono">{selectedZone.lastIrrigated}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
              <div className="font-semibold text-slate-300 mb-1">Agronomic Observation:</div>
              <p className="text-slate-400 text-[11px] leading-relaxed">{selectedZone.notes}</p>
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="pt-4 border-t border-slate-800 mt-4">
            <button
              onClick={() => toggleEquipment('irrigationPump')}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                equipment.irrigationPump
                  ? 'bg-rose-600 hover:bg-rose-500 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/50'
              }`}
              id="zone-quick-irrigate-btn"
            >
              <Droplet className="w-3.5 h-3.5" />
              <span>{equipment.irrigationPump ? 'Stop Active Drip Irrigation' : `Trigger Precision Irrigation (${selectedZone.name.split(' ')[0]})`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
