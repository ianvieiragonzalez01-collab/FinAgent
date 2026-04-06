import React from 'react';
import { Plus, Trash2, Wallet, CreditCard, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { FinancialData } from '../types';

interface FinancialFormProps {
  data: FinancialData;
  rawText: string;
  setRawText: (text: string) => void;
  handleUpdate: (category: keyof FinancialData, id: string, field: string, value: any) => void;
  handleRemove: (category: keyof FinancialData, id: string) => void;
  handleAddIncome: () => void;
  handleAddFixed: () => void;
  handleAddVariable: () => void;
  handleAddDebt: () => void;
  handleAddAsset: () => void;
  activeSection: string;
}

export default function FinancialForm({
  data,
  rawText,
  setRawText,
  handleUpdate,
  handleRemove,
  handleAddIncome,
  handleAddFixed,
  handleAddVariable,
  handleAddDebt,
  handleAddAsset,
  activeSection
}: FinancialFormProps) {
  
  if (activeSection === 'income') {
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-100 text-brand-700 rounded-lg">
              <Wallet size={20} />
            </div>
            <h3 className="font-bold text-slate-900">Renda Mensal</h3>
          </div>
          <button onClick={handleAddIncome} className="p-2 hover:bg-brand-100 text-brand-600 rounded-lg transition-colors">
            <Plus size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {data.incomes.map((income) => (
            <div key={income.id} className="flex flex-wrap md:flex-nowrap gap-4 items-end">
              <div className="flex-1 min-w-[200px]">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Descrição</label>
                <input 
                  type="text" 
                  value={income.description}
                  onChange={(e) => handleUpdate('incomes', income.id, 'description', e.target.value)}
                  placeholder="Ex: Salário, Freelance..."
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <div className="w-full md:w-40">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Tipo</label>
                <select 
                  value={income.type}
                  onChange={(e) => handleUpdate('incomes', income.id, 'type', e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  <option value="salary">Salário</option>
                  <option value="freelance">Freelance</option>
                  <option value="dividends">Dividendos</option>
                  <option value="other">Outros</option>
                </select>
              </div>
              <div className="w-full md:w-40">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Valor (R$)</label>
                <input 
                  type="number" 
                  value={income.value}
                  onChange={(e) => handleUpdate('incomes', income.id, 'value', parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <button onClick={() => handleRemove('incomes', income.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors mb-0.5">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (activeSection === 'fixed') {
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
              <CreditCard size={20} />
            </div>
            <h3 className="font-bold text-slate-900">Gastos Fixos</h3>
          </div>
          <button onClick={handleAddFixed} className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors">
            <Plus size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {data.fixedExpenses.map((expense) => (
            <div key={expense.id} className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Descrição</label>
                <input 
                  type="text" 
                  value={expense.description}
                  onChange={(e) => handleUpdate('fixedExpenses', expense.id, 'description', e.target.value)}
                  placeholder="Ex: Aluguel, Internet..."
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="w-40">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Valor (R$)</label>
                <input 
                  type="number" 
                  value={expense.value}
                  onChange={(e) => handleUpdate('fixedExpenses', expense.id, 'value', parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <button onClick={() => handleRemove('fixedExpenses', expense.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors mb-0.5">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (activeSection === 'variable') {
    return (
      <div className="space-y-6">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3 bg-brand-50/30">
            <div className="p-2 bg-brand-100 text-brand-700 rounded-lg">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Relato Rápido</h3>
              <p className="text-xs text-slate-500">Escreva livremente sobre seus ganhos e gastos do mês</p>
            </div>
          </div>
          <div className="p-6">
            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Ex: Recebi 3000 de salário. Gastei 800 de aluguel, 500 no mercado e 100 de luz..."
              className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all resize-none text-slate-700"
            />
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 text-purple-700 rounded-lg">
                <Sparkles size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Gastos Variáveis</h3>
            </div>
            <button onClick={handleAddVariable} className="p-2 hover:bg-purple-100 text-purple-600 rounded-lg transition-colors">
              <Plus size={20} />
            </button>
          </div>
          <div className="p-6 space-y-4">
            {data.variableExpenses.map((expense) => (
              <div key={expense.id} className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">Descrição</label>
                  <input 
                    type="text" 
                    value={expense.description}
                    onChange={(e) => handleUpdate('variableExpenses', expense.id, 'description', e.target.value)}
                    placeholder="Ex: Lazer, Compras..."
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>
                <div className="w-40">
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">Valor (R$)</label>
                  <input 
                    type="number" 
                    value={expense.value}
                    onChange={(e) => handleUpdate('variableExpenses', expense.id, 'value', parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>
                <button onClick={() => handleRemove('variableExpenses', expense.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors mb-0.5">
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (activeSection === 'debts') {
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 text-red-700 rounded-lg">
              <AlertTriangle size={20} />
            </div>
            <h3 className="font-bold text-slate-900">Dívidas</h3>
          </div>
          <button onClick={handleAddDebt} className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
            <Plus size={20} />
          </button>
        </div>
        <div className="p-6 space-y-6">
          {data.debts.map((debt) => (
            <div key={debt.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex-1 mr-4">
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">Descrição</label>
                  <input 
                    type="text" 
                    value={debt.description}
                    onChange={(e) => handleUpdate('debts', debt.id, 'description', e.target.value)}
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>
                <button onClick={() => handleRemove('debts', debt.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <Trash2 size={20} />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">Valor Total</label>
                  <input type="number" value={debt.totalValue} onChange={(e) => handleUpdate('debts', debt.id, 'totalValue', parseFloat(e.target.value) || 0)} className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl outline-none" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">Parcela</label>
                  <input type="number" value={debt.monthlyInstallment} onChange={(e) => handleUpdate('debts', debt.id, 'monthlyInstallment', parseFloat(e.target.value) || 0)} className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl outline-none" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">Juros (%)</label>
                  <input type="number" value={debt.interestRate} onChange={(e) => handleUpdate('debts', debt.id, 'interestRate', parseFloat(e.target.value) || 0)} className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl outline-none" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">Restantes</label>
                  <input type="number" value={debt.remainingInstallments} onChange={(e) => handleUpdate('debts', debt.id, 'remainingInstallments', parseInt(e.target.value) || 0)} className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl outline-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (activeSection === 'assets') {
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
              <CheckCircle2 size={20} />
            </div>
            <h3 className="font-bold text-slate-900">Ativos e Patrimônio</h3>
          </div>
          <button onClick={handleAddAsset} className="p-2 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors">
            <Plus size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {data.assets.map((asset) => (
            <div key={asset.id} className="flex flex-wrap md:flex-nowrap gap-4 items-end">
              <div className="flex-1 min-w-[200px]">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Descrição</label>
                <input type="text" value={asset.description} onChange={(e) => handleUpdate('assets', asset.id, 'description', e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
              </div>
              <div className="w-full md:w-40">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Tipo</label>
                <select value={asset.type} onChange={(e) => handleUpdate('assets', asset.id, 'type', e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                  <option value="cash">Saldo</option>
                  <option value="investment">Investimento</option>
                  <option value="emergency">Reserva</option>
                  <option value="good">Bem</option>
                </select>
              </div>
              <div className="w-full md:w-40">
                <label className="text-xs font-semibold text-slate-400 mb-1 block">Valor (R$)</label>
                <input type="number" value={asset.value} onChange={(e) => handleUpdate('assets', asset.id, 'value', parseFloat(e.target.value) || 0)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
              </div>
              <button onClick={() => handleRemove('assets', asset.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors mb-0.5">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return null;
}
