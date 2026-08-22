import React, { useState } from 'react';
import { GreenhouseProvider, useGreenhouse } from './context/GreenhouseContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SyllabusModal } from './components/SyllabusModal';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { GreenhouseMonitoringPage } from './pages/GreenhouseMonitoringPage';
import { GreenhouseMapPage } from './pages/GreenhouseMapPage';
import { IrrigationControlPage } from './pages/IrrigationControlPage';
import { EnvironmentControlPage } from './pages/EnvironmentControlPage';
import { CropGrowthPage } from './pages/CropGrowthPage';
import { AiYieldPredictionPage } from './pages/AiYieldPredictionPage';
import { ExpertSystemPage } from './pages/ExpertSystemPage';
import { AlertsPage } from './pages/AlertsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

import {
  BookOpen,
  Info,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

const MainLayout: React.FC = () => {
  const { currentPage, setIsSyllabusOpen } = useGreenhouse();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  const renderActivePage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'monitoring':
        return <GreenhouseMonitoringPage />;
      case 'map':
        return <GreenhouseMapPage />;
      case 'irrigation':
        return <IrrigationControlPage />;
      case 'environment':
        return <EnvironmentControlPage />;
      case 'crop-growth':
        return <CropGrowthPage />;
      case 'yield-prediction':
        return <AiYieldPredictionPage />;
      case 'expert-system':
        return <ExpertSystemPage />;
      case 'alerts':
        return <AlertsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 custom-scrollbar">
          {renderActivePage()}

          {/* Academic "About the Project" Collapsible Section */}
          <div className="pt-6 border-t border-slate-800/80">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsAboutExpanded(!isAboutExpanded)}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      About the System: IoT-Based Smart Greenhouse for Precision Tomato Farming
                    </h4>
                    <p className="text-xs text-slate-400">
                      Academic Capstone Software Prototype • Environmental Decision Support System
                    </p>
                  </div>
                </div>

                <button
                  className="p-1 text-slate-400 hover:text-white"
                  aria-label="Toggle Project Details"
                >
                  {isAboutExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {isAboutExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-800 space-y-4 text-xs text-slate-300 leading-relaxed animate-in fade-in">
                  <p>
                    <strong>Project Overview:</strong> AgriSense is an integrated precision agriculture software prototype designed to demonstrate modern IoT sensor telemetry, GIS spatial grid mapping, automated closed-loop environmental controls, remote sensing crop biometrics, and AI-powered yield prediction for high-value tomato greenhouse production.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                      <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                        <Layers className="w-4 h-4" /> Unit I – Precision Farming Integration
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
                        <li>Ground-based IoT sensor matrix (Soil moisture, pH, temp, humidity, light, CO₂)</li>
                        <li>Remote sensing camera simulation with NDVI vegetation indices</li>
                        <li>Conceptual GIS & GPS 6-zone spatial greenhouse layout</li>
                        <li>Zone-by-zone yield mapping and historical variance analysis</li>
                      </ul>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                      <div className="font-bold text-teal-400 mb-1 flex items-center gap-1.5">
                        <Cpu className="w-4 h-4" /> Unit II – Environment Control Systems
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
                        <li>Artificial LED supplemental lighting with DLI photoperiod control</li>
                        <li>Closed-loop evaporative cooling and roof ventilation exhaust triggers</li>
                        <li>Photosynthetic daylight CO₂ monitoring & scheduled gas enrichment</li>
                        <li>Rule-based expert system inference engine for agronomic decision support</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Prototype Version 2.5 • Developed for College Academic Demonstration</span>
                    </div>

                    <button
                      onClick={() => setIsSyllabusOpen(true)}
                      className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 underline underline-offset-2"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View Complete Curriculum & Architecture Mapping</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Global Academic Syllabus & Architecture Modal */}
      <SyllabusModal />
    </div>
  );
};

export default function App() {
  return (
    <GreenhouseProvider>
      <MainLayout />
    </GreenhouseProvider>
  );
}
