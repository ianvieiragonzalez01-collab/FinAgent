import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Mail, Lock, ArrowRight, Loader2, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface LoginProps {
  onLogin: (email: string, name?: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulação de login/cadastro com persistência local
    setTimeout(() => {
      const storedUsers = JSON.parse(localStorage.getItem('finagent_users') || '[]');

      if (mode === 'signup') {
        if (!name) {
          setError('Por favor, preencha seu nome.');
          setIsLoading(false);
          return;
        }
        
        const userExists = storedUsers.find((u: any) => u.email === email);
        if (userExists) {
          setError('Este e-mail já está cadastrado.');
          setIsLoading(false);
          return;
        }

        const newUser = { name, email, password };
        localStorage.setItem('finagent_users', JSON.stringify([...storedUsers, newUser]));
        onLogin(email, name);
      } else {
        const user = storedUsers.find((u: any) => u.email === email && u.password === password);
        if (user) {
          onLogin(email, user.name);
        } else {
          setError('E-mail ou senha incorretos. Você já criou uma conta?');
          setIsLoading(false);
        }
      }
    }, 1500);
  };

  const toggleMode = () => {
    setMode(prev => prev === 'login' ? 'signup' : 'login');
    setError('');
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 pb-0 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-600 rounded-2xl text-white shadow-lg shadow-brand-200 mb-6">
              <TrendingUp size={32} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              {mode === 'login' ? 'Bem-vindo ao FinAgent' : 'Crie sua conta'}
            </h1>
            <p className="text-slate-500 mt-2">
              {mode === 'login' ? 'Sua inteligência patrimonial estratégica' : 'Comece sua jornada financeira hoje'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block ml-1">Nome Completo</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors">
                      <User size={18} />
                    </div>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                      required={mode === 'signup'}
                    />
                  </div>
                </motion.div>
              )}

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block ml-1">E-mail</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block ml-1">Senha</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                Lembrar de mim
              </label>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-4 bg-brand-600 text-white font-bold rounded-2xl shadow-lg shadow-brand-200 hover:bg-brand-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  {mode === 'login' ? 'Entrar na Plataforma' : 'Criar minha Conta'}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500">
              {mode === 'login' ? 'Não tem uma conta?' : 'Já tem uma conta?'} 
              <button 
                onClick={toggleMode}
                className="text-brand-600 font-bold hover:underline ml-1"
              >
                {mode === 'login' ? 'Criar agora' : 'Fazer login'}
              </button>
            </p>
          </div>
        </div>

        <p className="text-center text-slate-400 text-xs mt-8">
          © 2026 FinAgent Intelligence. Todos os direitos reservados.
        </p>
      </motion.div>
    </div>
  );
}
