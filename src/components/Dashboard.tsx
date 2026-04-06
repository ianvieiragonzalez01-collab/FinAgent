import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip 
} from 'recharts';
import { cn } from '../lib/utils';

interface DashboardProps {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  savingsRate: number;
  debtRatio: number;
  totalFixed: number;
  totalVariable: number;
  totalDebtInstallments: number;
  chartData: any[];
  COLORS: string[];
}

export default function Dashboard({ 
  totalIncome, 
  totalExpenses, 
  netBalance, 
  savingsRate, 
  debtRatio,
  totalFixed,
  totalVariable,
  totalDebtInstallments,
  chartData,
  COLORS
}: DashboardProps) {
  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200"
      >
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Resumo Mensal</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-sm text-slate-500">Renda Total</p>
              <p className="text-2xl font-bold text-slate-900">R$ {totalIncome.toLocaleString('pt-BR')}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Sobra</p>
              <p className={cn("text-lg font-bold", netBalance >= 0 ? "text-brand-600" : "text-red-600")}>
                R$ {netBalance.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>

          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div className="h-full bg-brand-500" style={{ width: `${Math.min(100, (totalFixed / (totalIncome || 1)) * 100)}%` }} />
            <div className="h-full bg-blue-500" style={{ width: `${Math.min(100, (totalVariable / (totalIncome || 1)) * 100)}%` }} />
            <div className="h-full bg-amber-500" style={{ width: `${Math.min(100, (totalDebtInstallments / (totalIncome || 1)) * 100)}%` }} />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-500 mb-1">Taxa de Poupança</p>
              <p className={cn("text-lg font-bold", savingsRate > 20 ? "text-brand-600" : savingsRate > 0 ? "text-amber-600" : "text-red-600")}>
                {savingsRate.toFixed(1)}%
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-500 mb-1">Endividamento</p>
              <p className={cn("text-lg font-bold", debtRatio < 20 ? "text-brand-600" : debtRatio < 40 ? "text-amber-600" : "text-red-600")}>
                {debtRatio.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200"
      >
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Distribuição de Gastos</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip 
                formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          {chartData.map((entry, index) => (
            <div key={entry.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
              <span className="text-xs text-slate-600 font-medium">{entry.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
