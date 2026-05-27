/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, 
  Menu, 
  X, 
  User as UserIcon, 
  LogOut, 
  Wallet, 
  ShieldAlert, 
  Sun, 
  Moon,
  RefreshCw,
  TrendingUp,
  Inbox
} from 'lucide-react';
import { User, Notification } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentUser: User;
  onLogout: () => void;
  onSwitchUser: (userId: string) => void;
  allUsers: User[];
  notifications: Notification[];
  onMarkNotificationRead: (id: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({
  currentUser,
  onLogout,
  onSwitchUser,
  allUsers,
  notifications,
  onMarkNotificationRead,
  theme,
  toggleTheme,
  activeTab,
  setActiveTab
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAccountSwitcher, setShowAccountSwitcher] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (id: string) => {
    onMarkNotificationRead(id);
  };

  const menuItems = currentUser.role === 'admin' 
    ? [
        { id: 'admin_dashboard', label: 'Dashboard Admin' },
        { id: 'admin_users', label: 'Gestion Utilisateurs' },
        { id: 'admin_deposits', label: 'Gestion Dépôts' },
        { id: 'admin_withdrawals', label: 'Gestion Retraits' },
        { id: 'admin_products', label: 'Gestion Produits' },
      ]
    : [
        { id: 'dashboard', label: 'Tableau de bord' },
        { id: 'invest', label: 'Investissement' },
        { id: 'deposit', label: 'Dépôts' },
        { id: 'withdraw', label: 'Retraits' },
        { id: 'referral', label: 'Parrainage' },
        { id: 'profile', label: 'Profil' },
      ];

  return (
    <nav className={`sticky top-0 z-40 border-b transition-all duration-300 ${
      theme === 'dark' 
        ? 'bg-[#0f172a]/95 border-slate-800 text-slate-100 backdrop-blur-md' 
        : 'bg-white/95 border-slate-200 text-slate-800 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab(currentUser.role === 'admin' ? 'admin_dashboard' : 'dashboard')}>
            <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-md shadow-emerald-500/10">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
                Veloce Invest
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-emerald-500 font-bold leading-none">
                Fintech Active
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeTab === item.id
                    ? theme === 'dark'
                      ? 'bg-slate-800 text-emerald-400 shadow-sm'
                      : 'bg-slate-100 text-emerald-600 shadow-sm'
                    : theme === 'dark'
                      ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Toolbar Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Simulation/Account Switcher Badge */}
            <div className="relative">
              <button
                type="button"
                id="account_switch_btn"
                onClick={() => setShowAccountSwitcher(!showAccountSwitcher)}
                className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer animate-pulse ${
                  currentUser.role === 'admin'
                    ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20'
                    : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                }`}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Tester :</span>
                <span className="font-bold underline">{currentUser.role === 'admin' ? 'Admin' : 'Utilisateur'}</span>
              </button>

              <AnimatePresence>
                {showAccountSwitcher && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute right-0 mt-2 w-56 rounded-xl shadow-xl border overflow-hidden z-50 ${
                      theme === 'dark' ? 'bg-slate-900 border-slate-800 shadow-black/80' : 'bg-white border-slate-200 shadow-slate-200/50'
                    }`}
                  >
                    <div className={`p-3 border-b text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
                      Simuler un autre Compte
                    </div>
                    <div className="p-1">
                      {allUsers.map((user) => (
                        <button
                          key={user.id}
                          onClick={() => {
                            onSwitchUser(user.id);
                            setShowAccountSwitcher(false);
                          }}
                          className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                            currentUser.id === user.id
                              ? theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'
                              : theme === 'dark' ? 'hover:bg-slate-800/40 text-slate-400' : 'hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <div>
                            <div className="font-bold">{user.name}</div>
                            <div className="text-[10px] text-slate-500">{user.email}</div>
                          </div>
                          <span className={`px-1.5 py-0.5 rounded text-[9px] uppercase font-black tracking-widest ${
                            user.role === 'admin' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            {user.role}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Balance for User */}
            {currentUser.role === 'user' && (
              <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${
                theme === 'dark' ? 'bg-slate-800/40 border-slate-800 text-slate-300' : 'bg-emerald-50/50 border-emerald-100 text-emerald-800'
              }`}>
                <Wallet className="h-4 w-4 text-emerald-500" />
                <span>Solde:</span>
                <span className="font-bold text-emerald-500">{(currentUser.balance).toLocaleString()} F</span>
              </div>
            )}

            {/* Light/Dark mode */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                theme === 'dark' ? 'hover:bg-slate-800 text-amber-400' : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                id="notif_bell_btn"
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 rounded-xl transition-all relative cursor-pointer ${
                  theme === 'dark' ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-black text-white ring-2 ring-transparent">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl shadow-2xl border overflow-hidden z-50 ${
                      theme === 'dark' ? 'bg-slate-900 border-slate-800 shadow-black' : 'bg-white border-slate-200 shadow-slate-200/80'
                    }`}
                  >
                    <div className={`p-4 border-b flex justify-between items-center ${theme === 'dark' ? 'border-slate-800' : 'border-slate-100'}`}>
                      <h3 className="font-bold text-sm tracking-tight">Notifications</h3>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                        {unreadCount} Non lues
                      </span>
                    </div>

                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
                      {notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center">
                          <Inbox className="h-8 w-8 text-slate-500 mb-2" />
                          <p className="text-xs text-slate-400 font-medium">Aucune notification pour le moment.</p>
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div 
                            key={notif.id}
                            onClick={() => handleNotificationClick(notif.id)}
                            className={`p-4 text-left transition-colors cursor-pointer ${
                              !notif.read 
                                ? theme === 'dark' ? 'bg-emerald-500/5' : 'bg-emerald-50/30' 
                                : ''
                            } hover:bg-slate-800/10`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span className={`mt-1 flex h-2 w-2 shrink-0 rounded-full ${
                                !notif.read ? 'bg-emerald-400 animate-pulse' : 'bg-transparent'
                              }`} />
                              <div className="flex-1">
                                <div className="flex justify-between items-start gap-1">
                                  <h4 className={`text-xs font-bold leading-tight ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>{notif.title}</h4>
                                  <span className="text-[9px] text-slate-500 whitespace-nowrap">
                                    {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{notif.message}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Logout button */}
            <button
              onClick={onLogout}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                theme === 'dark' ? 'hover:bg-slate-800 text-rose-400' : 'hover:bg-slate-100 text-rose-500'
              }`}
              title="Déconnexion"
            >
              <LogOut className="h-5 w-5" />
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-xl transition-colors cursor-pointer ${
                theme === 'dark' ? 'hover:bg-slate-800 text-slate-100' : 'hover:bg-slate-100 text-slate-850'
              }`}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden overflow-hidden border-t ${
              theme === 'dark' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    activeTab === item.id
                      ? theme === 'dark' ? 'bg-slate-800 text-emerald-400' : 'bg-slate-100 text-emerald-600'
                      : theme === 'dark' ? 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
