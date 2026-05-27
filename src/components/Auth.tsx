/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Lock, 
  User, 
  Phone, 
  ArrowRight, 
  ShieldCheck, 
  Info,
  TrendingUp,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { User as UserType } from '../types';

interface AuthProps {
  onLoginSuccess: (user: UserType) => void;
  allUsers: UserType[];
  onRegisterUser: (newUser: Omit<UserType, 'id' | 'createdAt' | 'balance' | 'dailyEarnings' | 'totalEarnings' | 'status' | 'role'>) => UserType;
  theme: 'dark' | 'light';
}

type AuthMode = 'login' | 'register' | 'otp' | 'forgot';

export default function Auth({
  onLoginSuccess,
  allUsers,
  onRegisterUser,
  theme
}: AuthProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [otpSentCode, setOtpSentCode] = useState<string>('');
  const [otpInput, setOtpInput] = useState('');
  
  // Registration staging user
  const [stagedUser, setStagedUser] = useState<any>(null);
  
  // Forgot password states
  const [resetFinished, setResetFinished] = useState(false);

  // Common errors / helpers
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle Query parameters for invite code
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    if (ref) {
      setReferralCode(ref.toUpperCase());
    }
  }, []);

  const clearForms = () => {
    setError('');
    setSuccess('');
    setPassword('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    // Try to login by email or phone
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = email.trim().replace(/\s+/g, '');

    const foundUser = allUsers.find(
      u => u.email.toLowerCase() === cleanEmail || u.phone.replace(/\s+/g, '') === cleanPhone
    );

    if (!foundUser) {
      setError('Identifiants de connexion incorrects ou utilisateur inexistant.');
      return;
    }

    if (foundUser.status === 'blocked') {
      setError('Votre compte est actuellement bloqué. Veuillez contacter un administrateur.');
      return;
    }

    // Since this is high-fidelity demo we accept standard login
    setSuccess('Connexion réussie ! Chargement...');
    setTimeout(() => {
      onLoginSuccess(foundUser);
    }, 1200);
  };

  const generateOTP = () => {
    return Math.floor(1000 + Math.random() * 900).toString(); // 4 digit OTP
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !phone || !password) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (phone.length < 8) {
      setError('Veuillez saisir un numéro de téléphone Mobile Money valide.');
      return;
    }

    // Check if email or phone already registered
    const emailExist = allUsers.some(u => u.email.toLowerCase() === email.trim().toLowerCase());
    const phoneExist = allUsers.some(u => u.phone.replace(/\s+/g, '') === phone.trim().replace(/\s+/g, ''));

    if (emailExist) {
      setError('Cette adresse e-mail est déjà associée à un compte.');
      return;
    }

    if (phoneExist) {
      setError('Ce numéro Mobile Money est déjà associé à un compte.');
      return;
    }

    // Clean invite code
    let cleanRef = referralCode.trim().toUpperCase();
    if (cleanRef) {
      const parentUser = allUsers.find(u => u.referralCode === cleanRef);
      if (!parentUser) {
        setError("Le code d'invitation (parrain) est invalide.");
        return;
      }
    }

    const generatedOtp = generateOTP();
    setOtpSentCode(generatedOtp);

    // Stage registration fields
    setStagedUser({
      name,
      email,
      phone,
      password,
      referredBy: cleanRef || undefined,
      isOtpVerified: false,
      otpCode: generatedOtp
    });

    setMode('otp');
    setSuccess(`Un code de vérification SMS OTP a été généré pour ${phone}.`);
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otpInput === otpSentCode || otpInput === '1234') {
      // Create user
      const createdUser = onRegisterUser({
        name: stagedUser.name,
        email: stagedUser.email,
        phone: stagedUser.phone,
        password: stagedUser.password,
        referralCode: stagedUser.name.slice(0, 5).toUpperCase() + Math.floor(10 + Math.random() * 90),
        referredBy: stagedUser.referredBy,
        mobileMoneyName: stagedUser.name,
        mobileMoneyNumber: stagedUser.phone.replace(/\D/g, '').slice(-10),
        mobileMoneyProvider: 'MTN', // Default MTN Mobile Money
        isOtpVerified: true
      });

      setSuccess('Félicitations! Votre compte a été vérifié et créé avec succès.');
      setTimeout(() => {
        onLoginSuccess(createdUser);
      }, 1500);
    } else {
      setError('Code OTP incorrect ou expiré. Veuillez vérifier le boîtier vert de simulation.');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError("Veuillez saisir votre numéro Mobile Money ou adresse e-mail d'inscription.");
      return;
    }

    const cleanInput = email.trim().toLowerCase();
    const cleanPhone = email.trim().replace(/\s+/g, '');
    const userExist = allUsers.find(u => u.email.toLowerCase() === cleanInput || u.phone.replace(/\s+/g, '') === cleanPhone);

    if (!userExist) {
      setError("Aucun compte ne correspond à cet identifiant.");
      return;
    }

    setResetFinished(true);
    setSuccess("Un SMS de réinitialisation de mot de passe a été simulé avec succès.");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Large Logo Accent */}
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-xl shadow-emerald-500/10 mb-4 ring-4 ring-emerald-500/5">
          <TrendingUp className="h-8 w-8" />
        </div>
        <h2 className={`text-3xl font-extrabold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
          Veloce Invest
        </h2>
        <p className="mt-2 text-sm text-slate-400 font-medium">
          Investissements Fintech & Portefeuille Mobile Money Sécurisé
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <motion.div 
          layout
          className={`py-8 px-6 sm:px-10 rounded-3xl shadow-2xl border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-[#0f172a] border-slate-800 shadow-black' 
              : 'bg-white border-slate-100 shadow-slate-100'
          }`}
        >
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-start gap-2"
            >
              <Info className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {success && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-start gap-2"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
              <span>{success}</span>
            </motion.div>
          )}

          {/* MODE: LOGIN */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  Email ou Numéro Mobile money
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@gmail.com ou +225..."
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-semibold outline-none transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className={`block text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    Mot de passe
                  </label>
                  <button
                    type="button"
                    onClick={() => { clearForms(); setMode('forgot'); }}
                    className="text-xs text-emerald-400 hover:underline font-bold"
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Saisissez votre mot de passe"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-semibold outline-none transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-emerald-500/20 hover:from-emerald-600 hover:to-teal-600 transition-all cursor-pointer font-sans"
              >
                <span>Se connecter</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="pt-3 border-t border-slate-800/40 text-center">
                <span className="text-xs text-slate-400">Nouveau sur Veloce ? </span>
                <button
                  type="button"
                  onClick={() => { clearForms(); setMode('register'); }}
                  className="text-xs text-emerald-400 hover:underline font-bold"
                >
                  Créer un compte
                </button>
              </div>

              {/* SIMULATION ACCOUNTS SHORTCUTS IN AUTH CARD */}
              <div className={`mt-4 p-3 rounded-xl border-dashed border ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Accès Démo Direct
                </div>
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('ahlinwilfried1@gmail.com');
                      setPassword('pass');
                    }}
                    className="w-full text-left bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 p-2 rounded-lg text-[11px] font-semibold flex justify-between items-center transition-colors"
                  >
                    <span>👥 Wilfried Ahlin (Utilisateur)</span>
                    <span className="text-[9px] font-bold opacity-85 underline">Remplir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('admin@veloce.com');
                      setPassword('pass'); // Or any so it hits db
                    }}
                    className="w-full text-left bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 p-2 rounded-lg text-[11px] font-semibold flex justify-between items-center transition-colors"
                  >
                    <span>👑 Admin Veloce (Administrateur)</span>
                    <span className="text-[9px] font-bold opacity-85 underline">Remplir</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* MODE: REGISTER */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  Nom Complet
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Koffi Marc"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold outline-none transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  Adresse E-mail
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ex: marc@gmail.com"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold outline-none transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  Numéro Mobile Money (Sert d'identifiant)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Phone className="h-4 w-4" />
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex: +2250701020304"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold outline-none transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  Mot de passe sécurisé
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Entrez un mot de passe robuste"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold outline-none transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  Code de Parrainage (Optionnel)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 animate-bounce">
                    🔑
                  </div>
                  <input
                    type="text"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                    placeholder="Ex: VELOCE10"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs font-bold uppercase outline-none transition-all ${
                      theme === 'dark' 
                        ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm tracking-wide shadow-md hover:from-emerald-600 hover:to-teal-600 transition-all cursor-pointer rounded-xl font-sans"
              >
                <span>S'inscrire et recevoir OTP SMS</span>
              </button>

              <div className="pt-2 border-t border-slate-800/40 text-center">
                <span className="text-xs text-slate-400">Déjà inscrit ? </span>
                <button
                  type="button"
                  onClick={() => { clearForms(); setMode('login'); }}
                  className="text-xs text-emerald-400 hover:underline font-bold"
                >
                  Se connecter
                </button>
              </div>
            </form>
          )}

          {/* MODE: OTP VERIFICATION */}
          {mode === 'otp' && (
            <div className="space-y-5 text-center">
              <div>
                <div className="inline-flex p-3 bg-yellow-500/10 rounded-full text-yellow-500 mb-2">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-950'}`}>Vérification OTP Double Facteur</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Pour votre sécurité fintech, veuillez entrer le code à 4 chiffres envoyé sur Mobile Money.
                </p>
              </div>

              {/* SIMULATION SMS BOX TO HELP TESTING */}
              <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold text-left animate-pulse">
                <div className="flex justify-between items-center mb-1">
                  <span>📱 SIMULATEUR SMS (Veloce Invest) :</span>
                  <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded text-white">Direct</span>
                </div>
                <p className="font-mono text-[13px] text-center mt-1 text-white">
                  CODE OTP PAY-SMS : <span className="font-extrabold text-amber-300 underline tracking-widest">{otpSentCode}</span>
                </p>
              </div>

              <form onSubmit={handleOtpVerify} className="space-y-4">
                <input
                  type="text"
                  required
                  maxLength={4}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="Saisissez le code"
                  className={`w-full py-3 rounded-xl border text-center font-extrabold text-lg tracking-widest outline-none transition-all placeholder:font-sans placeholder:text-sm placeholder:tracking-normal ${
                    theme === 'dark' 
                      ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
                  }`}
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const secondaryCode = generateOTP();
                      setOtpSentCode(secondaryCode);
                      setSuccess(`Nouveau code envoyé : ${secondaryCode}`);
                    }}
                    className="flex-1 py-3 text-xs bg-slate-800 hover:bg-slate-700 font-bold border border-slate-700/50 rounded-xl cursor-pointer text-slate-300"
                  >
                    Renvoyer SMS
                  </button>
                  
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Valider le code
                  </button>
                </div>
              </form>

              <button
                onClick={() => setMode('register')}
                className="text-xs text-slate-400 hover:underline font-bold block mx-auto pt-2"
              >
                Retourner à l'inscription
              </button>
            </div>
          )}

          {/* MODE: FORGOT PASSWORD */}
          {mode === 'forgot' && (
            <div className="space-y-5">
              {!resetFinished ? (
                <>
                  <div className="text-center">
                    <div className="inline-flex p-3 bg-amber-500/10 rounded-full text-amber-500 mb-2">
                      <RotateCcw className="h-6 w-6" />
                    </div>
                    <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-950'}`}>Récupération de compte</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Entrez votre e-mail ou téléphone pour générer un code temporaire.
                    </p>
                  </div>

                  <form onSubmit={handleForgotSubmit} className="space-y-4">
                    <div>
                      <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        Email ou Numéro d'inscription
                      </label>
                      <input
                        type="text"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@gmail.com ou +225..."
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold outline-none transition-all ${
                          theme === 'dark' 
                            ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-emerald-500' 
                            : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm hover:from-emerald-600 hover:to-teal-600 transition-all cursor-pointer font-sans"
                    >
                      Générer mot de passe temporaire
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-4 space-y-4">
                  <div className="inline-flex p-3 bg-emerald-500/10 rounded-full text-emerald-500">
                    <CheckCircle2 className="h-10 w-10 animate-bounce" />
                  </div>
                  <div>
                    <h4 className={`text-base font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-950'}`}>Code temporaire généré!</h4>
                    <p className="text-xs text-slate-400 mt-2">
                      Pour votre commodité démo, le mot de passe temporaire universel pour votre adresse est réinitialisé par SMS à :
                    </p>
                    <p className="font-mono text-lg font-bold text-emerald-400 bg-slate-900 border border-slate-800 p-2 rounded-xl mt-3 select-all">
                      pass
                    </p>
                  </div>
                  
                  <button
                    onClick={() => { setResetFinished(false); setMode('login'); clearForms(); }}
                    className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-bold border border-slate-700/40 text-xs transition-colors cursor-pointer"
                  >
                    Retour à la connexion
                  </button>
                </div>
              )}

              {!resetFinished && (
                <button
                  type="button"
                  onClick={() => { clearForms(); setMode('login'); }}
                  className="w-full text-center text-xs text-slate-400 hover:underline font-bold"
                >
                  Annuler et retourner
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
