/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  Wallet, 
  PieChart as PieChartIcon, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight,
  Sparkles,
  Loader2,
  ArrowRight,
  LogOut,
  User,
  Menu,
  History,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { cn } from './lib/utils';
import { FinancialData, Income, FixedExpense, VariableExpense, Debt, Asset } from './types';
import { generateFinancialAnalysis } from './services/geminiService';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import FinancialForm from './components/FinancialForm';
import PremiumPaywall from './components/PremiumPaywall';

const COLORS = ['#22c55e', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6'];

export default function App() {
  const [user, setUser] = useState<{ email: string; name?: string; isPremium?: boolean } | null>(() => {
    const saved = localStorage.getItem('finagent_current_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [data, setData] = useState<FinancialData>(() => {
    const saved = localStorage.getItem('finagent_data');
    return saved ? JSON.parse(saved) : {
      incomes: [],
      fixedExpenses: [],
      variableExpenses: [],
      debts: [],
      assets: [],
      history: [],
    };
  });

  const [rawText, setRawText] = useState('');
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('finagent_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('finagent_current_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('finagent_data', JSON.stringify(data));
  }, [data]);

  // Totals
  const totalIncome = useMemo(() => data.incomes.reduce((acc, curr) => acc + curr.value, 0), [data.incomes]);
  const totalFixed = useMemo(() => data.fixedExpenses.reduce((acc, curr) => acc + curr.value, 0), [data.fixedExpenses]);
  const totalVariable = useMemo(() => data.variableExpenses.reduce((acc, curr) => acc + curr.value, 0), [data.variableExpenses]);
  const totalDebtInstallments = useMemo(() => data.debts.reduce((acc, curr) => acc + curr.monthlyInstallment, 0), [data.debts]);
  const totalExpenses = totalFixed + totalVariable + totalDebtInstallments;
  const netBalance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (netBalance / totalIncome) * 100 : 0;
  const debtRatio = totalIncome > 0 ? (totalDebtInstallments / totalIncome) * 100 : 0;

  const chartData = [
    { name: 'Fixos', value: totalFixed },
    { name: 'Variáveis', value: totalVariable },
    { name: 'Dívidas', value: totalDebtInstallments },
    { name: 'Sobra', value: Math.max(0, netBalance) },
  ].filter(d => d.value > 0);

  const generateId = () => {
    return Math.random().toString(36).substring(2, 11);
  };

  const handleAddIncome = () => {
    setData(prev => ({
      ...prev,
      incomes: [...prev.incomes, { id: generateId(), description: '', value: 0, type: 'salary' }]
    }));
  };

  const handleAddFixed = () => {
    setData(prev => ({
      ...prev,
      fixedExpenses: [...prev.fixedExpenses, { id: generateId(), description: '', value: 0 }]
    }));
  };

  const handleAddVariable = () => {
    setData(prev => ({
      ...prev,
      variableExpenses: [...prev.variableExpenses, { id: generateId(), description: '', value: 0 }]
    }));
  };

  const handleAddDebt = () => {
    setData(prev => ({
      ...prev,
      debts: [...prev.debts, { id: generateId(), description: '', totalValue: 0, monthlyInstallment: 0, interestRate: 0, remainingInstallments: 0 }]
    }));
  };

  const handleAddAsset = () => {
    setData(prev => ({
      ...prev,
      assets: [...prev.assets, { id: generateId(), description: '', value: 0, type: 'cash' }]
    }));
  };

  const handleRemove = (category: keyof FinancialData, id: string) => {
    setData(prev => ({
      ...prev,
      [category]: (prev[category] as any[]).filter(item => item.id !== id)
    }));
  };

  const handleUpdate = (category: keyof FinancialData, id: string, field: string, value: any) => {
    setData(prev => ({
      ...prev,
      [category]: (prev[category] as any[]).map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const runAnalysis = async () => {
    if (!user?.isPremium) {
      setActiveTab('analysis');
      return;
    }
    setIsAnalyzing(true);
    setAnalysis('');
    let fullAnalysis = '';
    try {
      await generateFinancialAnalysis(data, rawText, (chunk) => {
        fullAnalysis += chunk;
        setAnalysis(prev => prev + chunk);
      });

      const historyItem = {
        id: generateId(),
        date: new Date().toISOString(),
        summary: {
          income: totalIncome,
          expenses: totalExpenses,
          balance: netBalance,
        },
        analysis: fullAnalysis,
      };

      setData(prev => ({
        ...prev,
        history: [historyItem, ...prev.history].slice(0, 10),
      }));
    } catch (error) {
      setAnalysis('Ocorreu um erro ao gerar a análise. Por favor, tente novamente.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleUpgrade = () => {
    setUser(prev => prev ? { ...prev, isPremium: true } : null);
    // Persist immediately
    const currentUser = JSON.parse(localStorage.getItem('finagent_current_user') || '{}');
    localStorage.setItem('finagent_current_user', JSON.stringify({ ...currentUser, isPremium: true }));
    
    // Also update in the users list for login persistence
    const users = JSON.parse(localStorage.getItem('finagent_users') || '[]');
    const updatedUsers = users.map((u: any) => u.email === user?.email ? { ...u, isPremium: true } : u);
    localStorage.setItem('finagent_users', JSON.stringify(updatedUsers));
  };

  if (!user) {
    return <Login onLogin={(email, name) => setUser({ email, name })} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
      case 'summary':
      case 'distribution':
        return (
          <Dashboard 
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
            netBalance={netBalance}
            savingsRate={savingsRate}
            debtRatio={debtRatio}
            totalFixed={totalFixed}
            totalVariable={totalVariable}
            totalDebtInstallments={totalDebtInstallments}
            chartData={chartData}
            COLORS={COLORS}
          />
        );
      case 'income':
      case 'fixed':
      case 'variable':
      case 'debts':
      case 'assets':
        return (
          <div className="space-y-8">
            <FinancialForm 
              data={data}
              rawText={rawText}
              setRawText={setRawText}
              handleUpdate={handleUpdate}
              handleRemove={handleRemove}
              handleAddIncome={handleAddIncome}
              handleAddFixed={handleAddFixed}
              handleAddVariable={handleAddVariable}
              handleAddDebt={handleAddDebt}
              handleAddAsset={handleAddAsset}
              activeSection={activeTab}
            />
            <div className="flex justify-center">
              <button 
                onClick={runAnalysis}
                className="group relative px-8 py-4 bg-brand-600 text-white font-bold rounded-2xl shadow-xl hover:bg-brand-700 transition-all flex items-center gap-3 overflow-hidden"
              >
                <Sparkles size={20} />
                Analisar Meus Gastos
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        );
      case 'analysis':
        if (!user.isPremium) {
          return <PremiumPaywall onUpgrade={handleUpgrade} />;
        }
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[600px] flex flex-col"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-brand-50/30">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-100 text-brand-700 rounded-lg">
                  <Sparkles size={20} />
                </div>
                <h3 className="font-bold text-slate-900">Análise do Agente Inteligente</h3>
              </div>
              {isAnalyzing && <Loader2 className="animate-spin text-brand-600" />}
            </div>
            <div className="p-8 flex-1">
              {!analysis && !isAnalyzing ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                  <PieChartIcon size={48} className="text-slate-300" />
                  <p className="text-slate-900 font-bold">Nenhuma análise gerada</p>
                  <button onClick={() => setActiveTab('variable')} className="text-brand-600 font-semibold hover:underline">
                    Ir para entrada de dados
                  </button>
                </div>
              ) : (
                <div className="markdown-body prose prose-slate max-w-none">
                  <ReactMarkdown>{analysis}</ReactMarkdown>
                </div>
              )}
            </div>
          </motion.div>
        );
      case 'history':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-4">Histórico de Análises</h3>
              {data.history.length === 0 ? (
                <p className="text-slate-500 text-center py-10 italic">Nenhuma análise salva ainda.</p>
              ) : (
                <div className="space-y-4">
                  {data.history.map((item) => (
                    <div key={item.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-brand-200 transition-all">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-sm font-bold text-slate-900">{new Date(item.date).toLocaleDateString('pt-BR')}</p>
                          <p className="text-xs text-slate-500">{new Date(item.date).toLocaleTimeString('pt-BR')}</p>
                        </div>
                        <p className="text-xs font-semibold text-brand-600">Sobra: R$ {item.summary.balance.toLocaleString('pt-BR')}</p>
                      </div>
                      <button 
                        onClick={() => {
                          if (!user.isPremium) {
                            setActiveTab('analysis');
                          } else {
                            setAnalysis(item.analysis);
                            setActiveTab('analysis');
                          }
                        }}
                        className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
                      >
                        Ver Análise Completa <ChevronRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Configurações da Conta</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                <div className="w-12 h-12 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center font-bold text-lg">
                  {user.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{user.name || 'Usuário'}</p>
                  <p className="text-sm text-slate-500">{user.email}</p>
                </div>
                <div className="ml-auto">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold",
                    user.isPremium ? "bg-amber-100 text-amber-700" : "bg-slate-200 text-slate-600"
                  )}>
                    {user.isPremium ? 'PREMIUM' : 'GRATUITO'}
                  </span>
                </div>
              </div>
              
              <div className="pt-4 space-y-3">
                <button 
                  onClick={() => setUser(null)}
                  className="w-full flex items-center justify-center gap-2 p-4 text-red-600 font-bold bg-red-50 rounded-2xl hover:bg-red-100 transition-colors"
                >
                  <LogOut size={20} />
                  Sair da Conta
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userName={user.name}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 h-16 flex items-center px-4 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-slate-100 rounded-lg lg:hidden mr-2"
          >
            <Menu size={24} className="text-slate-600" />
          </button>
          <h2 className="text-lg font-bold text-slate-900 capitalize">
            {activeTab.replace(/([A-Z])/g, ' $1').trim()}
          </h2>
          
          <div className="ml-auto flex items-center gap-3">
            {!user.isPremium && (
              <button 
                onClick={() => setActiveTab('analysis')}
                className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-xs font-bold hover:bg-amber-200 transition-colors"
              >
                <Sparkles size={14} />
                UPGRADE PRO
              </button>
            )}
            <div className="w-8 h-8 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center font-bold text-xs">
              {user.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
