import React, { useState } from 'react';
import {
  Sparkles,
  RefreshCw,
  Clock,
  BookOpen,
  SlidersHorizontal,
  Flame,
  CloudRain,
  CloudSun,
  RotateCcw,
  Menu,
  X,
  Radio,
  Share2,
  Check,
  ExternalLink,
  Copy
} from 'lucide-react';
import { useGreenhouse } from '../context/GreenhouseContext';

interface HeaderProps {
  onMobileMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuToggle, isMobileMenuOpen }) => {
  const {
    refreshSensorData,
    applySimulationScenario,
    settings,
    setIsSyllabusOpen,
    alerts
  } = useGreenhouse();

  const [scenarioOpen, setScenarioOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const liveUrl = 'https://ais-pre-p6eecozn6gi47qevamzgjs-71712320395.asia-southeast1.run.app';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(liveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    refreshSensorData();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const unreadAlertsCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-emerald-900/30 sticky top-0 z-30 px-4 lg:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Branding & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
            id="mobile-nav-toggle"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  AgriSense
                </span>
                <span className="text-slate-300 font-medium text-sm md:text-base">
                  – Smart Tomato Greenhouse
                </span>
              </h1>

              {/* Mandatory DEMO DATA Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-sm animate-pulse">
                <Radio className="w-3 h-3 text-amber-400" />
                <span>DEMO / SIMULATED DATA</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Precision Farming & Environmental Decision Support System • {settings.farmName} (1,000 m²)
            </p>
          </div>
        </div>

        {/* Right: Quick Tools, Scenarios & Academic Modal Trigger */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Share / Live App Link Modal Trigger */}
          <div className="relative">
            <button
              onClick={() => setShareOpen(!shareOpen)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 transition-colors shadow-sm cursor-pointer"
              title="Get Live App Link for GitHub & Sharing"
              id="get-live-link-btn"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Live Link</span>
            </button>

            {shareOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white">Live Application Link</span>
                  </div>
                  <button
                    onClick={() => setShareOpen(false)}
                    className="p-1 text-slate-400 hover:text-white rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                  Use this link to access the deployed web app or add it to your <strong>GitHub Repository Website</strong> URL.
                </p>

                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-emerald-300 truncate select-all">
                    {liveUrl}
                  </span>
                  <button
                    onClick={handleCopyLink}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 flex-shrink-0 transition-all cursor-pointer shadow"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 leading-relaxed">
                  <strong>💡 How to add to GitHub:</strong> Go to your GitHub repository homepage ➔ Click the ⚙️ gear icon beside <strong>"About"</strong> on the right sidebar ➔ Paste the link into the <strong>Website</strong> field and save!
                </div>
              </div>
            )}
          </div>

          {/* Faculty Demo Scenarios Menu */}
          <div className="relative">
            <button
              onClick={() => setScenarioOpen(!scenarioOpen)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-800/40 transition-colors shadow-sm"
              title="Simulate special conditions for faculty demonstration"
              id="faculty-scenarios-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden md:inline">Demo Scenarios</span>
              <span className="md:hidden">Demo</span>
            </button>

            {scenarioOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800 mb-1">
                  Faculty Demonstration Presets
                </div>
                <button
                  onClick={() => { applySimulationScenario('baseline'); setScenarioOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
                  <div>
                    <div className="font-medium text-emerald-300">Baseline Optimal</div>
                    <div className="text-[10px] text-slate-400">Normal 27°C, optimal light & moisture</div>
                  </div>
                </button>
                <button
                  onClick={() => { applySimulationScenario('drought_zone_d'); setScenarioOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <CloudRain className="w-3.5 h-3.5 text-amber-400" />
                  <div>
                    <div className="font-medium text-amber-300">Zone D Water Stress</div>
                    <div className="text-[10px] text-slate-400">Moisture drops to 36% (triggers rule 1)</div>
                  </div>
                </button>
                <button
                  onClick={() => { applySimulationScenario('heatwave'); setScenarioOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  <div>
                    <div className="font-medium text-rose-300">Thermal Heatwave (33.4°C)</div>
                    <div className="text-[10px] text-slate-400">Triggers fan & cooling pad alert</div>
                  </div>
                </button>
                <button
                  onClick={() => { applySimulationScenario('low_light'); setScenarioOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <CloudSun className="w-3.5 h-3.5 text-sky-400" />
                  <div>
                    <div className="font-medium text-sky-300">Overcast / Low Sunlight</div>
                    <div className="text-[10px] text-slate-400">Light drops below 15k lux (LED light trigger)</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Refresh Data Button */}
          <button
            onClick={handleRefresh}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 transition-all ${
              isRefreshing ? 'opacity-75' : ''
            }`}
            title="Update simulated sensor readings"
            id="refresh-sensors-btn"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>

          {/* Academic & Syllabus Mapping Trigger */}
          <button
            onClick={() => setIsSyllabusOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white shadow-md shadow-emerald-950/50 transition-all"
            title="View Academic Syllabus Mapping, Architecture & Objectives"
            id="open-syllabus-modal-btn"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Unit I & II Syllabus & Architecture</span>
            <span className="lg:hidden">Syllabus</span>
          </button>
        </div>
      </div>
    </header>
  );
};
