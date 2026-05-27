/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  ArrowUpRight, 
  UploadCloud, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Info,
  Copy,
  Check
} from 'lucide-react';
import { Deposit } from '../types';
import { motion } from 'motion/react';

interface DepositSectionProps {
  userId: string;
  deposits: Deposit[];
  onSubmitDeposit: (amount: number, proofImage?: string, notes?: string) => void;
  theme: 'dark' | 'light';
}

export default function DepositSection({
  userId,
  deposits,
  onSubmitDeposit,
  theme
}: DepositSectionProps) {
  const [amountStr, setAmountStr] = useState('');
  const [fileBase64, setFileBase64] = useState<string | undefined>(undefined);
  const [fileName, setFileName] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedMobileMoney, setSelectedMobileMoney] = useState('MTN');
  
  const [copiedText, setCopiedText] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Sample merchant accounts according to typical West African fintech networks
  const MERCHANT_NUMBERS: Record<string, { num: string; name: string }> = {
    MTN: { num: '+225 05 91 88 22 11', name: 'VELOCE INC SYSTEM' },
    Orange: { num: '+225 07 41 42 43 44', name: 'PRO SERVICES GROUP' },
    Moov: { num: '+225 01 22 33 44 55', name: 'VELOCE FINTECH ADM' },
    Wave: { num: 'wave.me/veloceinvest1', name: 'VELOCE INVEST DIRECT' },
  };

  const handleCopyNumber = (num: string) => {
    navigator.clipboard.writeText(num.replace(/\s+/g, ''));
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Convert uploaded image file to Base64 to persist it in localStorage for mock-admin review!
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        setFileBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const amount = parseFloat(amountStr);
    if (!amount || amount <= 0) {
      setError('Veuillez saisir un montant de dépôt valide supérieur à 0.');
      return;
    }

    if (amount < 2000) {
      setError('Le montant minimum de dépôt est de 2,000 FCFA.');
      return;
    }

    if (!fileBase64) {
      setError('Veuillez téléverser votre capture d\'écran (preuve de paiement Mobile Money) afin de valider l\'opération.');
      return;
    }

    onSubmitDeposit(amount, fileBase64, `Dépôt ${selectedMobileMoney} - ${notes}`);
    
    setSuccess(`Dépôt de ${amount.toLocaleString()} FCFA soumis avec succès! Veuillez attendre la validation de l'administrateur.`);
    setAmountStr('');
    setFileBase64(undefined);
    setFileName('');
    setNotes('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      
      {/* Deposit Submission Panel (3/5 Grid row) */}
      <div className={`lg:col-span-3 p-6 rounded-2xl border ${
        theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
      }`}>
        <h2 className="text-xl font-extrabold tracking-tight mb-2">Soumettre un Dépôt</h2>
        <p className="text-xs text-slate-400 mb-6">
          Suivez les étapes ci-dessous pour rechargez votre solde disponible instantanément via Mobile Money.
        </p>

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

        <form onSubmit={handleDepositSubmit} className="space-y-5">
          
          {/* STEP 1: Select Operator */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              1. Choisissez votre réseau Mobile Money
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['MTN', 'Orange', 'Moov', 'Wave'].map((prov) => (
                <button
                  key={prov}
                  type="button"
                  onClick={() => setSelectedMobileMoney(prov)}
                  className={`py-2 px-1 rounded-xl text-xs font-black tracking-wide border cursor-pointer transition-all ${
                    selectedMobileMoney === prov
                      ? prov === 'MTN' ? 'bg-amber-400 text-black border-amber-500' :
                        prov === 'Orange' ? 'bg-orange-500 text-white border-orange-600' :
                        prov === 'Moov' ? 'bg-blue-600 text-white border-blue-700' :
                        'bg-sky-400 text-black border-sky-500'
                      : theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800/40' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {prov}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: Make the payment instructions */}
          <div className={`p-4 rounded-xl border-dashed border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1 mb-2">
              <Info className="h-3.5 w-3.5" />
              2. Effectuez le transfert d'argent
            </span>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Faites votre envoi du montant de votre choix sur le compte marchand ci-dessous :
            </p>
            <div className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div>
                <span className="block text-[8px] uppercase font-bold text-slate-500">Compte Marchand {selectedMobileMoney}</span>
                <span className="font-mono text-sm font-extrabold text-white">
                  {MERCHANT_NUMBERS[selectedMobileMoney].num}
                </span>
                <span className="block text-[10px] text-slate-400 italic">
                  Nom: {MERCHANT_NUMBERS[selectedMobileMoney].name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopyNumber(MERCHANT_NUMBERS[selectedMobileMoney].num)}
                className="p-2 bg-slate-850 hover:bg-slate-800 rounded-lg text-slate-350 cursor-pointer transition-colors"
                title="Copier le numéro"
              >
                {copiedText ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* STEP 3: Enter Amount */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              3. Saisissez le montant envoyé (FCFA)
            </label>
            <input
              type="number"
              placeholder="Min. 2000 FCFA"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold outline-none transition-all ${
                theme === 'dark' 
                  ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                  : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
              }`}
            />
          </div>

          {/* STEP 4: Upload proof of payment */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              4. Preuve de paiement (Screenshot / SMS)
            </label>
            <div className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer relative hover:border-emerald-500/60 transition-colors ${
              theme === 'dark' ? 'border-slate-800 bg-slate-900/30' : 'border-slate-300 bg-slate-50'
            }`}>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <UploadCloud className="h-8 w-8 mx-auto text-slate-500 mb-2" />
              {fileName ? (
                <div>
                  <p className="text-xs text-white font-extrabold">{fileName}</p>
                  <p className="text-[10px] text-emerald-400 font-medium mt-1">✓ Fichier prêt pour l'envoi admin</p>
                </div>
              ) : (
                <div>
                  <p className="text-xs text-slate-300 font-bold mb-0.5">Cliquez pour téléverser une capture d'écran</p>
                  <p className="text-[10px] text-slate-505">Format image (PNG, JPG, JPEG) accepté</p>
                </div>
              )}
            </div>
            {fileBase64 && (
              <div className="mt-2 text-center">
                <img 
                  src={fileBase64} 
                  alt="Aperçu preuve" 
                  className="mx-auto rounded-lg max-h-32 border border-slate-800 shadow-lg" 
                />
              </div>
            )}
          </div>

          {/* Additional details */}
          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Id de transaction ou Notes supplémentaires (Optionnel)
            </label>
            <input
              type="text"
              placeholder="Ex: Référence transaction, heure précise..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                theme === 'dark' 
                  ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                  : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white` focus:border-emerald-500'
              }`}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-sm hover:from-emerald-600 hover:to-teal-600 tracking-wide shadow-lg shadow-emerald-500/10 cursor-pointer transition-colors"
          >
            Confirmer l'envoi du dépôt
          </button>
        </form>
      </div>

      {/* Deposits History (2/5 Grid row) */}
      <div className={`lg:col-span-2 p-6 rounded-2xl border ${
        theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
      }`}>
        <h2 className="text-xl font-extrabold tracking-tight mb-2">Historique des dépôts</h2>
        <p className="text-xs text-slate-400 mb-5">
          Suivi en temps réel de l'état de validation de vos recharges.
        </p>

        <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
          {deposits.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <Clock className="h-8 w-8 mx-auto mb-2 text-slate-500" />
              <p className="text-xs font-semibold">Aucun dépôt soumis.</p>
            </div>
          ) : (
            deposits.map((dep) => (
              <div 
                key={dep.id} 
                className={`p-4 rounded-xl border transition-all ${
                  theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-100'
                }`}
              >
                <div className="flex justify-between items-start gap-2 mb-2">
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-bold">Réf: {dep.reference}</span>
                    <span className="font-extrabold text-sm">{dep.amount.toLocaleString()} FCFA</span>
                  </div>
                  
                  {/* Status badges */}
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    dep.status === 'approved' 
                      ? 'bg-emerald-500/15 text-emerald-400' 
                      : dep.status === 'rejected'
                        ? 'bg-rose-500/15 text-rose-400'
                        : 'bg-amber-500/15 text-amber-500 animate-pulse'
                  }`}>
                    {dep.status === 'approved' && 'Validé'}
                    {dep.status === 'rejected' && 'Refusé'}
                    {dep.status === 'pending' && 'En attente'}
                  </span>
                </div>

                <div className="text-[10px] text-slate-400 space-y-1 pt-1.5 border-t border-slate-800/20">
                  <p>Date : {new Date(dep.createdAt).toLocaleDateString()} - {new Date(dep.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  {dep.notes && <p className="italic text-slate-500">Notes : {dep.notes}</p>}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
