import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Filter,
  Trash2,
  Plus,
  Clock,
  MapPin,
  Sliders,
  Check
} from 'lucide-react';
import { useGreenhouse } from '../context/GreenhouseContext';
import { StatusSeverity, AlertItem } from '../types';

export const AlertsPage: React.FC = () => {
  const { alerts, acknowledgeAlert, clearAlerts, addAlert } = useGreenhouse();
  const [filterSeverity, setFilterSeverity] = useState<'all' | StatusSeverity>('all');

  const filteredAlerts = alerts.filter(a => {
    if (filterSeverity === 'all') return true;
    return a.severity === filterSeverity;
  });

  const unreadCount = alerts.filter(a => !a.acknowledged).length;

  const handleSimulateNewAlert = () => {
    addAlert({
      zoneId: 'ZONE-D',
      parameter: 'Soil Moisture',
      severity: 'warning',
      message: 'Simulated alert: Zone D soil moisture dropped below 42%.',
      recommendation: 'Initiate targeted micro-irrigation cycle.',
    });
  };

  const getSeverityBadge = (severity: StatusSeverity) => {
    if (severity === 'critical') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30">
          <AlertCircle className="w-3 h-3" /> Critical
        </span>
      );
    }
    if (severity === 'warning') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <AlertTriangle className="w-3 h-3" /> Warning
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
        <CheckCircle2 className="w-3 h-3" /> Normal Info
      </span>
    );
  };

  return (
    <div className="space-y-6" id="alerts-page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <Bell className="w-3.5 h-3.5" /> Environmental Anomaly Notification Hub
            </span>
            <span className="text-xs text-slate-400 font-mono">{unreadCount} Unacknowledged</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
            Greenhouse Telemetry Alerts & Event Log
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Automated sensor alarms, threshold violations, and actuator status confirmations.
          </p>
        </div>

        {/* Action triggers */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleSimulateNewAlert}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Simulate Anomaly</span>
          </button>

          {alerts.length > 0 && (
            <button
              onClick={clearAlerts}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs Bar */}
      <div className="flex items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 rounded-2xl p-3 shadow-lg">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-400 ml-2" />
          <span className="text-xs font-bold text-slate-300">Severity Filter:</span>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          {[
            { id: 'all', label: `All (${alerts.length})` },
            { id: 'critical', label: `Critical (${alerts.filter(a => a.severity === 'critical').length})` },
            { id: 'warning', label: `Warning (${alerts.filter(a => a.severity === 'warning').length})` },
            { id: 'normal', label: `Normal (${alerts.filter(a => a.severity === 'normal').length})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterSeverity(tab.id as any)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                filterSeverity === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
            <div className="text-sm font-bold text-white">No active alerts in this category</div>
            <p className="text-xs text-slate-400 mt-1">
              All environmental parameters are currently within normal thresholds.
            </p>
          </div>
        ) : (
          filteredAlerts.map(alert => (
            <div
              key={alert.alertId}
              id={`alert-card-${alert.alertId}`}
              className={`p-4 rounded-2xl border transition-all ${
                alert.acknowledged
                  ? 'bg-slate-900/60 border-slate-800/80 opacity-80'
                  : alert.severity === 'critical'
                  ? 'bg-rose-950/20 border-rose-700/60 shadow-lg shadow-rose-950/20'
                  : alert.severity === 'warning'
                  ? 'bg-amber-950/20 border-amber-600/50 shadow-lg shadow-amber-950/20'
                  : 'bg-slate-900/90 border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">{getSeverityBadge(alert.severity)}</div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-xs text-white">{alert.message}</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-slate-950 px-1.5 py-0.2 rounded border border-slate-800">
                        {alert.parameter}
                      </span>
                    </div>

                    {/* Recommendation */}
                    <div className="mt-2 p-2.5 bg-slate-950/80 rounded-xl border border-slate-800/80 text-xs">
                      <span className="text-emerald-400 font-semibold">Recommended Action: </span>
                      <span className="text-slate-300">{alert.recommendation}</span>
                    </div>

                    <div className="flex items-center gap-4 mt-2 text-[11px] text-slate-500 font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-600" /> {alert.timestamp}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-600" /> Zone: {alert.zoneId}
                      </span>
                      <span>ID: {alert.alertId}</span>
                    </div>
                  </div>
                </div>

                {/* Acknowledge Button */}
                <div className="self-end sm:self-center">
                  {alert.acknowledged ? (
                    <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-500" /> Acknowledged
                    </span>
                  ) : (
                    <button
                      onClick={() => acknowledgeAlert(alert.alertId)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Acknowledge</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
