/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldAlert, 
  Package, 
  Trash2, 
  Check, 
  X, 
  Coins, 
  Activity, 
  Edit,
  Plus,
  Play,
  Image,
  Eye,
  Lock,
  Unlock,
  AlertOctagon,
  Download
} from 'lucide-react';
import { 
  User, 
  Product, 
  Deposit, 
  Withdrawal, 
  SystemStats 
} from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelProps {
  currentUser: User;
  allUsers: User[];
  allProducts: Product[];
  allDeposits: Deposit[];
  allWithdrawals: Withdrawal[];
  systemStats: SystemStats;
  theme: 'dark' | 'light';
  
  onUpdateUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  
  onValidateDeposit: (depositId: string, status: 'approved' | 'rejected') => void;
  onValidateWithdrawal: (withdrawalId: string, status: 'approved' | 'rejected') => void;
  onSimulateDay: () => void;
}

type AdminSection = 'dashboard' | 'users' | 'deposits' | 'withdrawals' | 'products';

export default function AdminPanel({
  currentUser,
  allUsers,
  allProducts,
  allDeposits,
  allWithdrawals,
  systemStats,
  theme,
  onUpdateUser,
  onDeleteUser,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onValidateDeposit,
  onValidateWithdrawal,
  onSimulateDay
}: AdminPanelProps) {
  
  const [activeAdminSec, setActiveAdminSec] = useState<AdminSection>('dashboard');

  // Edit balance states
  const [editingBalanceUser, setEditingBalanceUser] = useState<User | null>(null);
  const [newBalanceInput, setNewBalanceInput] = useState('');

  // Proof modal states
  const [selectedProofImage, setSelectedProofImage] = useState<string | null>(null);

  // New product addition/edit states
  const [isEditingProduct, setIsEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDailyReturn, setProdDailyReturn] = useState('');
  const [prodDuration, setProdDuration] = useState('');
  const [prodBonus, setProdBonus] = useState('');
  const [prodLimit, setProdLimit] = useState('');
  const [prodIsActive, setProdIsActive] = useState(true);
  const [prodIconPreset, setProdIconPreset] = useState('solar_panel');

  const [message, setMessage] = useState('');

  const displayMessage = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  // Payout yield passage pass
  const handlePassDaySimulation = () => {
    onSimulateDay();
    displayMessage("✓ Un jour simulé avec succès! Intérêts versés aux investisseurs.");
  };

  // Block/Unblock toggle
  const handleToggleUserStatus = (user: User) => {
    const nextStatus = user.status === 'active' ? 'blocked' : 'active';
    onUpdateUser({
      ...user,
      status: nextStatus
    });
    displayMessage(`✓ Utilisateur ${user.name} a été ${nextStatus === 'blocked' ? 'bloqué' : 'débloqué'}.`);
  };

  // Save balance change
  const handleSaveBalance = () => {
    if (editingBalanceUser) {
      const balance = parseDouble(newBalanceInput);
      if (isNaN(balance)) return;
      onUpdateUser({
        ...editingBalanceUser,
        balance
      });
      setEditingBalanceUser(null);
      setNewBalanceInput('');
      displayMessage(`✓ Nouveau solde appliqué à ${editingBalanceUser.name}.`);
    }
  };

  // Add/Update product submit
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice || !prodDailyReturn || !prodDuration) return;

    const price = parseDouble(prodPrice);
    const dailyReturn = parseDouble(prodDailyReturn);
    const durationDays = parseInt(prodDuration);
    const bonus = parseDouble(prodBonus) || 0;
    const purchaseLimit = parseInt(prodLimit) || 3;

    if (isEditingProduct) {
      onUpdateProduct({
        ...isEditingProduct,
        name: prodName,
        price,
        dailyReturn,
        durationDays,
        bonus,
        purchaseLimit,
        isActive: prodIsActive,
        image: prodIconPreset
      });
      displayMessage(`✓ Produit "${prodName}" mis à jour.`);
    } else {
      onAddProduct({
        name: prodName,
        price,
        dailyReturn,
        durationDays,
        bonus,
        purchaseLimit,
        isActive: prodIsActive,
        image: prodIconPreset
      });
      displayMessage(`✓ Nouveau produit "${prodName}" créé.`);
    }

    // Reset forms
    setIsEditingProduct(null);
    setShowProductForm(false);
    setProdName('');
    setProdPrice('');
    setProdDailyReturn('');
    setProdDuration('');
    setProdBonus('');
    setProdLimit('');
    setProdIsActive(true);
  };

  const handleEditProductClick = (prod: Product) => {
    setIsEditingProduct(prod);
    setProdName(prod.name);
    setProdPrice(prod.price.toString());
    setProdDailyReturn(prod.dailyReturn.toString());
    setProdDuration(prod.durationDays.toString());
    setProdBonus(prod.bonus.toString());
    setProdLimit(prod.purchaseLimit.toString());
    setProdIsActive(prod.isActive);
    setProdIconPreset(prod.image);
    setShowProductForm(true);
  };

  const parseDouble = (str: string) => {
    return parseFloat(str.replace(/,/g, ''));
  };

  return (
    <div className="space-y-6">
      
      {/* Admin header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-rose-500 flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 animate-pulse" />
            Veloce Cockpit Administratif
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Contrôle complet de la plateforme : validation des opérations financières, modération des comptes et gestion de l'offre d'investissements.
          </p>
        </div>

        {/* Dynamic yield engine */}
        <button
          onClick={handlePassDaySimulation}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-rose-600/10 cursor-pointer hover:scale-103 transition-all"
        >
          <Play className="h-4 w-4 fill-white" />
          <span>Lancer Traitement Payouts (+1 Jour)</span>
        </button>
      </div>

      {message && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
          {message}
        </div>
      )}

      {/* Admin Subtabs navigation */}
      <div className={`p-1.5 border rounded-2xl flex flex-wrap gap-1 text-xs font-extrabold ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
        {[
          { id: 'dashboard', label: 'Dashboard global' },
          { id: 'users', label: 'Gestion Utilisateurs' },
          { id: 'deposits', label: `Gestion Dépôts (${allDeposits.filter(d => d.status === 'pending').length})` },
          { id: 'withdrawals', label: `Gestion Retraits (${allWithdrawals.filter(w => w.status === 'pending').length})` },
          { id: 'products', label: 'Gestion Produits' },
        ].map((sub) => (
          <button
            key={sub.id}
            onClick={() => setActiveAdminSec(sub.id as AdminSection)}
            className={`px-4 py-2.5 rounded-xl cursor-pointer transition-all ${
              activeAdminSec === sub.id
                ? 'bg-rose-500 text-white shadow-md'
                : theme === 'dark' ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            {sub.label}
          </button>
        ))}
      </div>

      {/* ADMIN SEC: Dashboard overview stats */}
      {activeAdminSec === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: 'Utilisateurs Totaux', value: systemStats.totalUsers.toLocaleString(), sub: 'Inscrits réels de niveau 1', icon: <Users className="h-5 w-5" /> },
              { label: 'Montant Investi', value: systemStats.totalInvested.toLocaleString() + ' F', sub: 'Tous achats de packs cumulés', icon: <TrendingUp className="h-5 w-5" /> },
              { label: 'Total Retraits Payés', value: systemStats.totalWithdrawals.toLocaleString() + ' F', sub: 'Retraits validés Mobile Money', icon: <ArrowDownRight className="h-5 w-5" /> },
              { label: 'Total Dépôts Validés', value: systemStats.totalDeposits.toLocaleString() + ' F', sub: 'Dépôts approuvés par l\'admin', icon: <ArrowUpRight className="h-5 w-5" /> },
            ].map((stat, idx) => (
              <div key={idx} className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-450 uppercase tracking-widest">{stat.label}</span>
                  <span className="p-2 rounded-lg bg-rose-500/10 text-rose-500">
                    {stat.icon}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-white">{stat.value}</h2>
                <p className="text-[10px] text-slate-500 mt-1 font-semibold">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            
            {/* Quick Action Tasks */}
            <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800' : 'bg-white border-slate-200'}`}>
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
                📁 Actions Urgentes
              </h3>
              
              <div className="space-y-3.5">
                <div 
                  onClick={() => setActiveAdminSec('deposits')}
                  className="p-3 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 rounded-xl flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span className="text-xs text-slate-300 font-bold">Dépôts en attente</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-[10px] font-black text-white">
                    {systemStats.globalStats.pendingDeposits} recharges
                  </span>
                </div>

                <div 
                  onClick={() => setActiveAdminSec('withdrawals')}
                  className="p-3 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 rounded-xl flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span className="text-xs text-slate-300 font-bold">Retraits en attente</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-[10px] font-black text-white">
                    {systemStats.globalStats.pendingWithdrawals} demandes
                  </span>
                </div>

                <div 
                  onClick={() => setActiveAdminSec('products')}
                  className="p-3 bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/10 rounded-xl flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span className="text-xs text-slate-350 font-bold">Produits actifs</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-[10px] font-black text-black">
                    {systemStats.globalStats.activeProducts} Equipements
                  </span>
                </div>
              </div>
            </div>

            {/* Quick System Settings summary */}
            <div className={`lg:col-span-2 p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`}>
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400 mb-3">⚙ Informations Systèmes</h3>
              <p className="text-xs text-cyan-400 font-bold mb-3">MODE SECURITE MOBILE MONEY : CHRE-ACTIVE</p>
              
              <div className="text-xs text-slate-400 space-y-2 leading-relaxed">
                <p>• La plateforme valide automatiquement l'achat d'un investissement si le solde utilisateur est disponible.</p>
                <p>• Les dépôts requièrent l'obligation de valider ou de refuser manuellement après examen de la capture d'écran téléchargée.</p>
                <p>• Parrainer des utilisateurs crédite le compte du sponsor à hauteur de 10% lors des transactions d'achat.</p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ADMIN SEC: Users moderation */}
      {activeAdminSec === 'users' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-450">Base de données Utilisateurs ({allUsers.length})</h3>
          </div>

          <div className={`border rounded-2xl overflow-hidden ${theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-850 bg-slate-900/50 text-slate-400 font-extrabold uppercase tracking-widest text-[9px]">
                    <th className="py-3 px-4">Utilisateur</th>
                    <th className="py-3 px-4">Coordonnées</th>
                    <th className="py-3 px-4">Solde disponible</th>
                    <th className="py-3 px-4">Type / Statut</th>
                    <th className="py-3 px-4 text-center">Modération</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/10 text-slate-100">
                  {allUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-800/20">
                      <td className="py-3.5 px-4 font-bold text-slate-1 overflow-hidden max-w-[150px] text-ellipsis">
                        <div className="truncate">{user.name}</div>
                        <div className="text-[10px] text-slate-500 font-medium">Parrain : {user.referredBy || 'Aucun'}</div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-350">
                        <div>Tel: {user.phone}</div>
                        <div className="text-[10px] text-slate-505">{user.email}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-extrabold text-emerald-400">
                        {user.id === editingBalanceUser?.id ? (
                          <div className="flex gap-1.5 items-center">
                            <input
                              type="text"
                              value={newBalanceInput}
                              onChange={(e) => setNewBalanceInput(e.target.value)}
                              className="w-20 px-1 py-0.5 bg-slate-950 text-white rounded text-xs outline-none"
                            />
                            <button onClick={handleSaveBalance} className="p-1 bg-emerald-500 text-black rounded hover:bg-emerald-600 cursor-pointer">
                              <Check className="h-3 w-3" />
                            </button>
                            <button onClick={() => setEditingBalanceUser(null)} className="p-1 bg-rose-500 text-white rounded cursor-pointer">
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <span>{user.balance.toLocaleString()} F</span>
                            <button 
                              onClick={() => {
                                setEditingBalanceUser(user);
                                setNewBalanceInput(user.balance.toString());
                              }}
                              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-emerald-400 rounded cursor-pointer"
                              title="Modifier le solde"
                            >
                              <Edit className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="space-y-1">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] uppercase font-extrabold tracking-widest ${
                            user.role === 'admin' ? 'bg-indigo-550/25 text-indigo-400' : 'bg-emerald-500/25 text-emerald-400'
                          }`}>
                            {user.role}
                          </span>
                          <span className={`block text-[9px] uppercase font-bold tracking-wide ${
                            user.status === 'active' ? 'text-emerald-400' : 'text-rose-450 font-black animate-pulse'
                          }`}>
                            ● {user.status === 'active' ? 'Actif' : 'BLOQUÉ'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex justify-center gap-1.5">
                          {user.role !== 'admin' && (
                            <>
                              <button
                                onClick={() => handleToggleUserStatus(user)}
                                className={`p-1.5 rounded-lg border cursor-pointer ${
                                  user.status === 'active' 
                                    ? 'border-indigo-505/20 hover:bg-rose-500/10 text-rose-400 hover:border-rose-500/30' 
                                    : 'border-emerald-505/20 hover:bg-emerald-500/10 text-emerald-400 hover:border-emerald-50s/30'
                                }`}
                                title={user.status === 'active' ? 'Bloquer' : 'Débloquer'}
                              >
                                {user.status === 'active' ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                              </button>

                              <button
                                onClick={() => {
                                  if (confirm(`Voulez-vous vraiment supprimer le compte de ${user.name} ?`)) {
                                    onDeleteUser(user.id);
                                    displayMessage("✓ L'utilisateur a été supprimé.");
                                  }
                                }}
                                className="p-1.5 border border-rose-500/10 hover:bg-rose-500/10 hover:border-rose-500/30 rounded-lg text-rose-400 cursor-pointer"
                                title="Supprimer définitivement"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN SEC: Deposit validation & Proof Review */}
      {activeAdminSec === 'deposits' && (
        <div className="space-y-4 animate-fadeIn">
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-450">File d'attente des Dépôts</h3>

          <div className={`border rounded-2xl overflow-hidden ${theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-850 bg-slate-900/50 text-slate-400 font-extrabold uppercase tracking-widest text-[9px]">
                    <th className="py-3 px-4">Utilisateur</th>
                    <th className="py-3 px-4">Montant (FCFA)</th>
                    <th className="py-3 px-4">Preuve image</th>
                    <th className="py-3 px-4">Notes</th>
                    <th className="py-3 px-4">Date dépôt</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/10 text-slate-100">
                  {allDeposits.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-10 font-bold text-slate-500">Aucun dépôt dans l'historique administratif.</td>
                    </tr>
                  ) : (
                    allDeposits.map((dep) => (
                      <tr key={dep.id} className="hover:bg-slate-800/20">
                        <td className="py-3 px-4">
                          <span className="font-extrabold text-white block">{dep.userName}</span>
                          <span className="text-[10px] text-slate-500 font-semibold">{dep.userPhone}</span>
                          <span className="block text-[8px] uppercase font-bold tracking-widest text-indigo-400">Réf : {dep.reference}</span>
                        </td>
                        <td className="py-3 px-4 font-mono font-extrabold text-emerald-400">
                          {dep.amount.toLocaleString()} F
                        </td>
                        <td className="py-3 px-4">
                          {dep.proofImage ? (
                            <button
                              onClick={() => setSelectedProofImage(dep.proofImage!)}
                              className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer hover:bg-emerald-500/25 transition-colors"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>Examiner preuve</span>
                            </button>
                          ) : (
                            <span className="text-[10px] text-slate-500 font-semibold italic">Absente</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-400 text-[11px] max-w-[150px] truncate" title={dep.notes}>
                          {dep.notes || '-'}
                        </td>
                        <td className="py-3 px-4 text-slate-450 text-[10px]">
                          {new Date(dep.createdAt).toLocaleDateString()} - {new Date(dep.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex justify-center gap-1.5">
                            {dep.status === 'pending' ? (
                              <>
                                <button
                                  onClick={() => {
                                    onValidateDeposit(dep.id, 'approved');
                                    displayMessage(`✓ Dépôt de ${dep.amount} FCFA validé.`);
                                  }}
                                  className="p-1 px-2.5 bg-emerald-500 text-black font-extrabold text-xs rounded-xl hover:bg-emerald-600 cursor-pointer flex items-center gap-1 shadow-md shadow-emerald-500/5"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Valider</span>
                                </button>
                                <button
                                  onClick={() => {
                                    onValidateDeposit(dep.id, 'rejected');
                                    displayMessage(`✓ Dépôt de ${dep.amount} FCFA refusé.`);
                                  }}
                                  className="p-1 px-2.5 bg-rose-500 text-white font-extrabold text-xs rounded-xl hover:bg-rose-600 cursor-pointer flex items-center gap-1"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  <span>Refuser</span>
                                </button>
                              </>
                            ) : (
                              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                                dep.status === 'approved' ? 'bg-emerald-500/10 text-emerald-450' : 'bg-rose-500/10 text-rose-455'
                              }`}>
                                {dep.status === 'approved' ? 'Approuvé' : 'Rejeté'}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* PROOF POPUP MODAL */}
          <AnimatePresence>
            {selectedProofImage && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              >
                <div className="relative max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-5 shadow-2xl">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-extrabold text-white text-sm">Preuve de Paiement Mobile Money</h4>
                    <button 
                      onClick={() => setSelectedProofImage(null)}
                      className="p-1.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="border border-slate-800 bg-slate-950 rounded-2xl p-2 max-h-[450px] overflow-auto flex justify-center">
                    <img 
                      src={selectedProofImage} 
                      alt="Preuve grand format" 
                      className="rounded-lg object-contain max-h-[400px]" 
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <p className="text-[10px] text-slate-500 text-center mt-3 font-semibold">Examinez attentivement le numéro de référence et l'Expéditeur.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* ADMIN SEC: Withdrawal validation queue */}
      {activeAdminSec === 'withdrawals' && (
        <div className="space-y-4 animate-fadeIn">
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-450">File d'attente des Retraits</h3>

          <div className={`border rounded-2xl overflow-hidden ${theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-850 bg-slate-900/50 text-slate-400 font-extrabold uppercase tracking-widest text-[9px]">
                    <th className="py-3 px-4">Utilisateur</th>
                    <th className="py-3 px-4">Montant demandé</th>
                    <th className="py-3 px-4">Destinataire / Opérateur</th>
                    <th className="py-3 px-4">Date de demande</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/10 text-slate-100">
                  {allWithdrawals.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-10 font-bold text-slate-500">Aucun retrait dans l'historique administratif.</td>
                    </tr>
                  ) : (
                    allWithdrawals.map((wth) => (
                      <tr key={wth.id} className="hover:bg-slate-800/20">
                        <td className="py-3.5 px-4 font-bold text-white">
                          <span>{wth.userName}</span>
                          <span className="block text-[8px] uppercase tracking-widest text-rose-400">Réf : {wth.reference}</span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-extrabold text-rose-450">
                          {wth.amount.toLocaleString()} F
                        </td>
                        <td className="py-3.5 px-4 font-semibold">
                          <div className="text-white">Numéro : {wth.phone}</div>
                          <div className="text-[10px] text-slate-500 font-bold uppercase">Réseau : {wth.provider}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-450 text-[10px]">
                          {new Date(wth.createdAt).toLocaleDateString()} - {new Date(wth.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex justify-center gap-1.5">
                            {wth.status === 'pending' ? (
                              <>
                                <button
                                  onClick={() => {
                                    onValidateWithdrawal(wth.id, 'approved');
                                    displayMessage(`✓ Virement de retrait de ${wth.amount} FCFA vers ${wth.phone} approuvé.`);
                                  }}
                                  className="p-1 px-2.5 bg-emerald-500 text-black font-extrabold text-xs rounded-xl hover:bg-emerald-600 cursor-pointer flex items-center gap-1"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Transfert Effectué</span>
                                </button>
                                <button
                                  onClick={() => {
                                    onValidateWithdrawal(wth.id, 'rejected');
                                    displayMessage(`✓ Retrait de ${wth.amount} FCFA refusé et remboursé.`);
                                  }}
                                  className="p-1 px-2.5 bg-rose-500 text-white font-extrabold text-xs rounded-xl hover:bg-rose-600 cursor-pointer flex items-center gap-1"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  <span>Refuser</span>
                                </button>
                              </>
                            ) : (
                              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                                wth.status === 'approved' ? 'bg-emerald-500/10 text-emerald-450' : 'bg-rose-500/10 text-rose-455'
                              }`}>
                                {wth.status === 'approved' ? 'Payé' : 'Rejeté/Remboursé'}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN SEC: Product Catalog management */}
      {activeAdminSec === 'products' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="flex justify-between items-center bg-slate-900/10 p-3 rounded-2xl border border-slate-800">
            <div>
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400">Inventaire des Offres d'Investissement</h3>
              <p className="text-[10px] text-slate-550">Contrôle direct de l'offre des packs de location d'actifs matériels.</p>
            </div>
            
            <button
              onClick={() => {
                setIsEditingProduct(null);
                setProdName('');
                setProdPrice('');
                setProdDailyReturn('');
                setProdDuration('');
                setProdBonus('');
                setProdLimit('');
                setProdIsActive(true);
                setShowProductForm(!showProductForm);
              }}
              className="py-2 px-3 bg-rose-550 hover:bg-rose-600 text-white font-extrabold text-xs rounded-xl flex items-center gap-1 cursor-pointer select-none"
            >
              <Plus className="h-4 w-4" />
              <span>{showProductForm ? "Fermer Formulaire" : "Ajouter un Produit"}</span>
            </button>
          </div>

          {/* Form to Add or Edit */}
          {showProductForm && (
            <motion.form 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleProductSubmit}
              className="p-5 rounded-2xl border border-slate-800 bg-[#1e293b]/60 space-y-4 max-w-2xl mx-auto"
            >
              <h4 className="font-extrabold text-xs uppercase tracking-widest text-rose-500">
                {isEditingProduct ? `Modifier l'offre: ${isEditingProduct.name}` : "Nouveau Pack de Matériel d'Investissement"}
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Nom de l'Equipement</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Serveur Cloud V150"
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-905 border border-slate-800 text-xs rounded-xl text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-bold">Preset d'icône d'énergie</label>
                  <select
                    value={prodIconPreset}
                    onChange={(e) => setProdIconPreset(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs rounded-xl text-white outline-none"
                  >
                    <option value="solar_panel">Énergie Solaire</option>
                    <option value="smart_farm">Agiculture Smart / Tech</option>
                    <option value="cloud_server">Serveurs Cloud</option>
                    <option value="biomass">Centrale Biomasse</option>
                    <option value="gold_mine">Mine d'Or</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Prix d'achat (FCFA)</label>
                  <input
                    type="number"
                    required
                    placeholder="Ex: 10000"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs rounded-xl text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Gains journaliers (FCFA)</label>
                  <input
                    type="number"
                    required
                    placeholder="Ex: 1500"
                    value={prodDailyReturn}
                    onChange={(e) => setProdDailyReturn(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs rounded-xl text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Durée de vie (Jours)</label>
                  <input
                    type="number"
                    required
                    placeholder="Ex: 15"
                    value={prodDuration}
                    onChange={(e) => setProdDuration(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs rounded-xl text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Bonus d'achat (FCFA)</label>
                  <input
                    type="number"
                    placeholder="Ex: 1000"
                    value={prodBonus}
                    onChange={(e) => setProdBonus(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs rounded-xl text-white outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Limite d'achat par utilisateur</label>
                  <input
                    type="number"
                    placeholder="Ex: 3"
                    value={prodLimit}
                    onChange={(e) => setProdLimit(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs rounded-xl text-white outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 pt-4">
                  <input
                    type="checkbox"
                    id="is_active_check"
                    checked={prodIsActive}
                    onChange={(e) => setProdIsActive(e.target.checked)}
                    className="h-4 w-4 bg-slate-900 rounded border-slate-800 text-rose-500 text-xs cursor-pointer focus:ring-0"
                  />
                  <label htmlFor="is_active_check" className="text-[11px] font-bold text-slate-350 cursor-pointer uppercase">Activer cette offre directement</label>
                </div>

              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-end gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="px-3 py-2 bg-slate-800 text-slate-300 rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-black rounded-xl hover:bg-emerald-600 cursor-pointer"
                >
                  {isEditingProduct ? "Mettre à jour" : "Sauvegarder produit"}
                </button>
              </div>
            </motion.form>
          )}

          {/* Grid list of admin products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fadeIn">
            {allProducts.map((prod) => (
              <div 
                key={prod.id}
                className={`p-5 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'}`}
              >
                <div className="flex justify-between items-start gap-1 pb-2 border-b border-slate-805/30">
                  <div>
                    <h4 className="font-extrabold text-sm block truncate max-w-[150px]">{prod.name}</h4>
                    <span className="text-[9px] uppercase font-bold text-indigo-400">Réf : {prod.id}</span>
                  </div>
                  
                  {/* Active toggle */}
                  <span className={`px-2 py-0.5 rounded text-[8px] uppercase font-bold tracking-widest leading-none ${
                    prod.isActive ? 'bg-emerald-505/20 text-emerald-400' : 'bg-rose-500/20 text-rose-450'
                  }`}>
                    {prod.isActive ? "Actif" : "Inactif"}
                  </span>
                </div>

                <div className="space-y-1.5 py-3.5 font-semibold text-xs text-slate-400">
                  <p>Prix d'achat : <strong className="text-white">{(prod.price).toLocaleString()} F</strong></p>
                  <p>Droit de payout : <strong className="text-emerald-400">+{prod.dailyReturn.toLocaleString()} F / j</strong></p>
                  <p>Durée de vie : <strong className="text-white">{prod.durationDays} Jours</strong></p>
                  <p>Bonus parraine / achat : <strong className="text-amber-400">{prod.bonus.toLocaleString()} F</strong></p>
                  <p>Limite max d'achat : <strong className="text-white">{prod.purchaseLimit} packs</strong></p>
                </div>

                <div className="flex gap-2 border-t border-slate-805/35 pt-3 text-[11px] font-bold leading-none">
                  <button
                    onClick={() => handleEditProductClick(prod)}
                    className="flex-1 py-2 text-center bg-slate-800 hover:bg-slate-705 text-slate-300 border border-slate-700/55 rounded-xl cursor-pointer"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Voulez-vous supprimer définitivement l'offre "${prod.name}" ?`)) {
                        onDeleteProduct(prod.id);
                        displayMessage(`✓ Le produit "${prod.name}" a été supprimé !`);
                      }
                    }}
                    className="py-2 px-3 text-center bg-transparent border border-rose-500/10 text-rose-400 rounded-xl hover:bg-rose-500/10 cursor-pointer"
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
