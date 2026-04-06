export interface Income {
  id: string;
  description: string;
  value: number;
  type: 'salary' | 'freelance' | 'dividends' | 'other';
}

export interface FixedExpense {
  id: string;
  description: string;
  value: number;
}

export interface VariableExpense {
  id: string;
  description: string;
  value: number;
}

export interface Debt {
  id: string;
  description: string;
  totalValue: number;
  monthlyInstallment: number;
  interestRate: number;
  remainingInstallments: number;
}

export interface Asset {
  id: string;
  description: string;
  value: number;
  type: 'cash' | 'investment' | 'emergency' | 'good';
}

export interface HistoryItem {
  id: string;
  date: string;
  summary: {
    income: number;
    expenses: number;
    balance: number;
  };
  analysis: string;
}

export interface FinancialData {
  incomes: Income[];
  fixedExpenses: FixedExpense[];
  variableExpenses: VariableExpense[];
  debts: Debt[];
  assets: Asset[];
  history: HistoryItem[];
}
