import React from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  CreditCard, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  PieChart as PieChartIcon, 
  Settings, 
  X,
  History,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userName?: string;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'income', label: 'Renda Mensal', icon: Wallet },
  { id: 'fixed', label: 'Gastos Fixos', icon: CreditCard },
  { id: 'variable', label: 'Gastos Variáveis', icon: Sparkles },
  { id: 'debts', label: 'Dívidas', icon: AlertTriangle },
  { id: 'assets', label: 'Ativos e Patrimônio', icon: CheckCircle2 },
  { id: 'summary', label: 'Resumo Mensal', icon: TrendingUp },
  { id: 'distribution', label: 'Distribuição de Gastos', icon: PieChartIcon },
  { id: 'analysis', label: 'Análise IA (Premium)', icon: Sparkles, premium: true },
  { id: 'history', label: 'Histórico', icon: History },
  { id: 'settings', label: 'Configurações', icon: Settings },
];

export default function Sidebar({ isOpen, onClose, activeTab, setActiveTab, userName }: SidebarProps) {
  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          x: isOpen ? 0 : '-100%',
          transition: { type: 'spring', damping: 25, stiffness: 200 }
        }}
        className={cn(
          "fixed top-0 left-0 bottom-0 w-[280px] bg-white border-r border-slate-200 z-50 lg:translate-x-0 lg:static lg:block",
          !isOpen && "hidden lg:block"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-brand-600">FinAssist</h1>
              <p className="text-xs text-slate-500">Gestão Inteligente</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg lg:hidden">
              <X size={20} className="text-slate-500" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (window.innerWidth < 1024) onClose();
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                    isActive 
                      ? "bg-brand-50 text-brand-700" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <Icon size={20} className={cn(
                    isActive ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600",
                    item.premium && !isActive && "text-amber-500"
                  )} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.premium && (
                    <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-bold">
                      PRO
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl">
              <div className="w-10 h-10 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center font-bold">
                {userName?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{userName || 'Usuário'}</p>
                <p className="text-xs text-slate-500 truncate">Plano Gratuito</p>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
