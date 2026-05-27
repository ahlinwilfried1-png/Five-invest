/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Sparkles, 
  Award, 
  Clock, 
  Zap, 
  RefreshCw,
  Wallet,
  Play
} from 'lucide-react';
import { User, Activity, Investment } from '../types';
import { motion } from 'motion/react';

interface DashboardProps {
  currentUser: User;
  activities: Activity[];
  investments: Investment[];
  theme: 'dark' | 'light';
  onSimulateDay: () => void;
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({
  currentUser,
  activities,
  investments,
  theme,
  onSimulateDay,
  setActiveTab
}: DashboardProps) {
  const activeInvestmentsCount = investments.filter(i => i.status === 'active').length;
  
  // Custom interactive mini simulation triggers for testing
  const handleSimulationClick = () => {
    onSimulateDay();
  };

  // Helper lists
  const lastActivities = activities.slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Greetings Block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Ravi de vous retenir, <span className="text-emerald-400">{currentUser.name}</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Portefeuille principal lié au : {currentUser.phone} ({currentUser.mobileMoneyProvider || 'MTN'} Mobile Money)
          </p>
        </div>
        
        {/* Simulation Sandbox Button */}
        <button
          onClick={handleSimulationClick}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/10 cursor-pointer hover:scale-105 active:scale-95 transition-all"
        >
          <Play className="h-4 w-4 fill-white" />
          <span>Simuler un Jour (+ Intérêts)</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Solde Disponible */}
        <motion.div 
          whileHover={{ y: -4 }}
          className={`p-6 rounded-2xl border relative overflow-hidden transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-[#1e293b]/50 border-slate-800 text-white' 
              : 'bg-white border-slate-200 text-slate-800 shadow-sm shadow-slate-100'
          }`}
        >
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none">
            <Wallet className="h-44 w-44" />
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Solde Disponible
            </span>
            <span className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400">
              <Wallet className="h-5 w-5" />
            </span>
          </div>
          <div className="space-y-1">
            <h2 className="text-3xl font-black tracking-tight text-white drop-shadow-sm">
              {(currentUser.balance).toLocaleString()} <span className="text-emerald-400 text-lg">FCFA</span>
            </h2>
            <p className="text-[11px] font-bold text-slate-500">Prêt pour achat d'investissements ou retraits</p>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-bold gap-3">
            <button 
              onClick={() => setActiveTab('deposit')}
              className="flex-1 text-center py-2 bg-emerald-500 text-white hover:bg-emerald-600 rounded-xl cursor-pointer shadow-sm transition-colors"
            >
              Faire un dépôt
            </button>
            <button 
              onClick={() => setActiveTab('withdraw')}
              className="flex-1 text-center py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/50 rounded-xl cursor-pointer transition-colors"
            >
              Faire un retrait
            </button>
          </div>
        </motion.div>

        {/* Revenus Quotidiens */}
        <motion.div 
          whileHover={{ y: -4 }}
          className={`p-6 rounded-2xl border relative overflow-hidden transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-[#1e293b]/50 border-slate-800 text-white' 
              : 'bg-white border-slate-200 text-slate-800 shadow-sm shadow-slate-100'
          }`}
        >
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none">
            <TrendingUp className="h-44 w-44 text-emerald-400" />
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Moyenne Quotidenne
            </span>
            <span className="p-2 rounded-xl bg-cyan-400/15 text-cyan-400">
              <TrendingUp className="h-5 w-5" />
            </span>
          </div>
          <div className="space-y-1">
            <h2 className="text-3xl font-black tracking-tight text-white drop-shadow-sm">
              {(currentUser.dailyEarnings).toLocaleString()} <span className="text-cyan-400 text-lg">FCFA / jour</span>
            </h2>
            <p className="text-[11px] font-bold text-slate-400">
              Générés par <span className="text-emerald-400 font-extrabold">{activeInvestmentsCount} produits actifs</span>
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800/60 leading-none">
            <p className="text-[10px] uppercase font-bold text-slate-550 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-400 inline" />
              Achetez plus d'équipements pour propulser ce chiffre.
            </p>
          </div>
        </motion.div>

        {/* Revenus Totaux */}
        <motion.div 
          whileHover={{ y: -4 }}
          className={`p-6 rounded-2xl border relative overflow-hidden transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-[#1e293b]/50 border-slate-800 text-white' 
              : 'bg-white border-slate-200 text-slate-800 shadow-sm shadow-slate-100'
          }`}
        >
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none">
            <Award className="h-44 w-44 text-amber-400" />
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Bénéfices Accumulés
            </span>
            <span className="p-2 rounded-xl bg-amber-400/15 text-amber-400">
              <Award className="h-5 w-5" />
            </span>
          </div>
          <div className="space-y-1">
            <h2 className="text-3xl font-black tracking-tight text-white drop-shadow-sm">
              {(currentUser.totalEarnings).toLocaleString()} <span className="text-amber-400 text-lg">FCFA</span>
            </h2>
            <p className="text-[11px] font-bold text-slate-500">Revenus de parrainage + profits cumulés encaissés</p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800/60 flex justify-between items-center text-[10px] font-bold text-slate-400">
            <span>Inscrit le : {new Date(currentUser.createdAt).toLocaleDateString()}</span>
            <span className="text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full uppercase tracking-widest font-black text-[9px]">OTP Vérifié</span>
          </div>
        </motion.div>

      </div>

      {/* Grid of Chart + Recent Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Dynamic Vector/SVG Chart of Simulated Performance (2/3 Grid row) */}
        <div className={`col-span-1 lg:col-span-2 p-6 rounded-2xl border ${
          theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
        }`}>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400">Performance Historique Estimée</h3>
              <p className="text-xs text-slate-500">Trajectoire de croissance simulée de vos revenus passifs</p>
            </div>
            <span className="text-xs font-bold bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-xl">
              100% de rendement visé
            </span>
          </div>

          {/* Fully custom stylish CSS SVG line charts represents high fintech metrics */}
          <div className="relative h-48 w-full mt-2">
            <svg viewBox="0 0 100 40" className="w-full h-full text-emerald-500 overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart_grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Backgrid lines */}
              <line x1="0" y1="10" x2="100" y2="10" stroke="#334155" strokeWidth="0.1" strokeDasharray="1,1" />
              <line x1="0" y1="20" x2="100" y2="20" stroke="#334155" strokeWidth="0.1" strokeDasharray="1,1" />
              <line x1="0" y1="30" x2="100" y2="30" stroke="#334155" strokeWidth="0.1" strokeDasharray="1,1" />
              
              {/* Line path represent cumulative earnings */}
              <path 
                d="M 0 38 Q 20 34 35 25 T 65 14 T 100 5 L 100 40 Z" 
                fill="url(#chart_grad)" 
              />
              <path 
                d="M 0 38 Q 20 34 35 25 T 65 14 T 100 5" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.2" 
                strokeLinecap="round"
              />
              
              {/* Pulsing indicator circle at the end */}
              <circle cx="100" cy="5" r="1.5" fill="#34d399" className="animate-pulse" />
            </svg>
            <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-500">Revenus accumulés</div>
            <div className="absolute bottom-1 right-2 text-[10px] font-mono text-slate-500">Temps simulation</div>
          </div>
          
          <div className="flex justify-between items-center mt-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
            <span>Jour -15</span>
            <span>Jour -10</span>
            <span>Jour -5</span>
            <span className="text-emerald-400">Aujourd'hui</span>
          </div>
        </div>

        {/* Recent Activities Timeline (1/3 Grid row) */}
        <div className={`p-6 rounded-2xl border ${
          theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-850'
        }`}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400">Activités Récentes</h3>
            <span className="p-1 px-2 rounded-lg bg-slate-800 text-[10px] font-mono text-slate-400">
              Historique
            </span>
          </div>

          <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
            {lastActivities.length === 0 ? (
              <div className="text-center py-10">
                <Clock className="mx-auto h-6 w-6 text-slate-500 mb-1.5" />
                <p className="text-xs text-slate-400 font-semibold">Aucune activité.</p>
              </div>
            ) : (
              lastActivities.map((act) => (
                <div key={act.id} className="flex justify-between items-start text-xs border-b border-slate-800/20 pb-3 last:border-0 last:pb-0">
                  <div className="flex gap-2">
                    <span className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                      act.type === 'deposit' 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : act.type === 'withdrawal' 
                          ? 'bg-rose-500/10 text-rose-400' 
                          : act.type === 'investment'
                            ? 'bg-indigo-500/10 text-indigo-400'
                            : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {act.type === 'deposit' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-200 leading-tight">{act.description}</h4>
                      <span className="text-[10px] text-slate-500">
                        {new Date(act.createdAt).toLocaleDateString()} - {new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                  <span className={`font-mono font-bold whitespace-nowrap ${
                    act.type === 'deposit' || act.type === 'payout' || act.type === 'referral'
                      ? 'text-emerald-400' 
                      : 'text-rose-400'
                  }`}>
                    {act.type === 'deposit' || act.type === 'payout' || act.type === 'referral' ? '+' : '-'}
                    {(act.amount).toLocaleString()} F
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* active investments highlight banner */}
      <div className={`p-5 rounded-2xl border bg-gradient-to-r from-emerald-500/5 to-teal-500/5 ${theme === 'dark' ? 'border-slate-800/70' : 'border-slate-100'}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-gradient-to-tr from-amber-500 to-yellow-400 rounded-2xl text-white shadow-xl shadow-amber-500/10 shrink-0">
              <Zap className="h-5 w-5 animate-bounce" />
            </span>
            <div>
              <h4 className="font-bold text-sm text-white">Générateur Automatique de Profits Actif</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Chaque tranche de 24h génère vos rendements. Cliquez sur <span className="text-emerald-400 underline font-bold cursor-pointer" onClick={handleSimulationClick}>Simuler un jour</span> ci-dessus pour récolter instantanément.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('invest')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700/60 whitespace-nowrap cursor-pointer transition-colors"
          >
            Voir mes produits
          </button>
        </div>
      </div>

    </div>
  );
}
