/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ArrowDownRight, 
  Wallet, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Info
} from 'lucide-react';
import { Withdrawal, User } from '../types';
import { motion } from 'motion/react';

interface WithdrawalSectionProps {
  currentUser: User;
  withdrawals: Withdrawal[];
  onSubmitWithdrawal: (amount: number, phone: string, provider: string) => { success: boolean; message: string };
  theme: 'dark' | 'light';
}

export default function WithdrawalSection({
  currentUser,
  withdrawals,
  onSubmitWithdrawal,
  theme
}: WithdrawalSectionProps) {
  const [amountStr, setAmountStr] = useState('');
  const [phone, setPhone] = useState(currentUser.mobileMoneyNumber || '');
  const [provider, setProvider] = useState(currentUser.mobileMoneyProvider || 'MTN');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Sinc profile fields when user changed or switched
  useEffect(() => {
    setPhone(currentUser.mobileMoneyNumber || '');
    setProvider(currentUser.mobileMoneyProvider || 'MTN');
  }, [currentUser]);

  const handleWithdrawalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const amount = parseFloat(amountStr);
    if (!amount || amount <= 0) {
      setError('Veuillez saisir un montant de retrait valide.');
      return;
    }

    if (amount < 2000) {
      setError('Le montant minimum de retrait est de 2,000 FCFA.');
      return;
    }

    if (!phone) {
      setError('Veuillez saisir le numéro Mobile Money bénéficiaire du transfert.');
      return;
    }

    if (amount > currentUser.balance) {
      setError('Le montant demandé dépasse votre solde disponible.');
      return;
    }

    const res = onSubmitWithdrawal(amount, phone, provider);
    if (res.success) {
      setSuccess(res.message);
      setAmountStr('');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      
      {/* Withdrawal request form */}
      <div className={`lg:col-span-3 p-6 rounded-2xl border ${
        theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
      }`}>
        <h2 className="text-xl font-extrabold tracking-tight mb-2 flex items-center gap-2">
          <ArrowDownRight className="h-5 w-5 text-rose-400" />
          Demander un Retrait
        </h2>
        <p className="text-xs text-slate-400 mb-6">
          Retirez vos bénéfices directement sur votre compte Mobile Money. Les retraits sont traités sous 2h à 24h ouvrables.
        </p>

        {/* Current Balance Reminder Card */}
        <div className={`p-4 rounded-xl mb-5 flex items-center justify-between border ${
          theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-emerald-50/40 border-emerald-100 text-emerald-900'
        }`}>
          <div className="flex items-center gap-2.5">
            <span className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <Wallet className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Solde Retirable</span>
              <span className="font-mono text-sm font-extrabold text-white">{(currentUser.balance).toLocaleString()} FCFA</span>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-1 bg-emerald-500/15 text-emerald-400 rounded-lg">
            Minimum de retrait: 2,000 F
          </span>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-2">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleWithdrawalSubmit} className="space-y-4">
          
          {/* Amount to withdraw */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Montant à retirer (FCFA)
            </label>
            <input
              type="number"
              placeholder="Ex: 5000"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold outline-none transition-all ${
                theme === 'dark' 
                  ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-rose-500' 
                  : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-rose-500'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Operator selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Opérateur Mobile Money
              </label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className={`w-full px-3 py-3 rounded-xl border text-sm font-semibold outline-none transition-all ${
                  theme === 'dark' 
                    ? 'bg-slate-900 border-slate-800 text-slate-200 focus:border-rose-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-rose-500'
                }`}
              >
                <option value="MTN">MTN MoMo</option>
                <option value="Orange">Orange Money</option>
                <option value="Moov">Moov Money</option>
                <option value="Wave">Wave Côte d'Ivoire / Sénégal</option>
              </select>
            </div>

            {/* Mobile Money Number */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Numéro Bénéficiaire Mobile Money
              </label>
              <input
                type="tel"
                placeholder="Ex: 0748992211"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold outline-none transition-all ${
                  theme === 'dark' 
                    ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-rose-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-rose-500'
                }`}
              />
            </div>

          </div>

          <div className={`p-3.5 rounded-xl border flex items-start gap-2 ${
            theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-amber-50/50 border-amber-100'
          }`}>
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
            <span className="text-[10px] text-slate-400 leading-relaxed">
              <strong>Alerte sécurité :</strong> Assurez-vous que le numéro saisi est bien configuré pour recevoir des fonds Mobile Money. Les erreurs de numéro ne sont pas couvertes par les remboursements d'assurance.
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-black text-sm hover:from-rose-600 hover:to-amber-600 tracking-wide shadow-lg shadow-rose-550/10 cursor-pointer transition-colors"
          >
            Lancer la demande de retrait
          </button>
        </form>
      </div>

      {/* Withdrawals History */}
      <div className={`lg:col-span-2 p-6 rounded-2xl border ${
        theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
      }`}>
        <h2 className="text-xl font-extrabold tracking-tight mb-2">Historique des Retraits</h2>
        <p className="text-xs text-slate-400 mb-5">
          Suivez l'état d'envoi de vos demandes de virement sur votre téléphone.
        </p>

        <div className="space-y-3 px-1 max-h-[500px] overflow-y-auto">
          {withdrawals.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <Clock className="h-8 w-8 mx-auto mb-2 text-slate-500" />
              <p className="text-xs font-semibold">Aucun retrait demandé.</p>
            </div>
          ) : (
            withdrawals.map((wth) => (
              <div 
                key={wth.id} 
                className={`p-4 rounded-xl border transition-all ${
                  theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-100'
                }`}
              >
                <div className="flex justify-between items-start gap-2 mb-2">
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-bold">Réf: {wth.reference}</span>
                    <span className="font-extrabold text-sm text-rose-450">{(wth.amount).toLocaleString()} FCFA</span>
                  </div>

                  {/* Status Badges */}
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    wth.status === 'approved' 
                      ? 'bg-emerald-500/15 text-emerald-400' 
                      : wth.status === 'rejected'
                        ? 'bg-rose-500/15 text-rose-400'
                        : 'bg-amber-500/15 text-amber-500 animate-pulse'
                  }`}>
                    {wth.status === 'approved' && 'Payé'}
                    {wth.status === 'rejected' && 'Refusé'}
                    {wth.status === 'pending' && 'En cours'}
                  </span>
                </div>

                <div className="text-[10px] text-slate-400 space-y-1.5 pt-1.5 border-t border-slate-800/20">
                  <p>Destinataire : {wth.phone} ({wth.provider})</p>
                  <p>Date : {new Date(wth.createdAt).toLocaleDateString()} - {new Date(wth.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
