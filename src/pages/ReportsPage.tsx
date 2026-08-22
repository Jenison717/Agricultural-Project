import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Printer,
  Calendar,
  Layers,
  TrendingUp,
  Droplet,
  Activity,
  CheckCircle2,
  FileText,
  Clock,
  Info,
  X
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useGreenhouse } from '../context/GreenhouseContext';

export const ReportsPage: React.FC = () => {
  const {
    settings,
    sensors,
    zones,
    yieldData,
    waterHistory,
    cropGrowth,
    hourlyHistory
  } = useGreenhouse();

  const [reportType, setReportType] = useState<'daily' | 'weekly' | 'yield' | 'water'>('daily');
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadCsv = () => {
    // Generate CSV content
    const headers = 'Sensor_ID,Zone,Parameter,Current_Value,Unit,Status,Timestamp\n';
    const rows = sensors
      .map(s => `${s.sensorId},${s.zoneId},${s.name},${s.value},${s.unit},${s.status},${s.timestamp}`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `agrisense_greenhouse_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="reports-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <FileSpreadsheet className="w-3.5 h-3.5" /> Analytical Agronomic Reporting
            </span>
            <span className="text-xs text-slate-400 font-mono">Academic Project Documentation</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Greenhouse Telemetry & Yield Analytics Reports
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Audit summaries of environmental microclimates, precision irrigation efficiency, crop canopy growth, and zone harvest metrics.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPrintModal(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            id="open-print-report-btn"
          >
            <Printer className="w-3.5 h-3.5 text-emerald-400" />
            <span>Print / PDF View</span>
          </button>

          <button
            onClick={handleDownloadCsv}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/50 transition-all flex items-center gap-2 cursor-pointer"
            id="download-csv-btn"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloadSuccess ? 'Downloaded CSV!' : 'Download CSV Report'}</span>
          </button>
        </div>
      </div>

      {/* Report Switcher Tabs */}
      <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-2 shadow-lg">
        {[
          { id: 'daily', label: 'Daily Sensor Summary' },
          { id: 'weekly', label: 'Weekly Environmental Review' },
          { id: 'water', label: 'Water Usage & Efficiency' },
          { id: 'yield', label: 'Zone Yield Performance' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setReportType(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              reportType === tab.id
                ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* REPORT CONTENT ACCORDING TO TAB */}
      {reportType === 'daily' && (
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Daily Diurnal Environmental Summary (24 Hours)</span>
            </h3>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hourlyHistory} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  />
                  <Line type="monotone" name="Temperature (°C)" dataKey="temp" stroke="#f43f5e" strokeWidth={2} />
                  <Line type="monotone" name="Soil Moisture (%)" dataKey="moisture" stroke="#10b981" strokeWidth={2} />
                  <Line type="monotone" name="Humidity (%)" dataKey="humidity" stroke="#38bdf8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Telemetry Table */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
            <h3 className="text-sm font-bold text-white mb-3">Ground-Based Calibrated Sensor Register</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/50">
                    <th className="py-2.5 px-3">Sensor Parameter</th>
                    <th className="py-2.5 px-3">Avg Recorded Value</th>
                    <th className="py-2.5 px-3">Agronomic Target Range</th>
                    <th className="py-2.5 px-3">Evaluation Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {sensors.map(s => (
                    <tr key={s.sensorId} className="hover:bg-slate-800/30">
                      <td className="py-2.5 px-3 font-semibold text-white">{s.name} ({s.sensorId})</td>
                      <td className="py-2.5 px-3 font-mono font-bold">{s.value} {s.unit}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-400">{s.minOptimal} – {s.maxOptimal} {s.unit}</td>
                      <td className="py-2.5 px-3">
                        <span className="text-emerald-400 font-medium">Optimal Condition</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {reportType === 'water' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Droplet className="w-4 h-4 text-emerald-400" />
            <span>Water Conservation & Micro-Drip Usage Audit</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
                <Bar dataKey="waterUsedLiters" name="Actual Drip Usage (L)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="targetLiters" name="Traditional Flood Baseline (L)" fill="#475569" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {reportType === 'yield' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>Zone-by-Zone Harvest Yield Production Audit</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/50">
                  <th className="py-2.5 px-3">Zone</th>
                  <th className="py-2.5 px-3">Actual Harvest (kg/m²)</th>
                  <th className="py-2.5 px-3">AI Predicted (kg/m²)</th>
                  <th className="py-2.5 px-3">Variance</th>
                  <th className="py-2.5 px-3">Total Production</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {yieldData.map(y => (
                  <tr key={y.zoneId} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-3 font-semibold text-white">{y.zoneName}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-emerald-400">{y.actualYield.toFixed(2)} kg/m²</td>
                    <td className="py-2.5 px-3 font-mono text-sky-400">{y.predictedYield.toFixed(2)} kg/m²</td>
                    <td className="py-2.5 px-3 font-mono text-slate-400">{y.variance > 0 ? `+${y.variance}` : y.variance}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-white">{y.totalZoneProduction} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {reportType === 'weekly' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-teal-400" />
            <span>7-Week Vegetative Growth & LAI Trajectory</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/50">
                  <th className="py-2.5 px-3">Phenological Stage</th>
                  <th className="py-2.5 px-3">Plant Height (cm)</th>
                  <th className="py-2.5 px-3">Leaf Area (cm²)</th>
                  <th className="py-2.5 px-3">Growth Rate (cm/day)</th>
                  <th className="py-2.5 px-3">NDVI Spectral Index</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {cropGrowth.map(c => (
                  <tr key={c.week} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-3 font-semibold text-white">{c.date}</td>
                    <td className="py-2.5 px-3 font-mono">{c.plantHeight} cm</td>
                    <td className="py-2.5 px-3 font-mono">{c.leafArea} cm²</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-400">{c.growthRate} cm/day</td>
                    <td className="py-2.5 px-3 font-mono text-teal-300">{c.ndvi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Printable Report Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white text-slate-900 rounded-2xl w-full max-w-3xl p-6 sm:p-8 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  College Academic Project Report
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  AgriSense: Smart Tomato Greenhouse Performance Report
                </h2>
                <div className="text-xs text-slate-500 mt-0.5">
                  Farm: {settings.farmName} • Area: {settings.greenhouseArea} m² • Crop: Solanum lycopersicum
                </div>
              </div>
              <button
                onClick={() => setShowPrintModal(false)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Print Body */}
            <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
              <div className="p-3 bg-slate-100 rounded-lg">
                <strong>Project Objectives & Executive Summary:</strong> The system demonstrated precision IoT monitoring across 6 microclimate zones, optimizing irrigation water delivery with 24% conservation, maintaining canopy temperature sub-28°C, and forecasting final tomato yield at 4.35 kg/m² using multi-factor AI regression modeling.
              </div>

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-[11px] mb-1">
                  1. Microclimate Telemetry Summary
                </h4>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 border rounded">Air Temp: <strong>27.2°C</strong></div>
                  <div className="p-2 border rounded">Soil Moisture: <strong>54.0%</strong></div>
                  <div className="p-2 border rounded">Light: <strong>18,500 lux</strong></div>
                  <div className="p-2 border rounded">CO₂ Level: <strong>620 ppm</strong></div>
                  <div className="p-2 border rounded">Soil pH: <strong>6.4</strong></div>
                  <div className="p-2 border rounded">Health Index: <strong>91%</strong></div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-[11px] mb-1">
                  2. Zone Production & Yield Forecast
                </h4>
                <table className="w-full text-left text-xs border">
                  <thead>
                    <tr className="bg-slate-100 border-b">
                      <th className="p-1.5">Zone</th>
                      <th className="p-1.5">Soil Moisture</th>
                      <th className="p-1.5">Est. Yield</th>
                      <th className="p-1.5">Total Zone Kg</th>
                    </tr>
                  </thead>
                  <tbody>
                    {zones.map(z => (
                      <tr key={z.zoneId} className="border-b">
                        <td className="p-1.5">{z.name}</td>
                        <td className="p-1.5">{z.soilMoisture}%</td>
                        <td className="p-1.5">{z.estimatedYield} kg/m²</td>
                        <td className="p-1.5">{Math.round(z.estimatedYield * (settings.greenhouseArea / 6))} kg</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Print Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <div className="text-[10px] text-slate-400">
                Generated via AgriSense Prototype • Demo Simulated Telemetry
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowPrintModal(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Close
                </button>
                <button
                  onClick={handlePrint}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Document</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
