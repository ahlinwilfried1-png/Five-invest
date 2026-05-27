/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  TrendingUp, 
  Sun, 
  Cpu, 
  Database, 
  Coins, 
  Activity, 
  AlertTriangle,
  Award,
  Zap,
  Info,
  Calendar,
  XCircle,
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { Product, Investment, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface InvestmentSectionProps {
  currentUser: User;
  products: Product[];
  investments: Investment[];
  onBuyProduct: (productId: string) => { success: boolean; message: string };
  theme: 'dark' | 'light';
  onSimulateDay: () => void;
}

export default function InvestmentSection({
  currentUser,
  products,
  investments,
  onBuyProduct,
  theme,
  onSimulateDay
}: InvestmentSectionProps) {
  const [activeSubTab, setActiveSubTab] = useState<'catalogue' | 'active_investments'>('catalogue');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'expired'>('active');

  const [buyError, setBuyError] = useState('');
  const [buySuccess, setBuySuccess] = useState('');

  const activeInvestments = investments.filter(inv => {
    if (filterStatus === 'all') return true;
    return inv.status === filterStatus;
  });

  const getProductIcon = (imageName: string) => {
    switch (imageName) {
      case 'solar_panel':
        return <Sun className="h-6 w-6 text-amber-400" />;
      case 'smart_farm':
        return <Zap className="h-6 w-6 text-emerald-400" />;
      case 'cloud_server':
        return <Database className="h-6 w-6 text-indigo-400" />;
      case 'biomass':
        return <Activity className="h-6 w-6 text-sky-400" />;
      case 'gold_mine':
        return <Coins className="h-6 w-6 text-yellow-500" />;
      default:
        return <TrendingUp className="h-6 w-6 text-emerald-500" />;
    }
  };

  const handleBuy = (productId: string) => {
    setBuyError('');
    setBuySuccess('');

    const res = onBuyProduct(productId);
    if (res.success) {
      setBuySuccess(res.message);
      // Automatically scroll up or show success
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setBuyError(res.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Category selector */}
      <div className="flex border-b border-slate-800/40">
        <button
          onClick={() => setActiveSubTab('catalogue')}
          className={`px-5 py-3 text-sm font-extrabold border-b-2 transition-all cursor-pointer ${
            activeSubTab === 'catalogue'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Catalogue des Produits
        </button>
        <button
          onClick={() => {
            setActiveSubTab('active_investments');
            setBuyError('');
            setBuySuccess('');
          }}
          className={`px-5 py-3 text-sm font-extrabold border-b-2 transition-all relative cursor-pointer ${
            activeSubTab === 'active_investments'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Mes Investissements ({investments.length})
          {investments.some(i => i.status === 'active') && (
            <span className="absolute top-2 right-1 flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          )}
        </button>
      </div>

      {buyError && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-2">
          <XCircle className="h-4 w-4 shrink-0" />
          <span>{buyError}</span>
        </div>
      )}

      {buySuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{buySuccess}</span>
        </div>
      )}

      {/* SUB TAB: Catalogue store */}
      {activeSubTab === 'catalogue' && (
        <div className="space-y-6">
          <div className="max-w-3xl">
            <h3 className={`text-xl font-extrabold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Matériels & Équipements de Production</h3>
            <p className="text-xs text-slate-400 mt-1">
              Louez ou achetez des parts d'actifs physiques réels. Chaque équipement génère des gains de production journaliers versés directement dans votre solde Mobile Money.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((prod) => {
              const activeCount = investments.filter(i => i.productId === prod.id && i.status === 'active').length;
              const isLimitReached = activeCount >= prod.purchaseLimit;

              return (
                <div 
                  key={prod.id}
                  className={`relative rounded-3xl border overflow-hidden flex flex-col justify-between ${
                    prod.isActive ? '' : 'opacity-60'
                  } ${
                    theme === 'dark' 
                      ? 'bg-[#1e293b]/50 border-slate-800' 
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  {/* Bonus Badge */}
                  {prod.bonus > 0 && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md shadow-amber-500/10 flex items-center gap-1 z-10">
                      <Zap className="h-3 w-3 fill-black animate-bounce" />
                      Bonus +{prod.bonus.toLocaleString()} F
                    </div>
                  )}

                  {/* Header info */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className={`p-3 rounded-2xl ${
                        theme === 'dark' ? 'bg-slate-900/80 border border-slate-800/85' : 'bg-slate-100'
                      }`}>
                        {getProductIcon(prod.image)}
                      </span>
                      <div>
                        <h4 className="font-extrabold text-sm text-white">{prod.name}</h4>
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Investissement Physique</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5 bg-slate-950/40 p-3.5 rounded-2xl border border-slate-800/25">
                      <div>
                        <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">Prix Unitaire</span>
                        <span className="font-mono text-sm font-extrabold text-white">{(prod.price).toLocaleString()} F</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-emerald-400 font-bold uppercase tracking-wider">Gain quotidien</span>
                        <span className="font-mono text-sm font-extrabold text-emerald-400">+{(prod.dailyReturn).toLocaleString()} F</span>
                      </div>
                    </div>

                    {/* Meta listings */}
                    <div className="space-y-1.5 pt-2.5 border-t border-slate-800/35 text-xs text-slate-400 font-semibold grid grid-cols-2 gap-1 gap-x-3">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-505 shrink-0" />
                        <span>Durée : <strong className="text-white">{prod.durationDays} j</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-end">
                        <Coins className="h-3.5 w-3.5 text-slate-505 shrink-0" />
                        <span>Total : <strong className="text-emerald-400">{(prod.dailyReturn * prod.durationDays).toLocaleString()} F</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 col-span-2 pt-1 border-t border-slate-800/20 text-[10px]">
                        <span>Limite d'achat : <strong className="text-white">{prod.purchaseLimit} packs</strong></span>
                        <span className="ml-auto text-indigo-400">Actif : {activeCount}/{prod.purchaseLimit}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-slate-800/35">
                    {isLimitReached ? (
                      <button
                        disabled
                        className="w-full py-2.5 rounded-xl bg-slate-800 border border-slate-705/30 text-slate-500 font-bold text-xs flex justify-center items-center gap-1.5"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>Limite reached (Achat bloqué)</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleBuy(prod.id)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-xs hover:from-emerald-600 hover:to-teal-600 shadow-md shadow-emerald-500/5 cursor-pointer flex justify-center items-center gap-1 transition-transform hover:scale-102"
                      >
                        <span>Acheter ce pack</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB TAB: User active investments */}
      {activeSubTab === 'active_investments' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold tracking-tight">Mes Équipements de Payout</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Surveillez le fonctionnement quotidien de vos investissements souscrits.
              </p>
            </div>

            {/* Filter buttons */}
            <div className={`p-1 rounded-xl border flex gap-1 text-[11px] font-bold shrink-0 ${
              theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                onClick={() => setFilterStatus('active')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                  filterStatus === 'active' 
                    ? theme === 'dark' ? 'bg-emerald-500 text-black' : 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                Actifs ({investments.filter(i => i.status === 'active').length})
              </button>
              <button
                onClick={() => setFilterStatus('expired')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                  filterStatus === 'expired' 
                    ? theme === 'dark' ? 'bg-emerald-500 text-black' : 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                Expirés ({investments.filter(i => i.status === 'expired').length})
              </button>
            </div>
          </div>

          {activeInvestments.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-slate-805 rounded-3xl">
              <Zap className="h-10 w-10 text-slate-500 mx-auto mb-2 animate-pulse" />
              <p className="text-sm font-bold text-slate-300">Aucun produit {filterStatus === 'active' ? 'actif correspondant' : 'expiré'}.</p>
              <button 
                onClick={() => setActiveSubTab('catalogue')}
                className="mt-3 inline-flex text-xs font-bold text-emerald-400 bg-emerald-505/10 border border-emerald-500/20 p-2 px-3 rounded-xl hover:bg-emerald-500/25"
              >
                Parcourir le catalogue
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Sandbox Quick Tip */}
              {filterStatus === 'active' && (
                <div className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs gap-3 ${
                  theme === 'dark' ? 'bg-indigo-500/10 border-indigo-500/25' : 'bg-indigo-50 border-indigo-100'
                }`}>
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-indigo-400 shrink-0" />
                    <p className="text-indigo-300 font-semibold leading-relaxed">
                      Chaque jour passif, cet investissement rapporte des intérêts. Souhaitez-vous simuler l'avancement ?
                    </p>
                  </div>
                  <button
                    onClick={onSimulateDay}
                    className="p-1.5 px-3 bg-indigo-500 hover:bg-indigo-600 text-white font-extrabold text-[10px] rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    🚀 Avancer +1 Jour
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
                {activeInvestments.map((inv) => {
                  const percentProgress = Math.min(100, Math.round((inv.daysElapsed / inv.durationDays) * 100));

                  return (
                    <div 
                      key={inv.id}
                      className={`p-5 rounded-3xl border flex flex-col justify-between gap-4 transition-all ${
                        theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                      }`}
                    >
                      <div>
                        {/* Top layout */}
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest">Achat : {new Date(inv.purchaseDate).toLocaleDateString()}</span>
                            <h4 className="font-black text-sm text-white">{inv.productName}</h4>
                          </div>

                          <span className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-extrabold ${
                            inv.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-805 text-slate-500'
                          }`}>
                            {inv.status === 'active' ? 'Actif' : 'Terminé'}
                          </span>
                        </div>

                        {/* Earnings summary */}
                        <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800/80 mt-3">
                          <div>
                            <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">Gains quotidiens</span>
                            <span className="font-mono text-xs font-black text-emerald-400">+{inv.dailyReturn} F/j</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">Bénéfice perçu</span>
                            <span className="font-mono text-xs font-black text-emerald-400">{inv.earningsAccumulated} F</span>
                          </div>
                        </div>

                        {/* Progress metric */}
                        <div className="space-y-1.5 mt-4">
                          <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            <span>Avancement : {inv.daysElapsed} / {inv.durationDays} jours</span>
                            <span className="text-emerald-400 font-black">{percentProgress}%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300" 
                              style={{ width: `${percentProgress}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Footer tracking log */}
                      <div className="pt-3 border-t border-slate-800/30 text-[10px] font-bold text-slate-500 flex justify-between items-center bg-slate-900/10 px-1 rounded-b-2xl">
                        <span>Dernier payout : {inv.lastPayoutDate ? new Date(inv.lastPayoutDate).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) : 'Inconnu'}</span>
                        <span className="text-slate-400">Total visé : {(inv.dailyReturn * inv.durationDays).toLocaleString()} FCFA</span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
