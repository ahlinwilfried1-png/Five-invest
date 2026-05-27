/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Lock, 
  Wallet, 
  CheckCircle2, 
  XCircle,
  Smartphone,
  Save,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { User } from '../types';
import { motion } from 'motion/react';

interface ProfileSectionProps {
  currentUser: User;
  onUpdateProfile: (updatedData: Partial<User>) => void;
  onUpdatePassword: (oldP: string, newP: string) => { success: boolean; message: string };
  theme: 'dark' | 'light';
}

export default function ProfileSection({
  currentUser,
  onUpdateProfile,
  onUpdatePassword,
  theme
}: ProfileSectionProps) {
  // Profiles states
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);

  // Password States
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Mobile Money states
  const [momoName, setMomoName] = useState(currentUser.mobileMoneyName || currentUser.name);
  const [momoNumber, setMomoNumber] = useState(currentUser.mobileMoneyNumber || '');
  const [momoProvider, setMomoProvider] = useState(currentUser.mobileMoneyProvider || 'MTN');

  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');

  const [passSuccess, setPassSuccess] = useState('');
  const [passError, setPassError] = useState('');

  const [momoSuccess, setMomoSuccess] = useState('');
  const [momoError, setMomoError] = useState('');

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');

    if (!name || !email || !phone) {
      setProfileError('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    onUpdateProfile({ name, email, phone });
    setProfileSuccess('Profil utilisateur mis à jour avec succès!');
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    setPassSuccess('');
    setPassError('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPassError('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPassError('Le nouveau mot de passe et sa confirmation ne correspondent pas.');
      return;
    }

    const res = onUpdatePassword(oldPassword, newPassword);
    if (res.success) {
      setPassSuccess(res.message);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setPassError(res.message);
    }
  };

  const handleMomoSave = (e: React.FormEvent) => {
    e.preventDefault();
    setMomoSuccess('');
    setMomoError('');

    if (!momoName || !momoNumber) {
      setMomoError('Le nom du destinataire et le numéro de téléphone Mobile Money sont requis.');
      return;
    }

    onUpdateProfile({
      mobileMoneyName: momoName,
      mobileMoneyNumber: momoNumber,
      mobileMoneyProvider: momoProvider
    });

    setMomoSuccess('Informations Mobile Money configurées et enregistrées avec succès!');
  };

  return (
    <div className="space-y-6">
      
      <div className="max-w-3xl">
        <h2 className="text-xl font-extrabold tracking-tight">Configuration du Compte</h2>
        <p className="text-xs text-slate-400 mt-1">
          Gérez votre profil utilisateur, sécurisez votre compte grâce à de nouveaux mots de passe, et configurez votre de portefeuille mobile money de retrait par défaut.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* EDIT PROFILE FORM */}
        <div className={`p-6 rounded-3xl border ${
          theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
        }`}>
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <UserIcon className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
            Coordonnées Personnelles
          </h3>

          {profileError && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-1.5">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>{profileError}</span>
            </div>
          )}

          {profileSuccess && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{profileSuccess}</span>
            </div>
          )}

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-450 uppercase tracking-wide block">Nom complet d'utilisateur</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500'
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-455 uppercase tracking-wide block">Adresse E-mail de connexion</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500'
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-455 uppercase tracking-wide block">Numéro de téléphone principal</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-emerald-500'
                }`}
              />
            </div>

            <button
              type="submit"
              className="py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-xs rounded-xl cursor-pointer flex items-center gap-1 shadow-md shadow-emerald-500/10 transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>Enregistrer Coordonnées</span>
            </button>
          </form>
        </div>

        {/* MOBILE MONEY COORDINATES FOR RETRAITS */}
        <div id="momo-panel" className={`p-6 rounded-3xl border ${
          theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-850'
        }`}>
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <Wallet className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
            Portefeuille Mobile Money par Défaut
          </h3>

          {momoError && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-1.5">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>{momoError}</span>
            </div>
          )}

          {momoSuccess && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{momoSuccess}</span>
            </div>
          )}

          <form onSubmit={handleMomoSave} className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-450 uppercase tracking-wide block">Réseau Mobile Money par défaut</label>
              <select
                value={momoProvider}
                onChange={(e) => setMomoProvider(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-indigo-500 text-white' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 text-slate-800'
                }`}
              >
                <option value="MTN">MTN MoMo</option>
                <option value="Orange">Orange Money</option>
                <option value="Moov">Moov Money</option>
                <option value="Wave">Wave</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-455 uppercase tracking-wide block">Nom du titulaire (tel qu'inscrit au réseau)</label>
              <input
                type="text"
                value={momoName}
                onChange={(e) => setMomoName(e.target.value)}
                placeholder="Ex: Wilfried Ahlin"
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-indigo-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500'
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-455 uppercase tracking-wide block">Numéro Mobile Money de transfert</label>
              <input
                type="text"
                value={momoNumber}
                onChange={(e) => setMomoNumber(e.target.value)}
                placeholder="Ex: 0748992211"
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-indigo-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500'
                }`}
              />
            </div>

            <button
              type="submit"
              className="py-2.5 px-4 bg-indigo-500 hover:bg-indigo-600 text-white font-extrabold text-xs rounded-xl cursor-pointer flex items-center gap-1 shadow-md shadow-indigo-500/10 transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>Lier le Portefeuille de Retrait</span>
            </button>
          </form>
        </div>

        {/* SECURITY SETTINGS / PASSWORD UPDATE */}
        <div className={`p-6 rounded-3xl border ${
          theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-850'
        }`}>
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <Lock className="h-4 w-4 text-rose-450 shrink-0" />
            Sécurité &amp; Mot de passe
          </h3>

          {passError && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-1.5">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>{passError}</span>
            </div>
          )}

          {passSuccess && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{passSuccess}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSave} className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-450 uppercase tracking-wide block">Ancien mot de passe</label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Votre mot de passe actuel"
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-rose-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-rose-500'
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-455 uppercase tracking-wide block">Nouveau mot de passe sécurisé</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Nouveau mot de passe"
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-rose-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-rose-500'
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-455 uppercase tracking-wide block">Confirmer le nouveau mot de passe</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirmez à l'identique"
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold outline-none transition-all ${
                  theme === 'dark' ? 'bg-slate-900 border-[1.5px] border-slate-800 focus:border-rose-500' : 'bg-slate-50 border-slate-200 focus:bg-white focus:border-rose-500'
                }`}
              />
            </div>

            <button
              type="submit"
              className="py-2.5 px-4 bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700/60 font-extrabold text-xs rounded-xl cursor-pointer flex items-center gap-1 transition-colors"
            >
              <span>Réinitialiser les Identifiants</span>
            </button>
          </form>
        </div>

        {/* SECURITY NOTICE METRICS */}
        <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
          theme === 'dark' ? 'bg-[#1-e293b]-etc border-slate-800 bg-slate-900/10' : 'bg-slate-50 border-slate-100'
        }`}>
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold flex items-center gap-1.5 text-slate-200">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              Protocole Anti-Fraude Activé
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pour des raisons évidentes de protection bancaire fintech contre les usurpations d'identité, les retraits automatiques vers un portefeuille tiers nécessitent une vérification obligatoire du nom associé. S'il y a désaccord, le transfert nécessite une approbation administrative manuelle de sécurité. 
            </p>
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold tracking-wider rounded-xl flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Cryptage AES-256 standard actif
            </div>
          </div>
          
          <p className="text-[10px] text-slate-500 italic mt-6">Dernière connexion enregistrée : depuis cette adresse IP</p>
        </div>

      </div>

    </div>
  );
}
