import React from 'react';
import {
  LayoutDashboard,
  Activity,
  MapPin,
  Droplet,
  Fan,
  Sprout,
  BrainCircuit,
  Lightbulb,
  Bell,
  FileSpreadsheet,
  Settings,
  BookOpenCheck,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useGreenhouse } from '../context/GreenhouseContext';
import { PageId } from '../types';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  highlight?: boolean;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { currentPage, setCurrentPage, alerts, setIsSyllabusOpen } = useGreenhouse();

  const unreadAlerts = alerts.filter(a => !a.acknowledged).length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: '1. Dashboard', icon: LayoutDashboard },
    { id: 'monitoring', label: '2. Greenhouse Monitoring', icon: Activity },
    { id: 'map', label: '3. Greenhouse Map / GIS', icon: MapPin },
    { id: 'irrigation', label: '4. Irrigation Control', icon: Droplet },
    { id: 'environment', label: '5. Environment Control', icon: Fan },
    { id: 'crop-growth', label: '6. Crop Growth', icon: Sprout },
    { id: 'yield-prediction', label: '7. AI Yield Prediction', icon: BrainCircuit, highlight: true },
    { id: 'expert-system', label: '8. Expert Recommendations', icon: Lightbulb },
    {
      id: 'alerts',
      label: '9. Alerts',
      icon: Bell,
      badge: unreadAlerts > 0 ? unreadAlerts : undefined
    },
    { id: 'reports', label: '10. Reports & Export', icon: FileSpreadsheet },
    { id: 'settings', label: '11. Settings', icon: Settings },
  ];

  const handleNavClick = (id: PageId) => {
    setCurrentPage(id);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-slate-900 border-r border-emerald-900/30 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-lg shadow-emerald-950/60 font-bold text-lg">
            🌱
          </div>
          <div>
            <div className="font-bold text-slate-100 tracking-tight text-base leading-tight">
              AgriSense
            </div>
            <div className="text-[11px] text-emerald-400 font-medium">
              Precision Tomato Farming
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto py-3 px-2.5 space-y-1 custom-scrollbar">
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            System Modules
          </div>

          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                id={`nav-item-${item.id}`}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge !== undefined && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {item.badge}
                    </span>
                  )}
                  {item.highlight && !isActive && (
                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-semibold bg-emerald-500/20 text-emerald-300">
                      AI
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Academic Project Box at Footer */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/40">
          <button
            onClick={() => { setIsSyllabusOpen(true); onClose(); }}
            className="w-full text-left p-2.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-800/40 transition-colors group"
            id="sidebar-academic-btn"
          >
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold mb-1">
              <BookOpenCheck className="w-4 h-4" />
              <span>Academic Syllabus Link</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              Unit I & II syllabus coverage, objectives & 8-tier architecture
            </p>
          </button>
          <div className="mt-2 text-center text-[10px] text-slate-500 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span>Academic Prototype Demo • Solanum lycopersicum</span>
          </div>
        </div>
      </aside>
    </>
  );
};
