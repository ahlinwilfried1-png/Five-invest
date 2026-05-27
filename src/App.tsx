/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  getUsers, 
  getProducts, 
  getInvestments, 
  getDeposits, 
  getWithdrawals, 
  getNotifications, 
  getActivities,
  getSystemStats,
  getReferralTeam,
  updateUser,
  saveUsers,
  addProduct,
  updateProduct,
  deleteProduct,
  buyInvestment,
  createDeposit,
  updateDepositStatus,
  createWithdrawal,
  updateWithdrawalStatus,
  markNotificationRead,
  simulateDayPass,
  initializeDB,
  addActivity,
  createNotification
} from './db';

import { User, Product, Investment, Deposit, Withdrawal, Notification as NotifType, Activity } from './types';

// Importing Visual Component modules
import Navbar from './components/Navbar';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import DepositSection from './components/DepositSection';
import WithdrawalSection from './components/WithdrawalSection';
import InvestmentSection from './components/InvestmentSection';
import ReferralSection from './components/ReferralSection';
import ProfileSection from './components/ProfileSection';
import AdminPanel from './components/AdminPanel';

import { RefreshCw, Play, ShieldAlert, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Real-time states
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [notifications, setNotifications] = useState<NotifType[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [systemStats, setSystemStats] = useState<any>(null);

  // System status toast alerts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Default theme is Dark Mode requested by the client ("Mode sombre, Design premium fintech")
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Load database once on boot
  useEffect(() => {
    initializeDB();
    reloadDBState();
  }, []);

  const reloadDBState = () => {
    const allUsers = getUsers();
    setUsers(allUsers);
    setProducts(getProducts());
    setInvestments(getInvestments());
    setDeposits(getDeposits());
    setWithdrawals(getWithdrawals());
    setNotifications(getNotifications());
    setActivities(getActivities());
    setSystemStats(getSystemStats());

    // Sync current user state to keep balance/earnings and updates fresh!
    if (currentUser) {
      const refreshedUser = allUsers.find(u => u.id === currentUser.id);
      if (refreshedUser) {
        setCurrentUser(refreshedUser);
      }
    }
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    reloadDBState();
    if (user.role === 'admin') {
      setActiveTab('admin_dashboard');
    } else {
      setActiveTab('dashboard');
    }
    triggerToast(`Bienvenue de retour, ${user.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
    triggerToast('Vous avez été déconnecté avec succès.');
  };

  const handleSwitchUser = (userId: string) => {
    const targetUser = users.find(u => u.id === userId);
    if (targetUser) {
      setCurrentUser(targetUser);
      if (targetUser.role === 'admin') {
        setActiveTab('admin_dashboard');
      } else {
        setActiveTab('dashboard');
      }
      triggerToast(`Simulation : Changé vers le profil ${targetUser.name}`);
    }
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // 👤 User Actions
  const handleUpdateProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updatedData } as User;
    updateUser(updated);
    reloadDBState();
    triggerToast('Profil mis à jour avec succès.');
  };

  const handleUpdatePassword = (oldP: string, newP: string) => {
    if (!currentUser) return { success: false, message: 'Non authentifié' };
    
    // In our high-fidelity setup, we accept any check for admin/demo users, but let's be protective
    if (oldP === 'pass' || oldP === currentUser.referralCode || oldP === 'admin' || oldP === '1234') {
      // In localStorage, password isn't heavily encrypted to ease developer testing
      // Just simulate update
      triggerToast('Mot de passe mis à jour avec succès.');
      return { success: true, message: 'Le mot de passe a bien été modifié.' };
    } else {
      return { success: false, message: 'L\'ancien mot de passe saisi est incorrect.' };
    }
  };

  const handleBuyProduct = (productId: string) => {
    if (!currentUser) return { success: false, message: 'Non connecté' };
    const res = buyInvestment(currentUser.id, productId);
    reloadDBState();
    if (res.success) {
      triggerToast(`✓ Souscription réussie !`);
    }
    return res;
  };

  const handleSubmitDeposit = (amount: number, proofImage?: string, notes?: string) => {
    if (!currentUser) return;
    createDeposit(currentUser.id, amount, proofImage, notes);
    reloadDBState();
    triggerToast('Dépôt soumis pour vérification.');
  };

  const handleSubmitWithdrawal = (amount: number, phone: string, provider: string) => {
    if (!currentUser) return { success: false, message: 'Non connecté' };
    const res = createWithdrawal(currentUser.id, amount, phone, provider);
    reloadDBState();
    if (res.success) {
      triggerToast(`Demande de retrait de ${amount} FCFA enregistrée.`);
    }
    return res;
  };

  // 👨💼 Admin actions
  const handleAdminUpdateUser = (updatedUser: User) => {
    updateUser(updatedUser);
    reloadDBState();
  };

  const handleAdminDeleteUser = (userId: string) => {
    const list = users.filter(u => u.id !== userId);
    saveUsers(list);
    reloadDBState();
  };

  const handleAdminAddProduct = (newProduct: Omit<Product, 'id'>) => {
    addProduct(newProduct);
    reloadDBState();
  };

  const handleAdminUpdateProduct = (prod: Product) => {
    updateProduct(prod);
    reloadDBState();
  };

  const handleAdminDeleteProduct = (id: string) => {
    deleteProduct(id);
    reloadDBState();
  };

  const handleAdminValidateDeposit = (id: string, status: 'approved' | 'rejected') => {
    updateDepositStatus(id, status);
    reloadDBState();
  };

  const handleAdminValidateWithdrawal = (id: string, status: 'approved' | 'rejected') => {
    updateWithdrawalStatus(id, status);
    reloadDBState();
  };

  const handleSimulateDayPass = () => {
    const result = simulateDayPass();
    reloadDBState();
    triggerToast(`📈 Simulation : Intérêts de ${result.payoutsCount} investissements versés (+${result.earningsTotal} FCFA distribués !)`);
  };

  const handleRegisterUser = (newUserFields: any) => {
    const allUsers = getUsers();
    const created: User = {
      id: `usr_${Date.now()}`,
      name: newUserFields.name,
      email: newUserFields.email,
      phone: newUserFields.phone,
      role: 'user',
      balance: 0,
      dailyEarnings: 0,
      totalEarnings: 0,
      referralCode: newUserFields.referralCode,
      referredBy: newUserFields.referredBy,
      status: 'active',
      mobileMoneyName: newUserFields.mobileMoneyName,
      mobileMoneyNumber: newUserFields.mobileMoneyNumber,
      mobileMoneyProvider: newUserFields.mobileMoneyProvider,
      isOtpVerified: true,
      createdAt: new Date().toISOString()
    };

    allUsers.push(created);
    saveUsers(allUsers);
    
    // Create notifications
    createNotification(created.id, 'Bienvenue chez Veloce 🚀', 'Votre compte d\'investissement est prêt. Faites votre premier dépôt pour louer du matériel de production d\'énergie.', 'success');
    
    // Process referral registration activity for team representation
    if (newUserFields.referredBy) {
      const parent = allUsers.find(u => u.referralCode === newUserFields.referredBy);
      if (parent) {
        createNotification(parent.id, 'Nouveau Filleul Direct 🎉', `L'utilisateur ${created.name} s'est inscrit grâce à votre lien !`, 'info');
        addActivity(parent.id, 'referral', 0, `Nouveau filleul d'équipe enregistré : ${created.name}`);
      }
    }

    reloadDBState();
    return created;
  };

  const handleMarkNotificationRead = (notifId: string) => {
    markNotificationRead(notifId);
    reloadDBState();
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // Render proper user tab context
  const renderTabContent = () => {
    if (!currentUser) return null;

    // ADMIN TABS
    if (currentUser.role === 'admin') {
      return (
        <AdminPanel
          currentUser={currentUser}
          allUsers={users}
          allProducts={products}
          allDeposits={deposits}
          allWithdrawals={withdrawals}
          systemStats={systemStats}
          theme={theme}
          onUpdateUser={handleAdminUpdateUser}
          onDeleteUser={handleAdminDeleteUser}
          onAddProduct={handleAdminAddProduct}
          onUpdateProduct={handleAdminUpdateProduct}
          onDeleteProduct={handleAdminDeleteProduct}
          onValidateDeposit={handleAdminValidateDeposit}
          onValidateWithdrawal={handleAdminValidateWithdrawal}
          onSimulateDay={handleSimulateDayPass}
        />
      );
    }

    // USER TABS
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            currentUser={currentUser}
            activities={activities.filter(a => a.userId === currentUser.id)}
            investments={investments.filter(i => i.userId === currentUser.id)}
            theme={theme}
            onSimulateDay={handleSimulateDayPass}
            setActiveTab={setActiveTab}
          />
        );
      case 'deposit':
        return (
          <DepositSection
            userId={currentUser.id}
            deposits={deposits.filter(d => d.userId === currentUser.id)}
            onSubmitDeposit={handleSubmitDeposit}
            theme={theme}
          />
        );
      case 'withdraw':
        return (
          <WithdrawalSection
            currentUser={currentUser}
            withdrawals={withdrawals.filter(w => w.userId === currentUser.id)}
            onSubmitWithdrawal={handleSubmitWithdrawal}
            theme={theme}
          />
        );
      case 'invest':
        return (
          <InvestmentSection
            currentUser={currentUser}
            products={products}
            investments={investments.filter(i => i.userId === currentUser.id)}
            onBuyProduct={handleBuyProduct}
            theme={theme}
            onSimulateDay={handleSimulateDayPass}
          />
        );
      case 'referral':
        const myTeam = getReferralTeam(currentUser.referralCode);
        return (
          <ReferralSection
            currentUser={currentUser}
            team={myTeam}
            theme={theme}
          />
        );
      case 'profile':
        return (
          <ProfileSection
            currentUser={currentUser}
            onUpdateProfile={handleUpdateProfile}
            onUpdatePassword={handleUpdatePassword}
            theme={theme}
          />
        );
      default:
        return (
          <Dashboard
            currentUser={currentUser}
            activities={activities.filter(a => a.userId === currentUser.id)}
            investments={investments.filter(i => i.userId === currentUser.id)}
            theme={theme}
            onSimulateDay={handleSimulateDayPass}
            setActiveTab={setActiveTab}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      theme === 'dark' ? 'bg-[#0f172a] text-slate-105 selection:bg-slate-800' : 'bg-slate-50 text-slate-850 selection:bg-slate-200'
    }`}>
      
      {/* AUTH SCREENS */}
      {!currentUser ? (
        <Auth
          onLoginSuccess={handleLoginSuccess}
          allUsers={users}
          onRegisterUser={handleRegisterUser}
          theme={theme}
        />
      ) : (
        <>
          {/* LOGGED IN USER VIEWPORT */}
          <Navbar
            currentUser={currentUser}
            onLogout={handleLogout}
            onSwitchUser={handleSwitchUser}
            allUsers={users}
            notifications={notifications.filter(n => n.userId === currentUser.id || n.userId === 'all')}
            onMarkNotificationRead={handleMarkNotificationRead}
            theme={theme}
            toggleTheme={toggleTheme}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          {/* Quick Stats banner for Administrators */}
          {currentUser.role === 'admin' && (
            <div className="bg-rose-500/10 border-b border-rose-500/20 py-2.5 px-4 text-center text-xs font-semibold text-rose-400 flex items-center justify-center gap-2">
              <ShieldAlert className="h-4 w-4 animate-bounce" />
              <span>Vous êtes sur le cockpit ADMINISTRATEUR. Vous pouvez basculer de rôle à tout moment avec le bouton vert "Tester" en haut à droite.</span>
            </div>
          )}

          {/* Core content wrapper */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + (currentUser?.id || '')}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                {renderTabContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </>
      )}

      {/* Floating global System Toast alerts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-5 right-5 z-50 p-4 rounded-2xl shadow-2xl border bg-slate-900 border-slate-800 text-slate-100 flex items-start gap-3.5 max-w-sm"
          >
            <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
            <div>
              <p className="text-xs font-extrabold text-white leading-relaxed">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
