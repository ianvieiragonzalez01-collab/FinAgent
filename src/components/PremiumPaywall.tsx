import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, ArrowRight, ShieldCheck, TrendingUp, Zap } from 'lucide-react';

interface PremiumPaywallProps {
  onUpgrade: () => void;
}

export default function PremiumPaywall({ onUpgrade }: PremiumPaywallProps) {
  const benefits = [
    {
      icon: Sparkles,
      title: "Análise Inteligente (IA)",
      description: "Diagnóstico completo da sua saúde financeira com sugestões personalizadas."
    },
    {
      icon: Zap,
      title: "Relato Rápido",
      description: "Adicione gastos e rendas apenas escrevendo um texto informal."
    },
    {
      icon: TrendingUp,
      title: "Projeções Futuras",
      description: "Saiba onde você estará daqui a 6 meses com base nos seus hábitos atuais."
    },
    {
      icon: ShieldCheck,
      title: "Histórico Ilimitado",
      description: "Acesse todas as suas análises passadas sem restrições de tempo."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-full font-bold text-sm mb-6"
        >
          <Sparkles size={16} />
          PLANO PREMIUM
        </motion.div>
        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
          Desbloqueie o Poder da <span className="text-brand-600">Inteligência Artificial</span>
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Transforme sua relação com o dinheiro. Deixe nossa IA organizar, analisar e otimizar suas finanças por você.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-4">
              <benefit.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{benefit.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{benefit.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-brand-600 rounded-[2.5rem] p-10 text-white text-center relative overflow-hidden shadow-2xl shadow-brand-200"
      >
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-64 h-64 bg-brand-400/20 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <p className="text-brand-100 font-bold mb-2">OFERTA ESPECIAL</p>
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl font-medium opacity-80">R$</span>
            <span className="text-6xl font-black">29,90</span>
            <span className="text-xl opacity-80">/mês</span>
          </div>
          
          <button
            onClick={onUpgrade}
            className="w-full md:w-auto px-12 py-5 bg-white text-brand-700 font-black rounded-2xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 mx-auto"
          >
            ASSINAR AGORA
            <ArrowRight size={20} />
          </button>
          
          <p className="mt-6 text-sm text-brand-100/80 flex items-center justify-center gap-2">
            <CheckCircle2 size={16} />
            Cancele a qualquer momento. Sem fidelidade.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
