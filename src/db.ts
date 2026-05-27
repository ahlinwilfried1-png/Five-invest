/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  User, 
  Product, 
  Investment, 
  Deposit, 
  Withdrawal, 
  Notification, 
  Activity,
  TeamMember,
  SystemStats
} from './types';

// Let's create default products
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Pack Énergie Solaire S1',
    price: 5000,
    dailyReturn: 500,
    durationDays: 15,
    bonus: 500,
    purchaseLimit: 3,
    image: 'solar_panel',
    isActive: true
  },
  {
    id: 'prod_2',
    name: 'Pack Agri-Tech Smart',
    price: 15000,
    dailyReturn: 1650,
    durationDays: 15,
    bonus: 1500,
    purchaseLimit: 3,
    image: 'smart_farm',
    isActive: true
  },
  {
    id: 'prod_3',
    name: 'Serveur Cloud Vitesse',
    price: 30000,
    dailyReturn: 3600,
    durationDays: 15,
    bonus: 3500,
    purchaseLimit: 2,
    image: 'cloud_server',
    isActive: true
  },
  {
    id: 'prod_4',
    name: 'Centrale Biomasse B4',
    price: 75000,
    dailyReturn: 9750,
    durationDays: 20,
    bonus: 10000,
    purchaseLimit: 2,
    image: 'biomass',
    isActive: true
  },
  {
    id: 'prod_5',
    name: 'Pack Mine d\'Or M10',
    price: 150000,
    dailyReturn: 21000,
    durationDays: 25,
    bonus: 25000,
    purchaseLimit: 1,
    image: 'gold_mine',
    isActive: true
  }
];

// Seed initial users
const DEFAULT_USERS: User[] = [
  {
    id: 'usr_admin',
    name: 'Admin Veloce',
    email: 'admin@veloce.com',
    phone: '+225 01 02 03 04 05',
    role: 'admin',
    balance: 1450000,
    dailyEarnings: 0,
    totalEarnings: 0,
    referralCode: 'VELOCE10',
    status: 'active',
    isOtpVerified: true,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'usr_demo',
    name: 'Wilfried Ahlin',
    email: 'ahlinwilfried1@gmail.com',
    phone: '+225 07 48 99 22 11',
    role: 'user',
    balance: 24500,
    dailyEarnings: 2150,
    totalEarnings: 15300,
    referralCode: 'AHLINW22',
    referredBy: 'VELOCE10',
    status: 'active',
    mobileMoneyName: 'Wilfried Ahlin',
    mobileMoneyNumber: '0748992211',
    mobileMoneyProvider: 'MTN',
    isOtpVerified: true,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'usr_referral1',
    name: 'Koffi Arsène',
    email: 'koffi@example.com',
    phone: '+225 05 11 22 33 44',
    role: 'user',
    balance: 7500,
    dailyEarnings: 500,
    totalEarnings: 3500,
    referralCode: 'ARSENK89',
    referredBy: 'AHLINW22',
    status: 'active',
    isOtpVerified: true,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'usr_referral2',
    name: 'Bamba Salimata',
    email: 'bamba@example.com',
    phone: '+225 07 55 66 77 88',
    role: 'user',
    balance: 1200,
    dailyEarnings: 0,
    totalEarnings: 0,
    referralCode: 'BAMBAS92',
    referredBy: 'AHLINW22',
    status: 'active',
    isOtpVerified: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Pre-populate some investments
const DEFAULT_INVESTMENTS: Investment[] = [
  {
    id: 'inv_1',
    userId: 'usr_demo',
    productId: 'prod_1',
    productName: 'Pack Énergie Solaire S1',
    purchasePrice: 5000,
    dailyReturn: 500,
    durationDays: 15,
    daysElapsed: 6,
    earningsAccumulated: 3000,
    lastPayoutDate: new Date().toISOString(),
    status: 'active',
    purchaseDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'inv_2',
    userId: 'usr_demo',
    productId: 'prod_2',
    productName: 'Pack Agri-Tech Smart',
    purchasePrice: 15000,
    dailyReturn: 1650,
    durationDays: 15,
    daysElapsed: 3,
    earningsAccumulated: 4950,
    lastPayoutDate: new Date().toISOString(),
    status: 'active',
    purchaseDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Pre-populate some deposits
const DEFAULT_DEPOSITS: Deposit[] = [
  {
    id: 'dep_1',
    userId: 'usr_demo',
    userName: 'Wilfried Ahlin',
    userPhone: '+225 07 48 99 22 11',
    amount: 10000,
    status: 'approved',
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    reference: 'DEP-879812',
    notes: 'Achat de pack'
  },
  {
    id: 'dep_2',
    userId: 'usr_demo',
    userName: 'Wilfried Ahlin',
    userPhone: '+225 07 48 99 22 11',
    amount: 15000,
    status: 'approved',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    reference: 'DEP-981242',
    notes: 'Recharge solde'
  },
  {
    id: 'dep_3',
    userId: 'usr_demo',
    userName: 'Wilfried Ahlin',
    userPhone: '+225 07 48 99 22 11',
    amount: 20000,
    status: 'pending',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    reference: 'DEP-102941',
    notes: 'Dépôt Wave vérification en cours'
  }
];

// Pre-populate some withdrawals
const DEFAULT_WITHDRAWALS: Withdrawal[] = [
  {
    id: 'wth_1',
    userId: 'usr_demo',
    userName: 'Wilfried Ahlin',
    amount: 5000,
    phone: '0748992211',
    provider: 'MTN',
    status: 'approved',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    reference: 'WTH-665123'
  },
  {
    id: 'wth_2',
    userId: 'usr_demo',
    userName: 'Wilfried Ahlin',
    amount: 7000,
    phone: '0748992211',
    provider: 'MTN',
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    reference: 'WTH-771928'
  }
];

// Pre-populate notifications
const DEFAULT_NOTIFICATIONS: Notification[] = [
  {
    id: 'not_1',
    userId: 'usr_demo',
    title: 'Bienvenue sur Veloce',
    message: 'Votre compte a été créé avec succès. Sécurisez votre inscription grâce à votre portefeuille mobile money.',
    type: 'success',
    read: true,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'not_2',
    userId: 'usr_demo',
    title: 'Dépôt Approuvé',
    message: 'Votre dépôt de 15,000 FCFA avec la référence DEP-981242 a été validé.',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'not_3',
    userId: 'all',
    title: 'Bonus Parrainage Hackathon',
    message: 'Partagez votre lien d\'invitation et touchez 10% sur les dépôts de votre équipe de niveau 1 !',
    type: 'info',
    read: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Pre-populate activities
const DEFAULT_ACTIVITIES: Activity[] = [
  {
    id: 'act_1',
    userId: 'usr_demo',
    type: 'deposit',
    amount: 15000,
    description: 'Dépôt validé via MTN Mobile Money',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'act_2',
    userId: 'usr_demo',
    type: 'investment',
    amount: 15000,
    description: 'Achat de Pack Agri-Tech Smart',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'act_3',
    userId: 'usr_demo',
    type: 'payout',
    amount: 2150,
    description: 'Revenus quotidiens d\'investissements versés',
    createdAt: new Date().toISOString()
  }
];

// DB Helper functions using localStorage
const keys = {
  users: 'vel_users',
  products: 'vel_products',
  investments: 'vel_investments',
  deposits: 'vel_deposits',
  withdrawals: 'vel_withdrawals',
  notifications: 'vel_notifications',
  activities: 'vel_activities',
};

export const initializeDB = (force = false) => {
  if (force || !localStorage.getItem(keys.users)) {
    localStorage.setItem(keys.users, JSON.stringify(DEFAULT_USERS));
    localStorage.setItem(keys.products, JSON.stringify(DEFAULT_PRODUCTS));
    localStorage.setItem(keys.investments, JSON.stringify(DEFAULT_INVESTMENTS));
    localStorage.setItem(keys.deposits, JSON.stringify(DEFAULT_DEPOSITS));
    localStorage.setItem(keys.withdrawals, JSON.stringify(DEFAULT_WITHDRAWALS));
    localStorage.setItem(keys.notifications, JSON.stringify(DEFAULT_NOTIFICATIONS));
    localStorage.setItem(keys.activities, JSON.stringify(DEFAULT_ACTIVITIES));
  }
};

// Users functions
export const getUsers = (): User[] => {
  initializeDB();
  return JSON.parse(localStorage.getItem(keys.users) || '[]');
};

export const saveUsers = (users: User[]): void => {
  localStorage.setItem(keys.users, JSON.stringify(users));
};

export const getUserById = (id: string): User | undefined => {
  return getUsers().find(u => u.id === id);
};

export const getUserByEmail = (email: string): User | undefined => {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
};

export const getUserByPhone = (phone: string): User | undefined => {
  const cleanPhone = phone.replace(/\s+/g, '');
  return getUsers().find(u => u.phone.replace(/\s+/g, '') === cleanPhone);
};

export const updateUser = (user: User): void => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === user.id);
  if (index !== -1) {
    users[index] = user;
    saveUsers(users);
  }
};

export const getProducts = (): Product[] => {
  initializeDB();
  return JSON.parse(localStorage.getItem(keys.products) || '[]').filter((p: any) => p !== null);
};

export const saveProducts = (products: Product[]): void => {
  localStorage.setItem(keys.products, JSON.stringify(products));
};

export const addProduct = (product: Omit<Product, 'id'>): Product => {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: `prod_${Date.now()}`
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
};

export const updateProduct = (product: Product): void => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === product.id);
  if (index !== -1) {
    products[index] = product;
    saveProducts(products);
  }
};

export const deleteProduct = (id: string): void => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  saveProducts(filtered);
};

// Investments
export const getInvestments = (): Investment[] => {
  initializeDB();
  return JSON.parse(localStorage.getItem(keys.investments) || '[]');
};

export const saveInvestments = (investments: Investment[]): void => {
  localStorage.setItem(keys.investments, JSON.stringify(investments));
};

export const getInvestmentsByUserId = (userId: string): Investment[] => {
  return getInvestments().filter(i => i.userId === userId);
};

export const buyInvestment = (userId: string, productId: string): { success: boolean; message: string; investment?: Investment } => {
  const users = getUsers();
  const products = getProducts();
  const investments = getInvestments();

  const user = users.find(u => u.id === userId);
  const product = products.find(p => p.id === productId);

  if (!user) return { success: false, message: 'Utilisateur non trouvé' };
  if (!product) return { success: false, message: 'Produit non trouvé' };
  if (!product.isActive) return { success: false, message: 'Ce produit est actuellement inactif' };

  // Check purchase limit
  const userPurchases = investments.filter(i => i.userId === userId && i.productId === productId && i.status === 'active');
  if (userPurchases.length >= product.purchaseLimit) {
    return { success: false, message: `Vous avez atteint la limite d'achat de ${product.purchaseLimit} pour ce produit.` };
  }

  // Check balance
  if (user.balance < product.price) {
    return { success: false, message: 'Solde insuffisant pour acheter ce produit. Veuillez effectuer un dépôt.' };
  }

  // Deduct balance and optionally handle referral bonus
  user.balance -= product.price;
  
  // Calculate new daily earnings for display
  const newInvestment: Investment = {
    id: `inv_${Date.now()}`,
    userId,
    productId,
    productName: product.name,
    purchasePrice: product.price,
    dailyReturn: product.dailyReturn,
    durationDays: product.durationDays,
    daysElapsed: 0,
    earningsAccumulated: 0,
    lastPayoutDate: new Date().toISOString(),
    status: 'active',
    purchaseDate: new Date().toISOString()
  };

  investments.push(newInvestment);
  saveInvestments(investments);

  // Add bonus if applicable
  if (product.bonus > 0) {
    user.balance += product.bonus;
    createNotification(userId, 'Bonus d\'achat', `Vous avez reçu un bonus d'achat de ${product.bonus} FCFA pour le produit ${product.name}!`, 'success');
    addActivity(userId, 'referral', product.bonus, `Bonus d'achat produit ${product.name}`);
  }

  // Recalculate user daily returns
  user.dailyEarnings = investments
    .filter(i => i.userId === userId && i.status === 'active')
    .reduce((sum, inv) => sum + inv.dailyReturn, 0);

  // Process referral commission for Sponsor (10% of purchase price)
  if (user.referredBy) {
    const sponsor = users.find(u => u.referralCode === user.referredBy);
    if (sponsor) {
      const commission = Math.round(product.price * 0.10); // 10%
      sponsor.balance += commission;
      sponsor.totalEarnings += commission;
      
      createNotification(sponsor.id, 'Commission de Parrainage', `Vous avez reçu une commission de ${commission} FCFA due à l'achat de ${product.name} par votre filleul ${user.name}.`, 'success');
      addActivity(sponsor.id, 'referral', commission, `Commission parrainage filleul ${user.name}`);
    }
  }

  saveUsers(users);
  
  addActivity(userId, 'investment', product.price, `Investissement dans ${product.name}`);
  createNotification(userId, 'Investissement Réussi', `Vous venez de souscrire au ${product.name} pour ${product.price} FCFA. Vos gains de ${product.dailyReturn} FCFA seront générés chaque jour.`, 'success');

  return { success: true, message: 'Investissement effectué avec succès!', investment: newInvestment };
};

// Deposits
export const getDeposits = (): Deposit[] => {
  initializeDB();
  return JSON.parse(localStorage.getItem(keys.deposits) || '[]');
};

export const saveDeposits = (deposits: Deposit[]): void => {
  localStorage.setItem(keys.deposits, JSON.stringify(deposits));
};

export const getDepositsByUserId = (userId: string): Deposit[] => {
  return getDeposits().filter(d => d.userId === userId);
};

export const createDeposit = (userId: string, amount: number, proofImage?: string, notes?: string): Deposit => {
  const users = getUsers();
  const deposits = getDeposits();
  const user = users.find(u => u.id === userId);

  const reference = `DEP-${Math.floor(100000 + Math.random() * 900000)}`;

  const newDeposit: Deposit = {
    id: `dep_${Date.now()}`,
    userId,
    userName: user?.name || 'Inconnu',
    userPhone: user?.phone || '',
    amount,
    proofImage,
    status: 'pending',
    createdAt: new Date().toISOString(),
    reference,
    notes
  };

  deposits.unshift(newDeposit);
  saveDeposits(deposits);

  createNotification(userId, 'Dépôt Soumis', `Votre demande de dépôt de ${amount} FCFA (${reference}) est en cours d'analyse par l'administration.`, 'info');
  
  // Also notify admins (simulated by creating a system notification for admins, which we show on the admin tab)
  createNotification('usr_admin', 'Nouveau Dépôt Soumis', `L'utilisateur ${user?.name || 'Inconnu'} a soumis un dépôt de ${amount} FCFA.`, 'alert');

  return newDeposit;
};

export const updateDepositStatus = (id: string, status: 'approved' | 'rejected'): { success: boolean; message: string } => {
  const deposits = getDeposits();
  const users = getUsers();

  const deposit = deposits.find(d => d.id === id);
  if (!deposit) return { success: false, message: 'Dépôt non trouvé' };

  if (deposit.status !== 'pending') {
    return { success: false, message: `Ce dépôt a déjà été ${deposit.status === 'approved' ? 'validé' : 'refusé'}` };
  }

  deposit.status = status;
  saveDeposits(deposits);

  const user = users.find(u => u.id === deposit.userId);
  if (user) {
    if (status === 'approved') {
      user.balance += deposit.amount;
      saveUsers(users);

      addActivity(user.id, 'deposit', deposit.amount, `Dépôt validé (${deposit.reference})`);
      createNotification(user.id, 'Dépôt Validé 🎉', `Bravo! Votre dépôt de ${deposit.amount} FCFA a été approuvé. Votre solde a été crédité.`, 'success');
    } else {
      createNotification(user.id, 'Dépôt Refusé ❌', `Votre dépôt de ${deposit.amount} FCFA (${deposit.reference}) a été rejeté par les administrateurs car la preuve de paiement est invalide. Veuillez réessayer.`, 'alert');
    }
  }

  return { success: true, message: `Dépôt ${status === 'approved' ? 'validé' : 'refusé'} avec succès!` };
};

// Withdrawals
export const getWithdrawals = (): Withdrawal[] => {
  initializeDB();
  return JSON.parse(localStorage.getItem(keys.withdrawals) || '[]');
};

export const saveWithdrawals = (withdrawals: Withdrawal[]): void => {
  localStorage.setItem(keys.withdrawals, JSON.stringify(withdrawals));
};

export const getWithdrawalsByUserId = (userId: string): Withdrawal[] => {
  return getWithdrawals().filter(w => w.userId === userId);
};

export const createWithdrawal = (userId: string, amount: number, phone: string, provider: string): { success: boolean; message: string; withdrawal?: Withdrawal } => {
  const users = getUsers();
  const withdrawals = getWithdrawals();
  const user = users.find(u => u.id === userId);

  if (!user) return { success: false, message: 'Utilisateur non trouvé' };
  
  if (user.balance < amount) {
    return { success: false, message: 'Votre solde disponible est inférieur au montant demandé.' };
  }

  if (amount < 2000) {
    return { success: false, message: 'Le montant minimum de retrait est de 2,000 FCFA.' };
  }

  // Deduct balance immediately (pending state locks money)
  user.balance -= amount;
  saveUsers(users);

  const reference = `WTH-${Math.floor(100000 + Math.random() * 900000)}`;

  const newWithdrawal: Withdrawal = {
    id: `wth_${Date.now()}`,
    userId,
    userName: user.name,
    amount,
    phone,
    provider,
    status: 'pending',
    createdAt: new Date().toISOString(),
    reference
  };

  withdrawals.unshift(newWithdrawal);
  saveWithdrawals(withdrawals);

  addActivity(userId, 'withdrawal', amount, `Demande de retrait de ${amount} FCFA lancée`);
  createNotification(userId, 'Retrait En Cours', `Votre demande de retrait de ${amount} FCFA (${reference}) vers le numéro ${phone} (${provider}) a été reçue.`, 'info');
  
  // Notify admin
  createNotification('usr_admin', 'Nouveau Retrait Soumis', `L'utilisateur ${user.name} demande un retrait de ${amount} FCFA vers le ${phone} (${provider})`, 'alert');

  return { success: true, message: 'Demande de retrait soumise avec succès', withdrawal: newWithdrawal };
};

export const updateWithdrawalStatus = (id: string, status: 'approved' | 'rejected'): { success: boolean; message: string } => {
  const withdrawals = getWithdrawals();
  const users = getUsers();

  const withdrawal = withdrawals.find(w => w.id === id);
  if (!withdrawal) return { success: false, message: 'Retrait non trouvé' };

  if (withdrawal.status !== 'pending') {
    return { success: false, message: `Ce retrait est déjà ${withdrawal.status === 'approved' ? 'validé' : 'refusé'}` };
  }

  withdrawal.status = status;
  saveWithdrawals(withdrawals);

  const user = users.find(u => u.id === withdrawal.userId);
  if (user) {
    if (status === 'approved') {
      // Balance was already deducted when requesting. Just update earnings/activities.
      createNotification(user.id, 'Retrait Approuvé ✅', `Votre retrait de ${withdrawal.amount} FCFA sur le numéro ${withdrawal.phone} (${withdrawal.reference}) a été traité avec succès par Mobile Money.`, 'success');
    } else {
      // Refund balance
      user.balance += withdrawal.amount;
      saveUsers(users);

      addActivity(user.id, 'deposit', withdrawal.amount, `Remboursement de retrait refusé (${withdrawal.reference})`);
      createNotification(user.id, 'Retrait Refusé ❌', `Votre demande de retrait de ${withdrawal.amount} FCFA a été rejetée. Le montant a été recrédité sur votre solde disponible.`, 'alert');
    }
  }

  return { success: true, message: `Retrait ${status === 'approved' ? 'validé' : 'refusé'} avec succès!` };
};

// Notifications
export const getNotifications = (): Notification[] => {
  initializeDB();
  return JSON.parse(localStorage.getItem(keys.notifications) || '[]');
};

export const getNotificationsByUserId = (userId: string): Notification[] => {
  return getNotifications().filter(n => n.userId === userId || n.userId === 'all');
};

export const createNotification = (userId: string, title: string, message: string, type: 'info' | 'success' | 'alert' | 'admin' = 'info'): Notification => {
  const notifications = getNotifications();
  const newNot: Notification = {
    id: `not_${Date.now()}`,
    userId,
    title,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString()
  };
  notifications.unshift(newNot);
  localStorage.setItem(keys.notifications, JSON.stringify(notifications));
  return newNot;
};

export const markNotificationRead = (id: string): void => {
  const notifications = getNotifications();
  const index = notifications.findIndex(n => n.id === id);
  if (index !== -1) {
    notifications[index].read = true;
    localStorage.setItem(keys.notifications, JSON.stringify(notifications));
  }
};

export const clearAllNotifications = (userId: string): void => {
  const notifications = getNotifications();
  const filtered = notifications.filter(n => n.userId !== userId && n.userId !== 'all');
  localStorage.setItem(keys.notifications, JSON.stringify(filtered));
};

// Activities
export const getActivities = (): Activity[] => {
  initializeDB();
  return JSON.parse(localStorage.getItem(keys.activities) || '[]');
};

export const getActivitiesByUserId = (userId: string): Activity[] => {
  return getActivities().filter(a => a.userId === userId);
};

export const addActivity = (userId: string, type: Activity['type'], amount: number, description: string): Activity => {
  const activities = getActivities();
  const newAct: Activity = {
    id: `act_${Date.now()}`,
    userId,
    type,
    amount,
    description,
    createdAt: new Date().toISOString()
  };
  activities.unshift(newAct);
  localStorage.setItem(keys.activities, JSON.stringify(activities));
  return newAct;
};

// Team and Referrals
export const getReferralTeam = (referralCode: string): TeamMember[] => {
  const users = getUsers();
  const activities = getActivities();

  // Find users referred by this referral code
  const directReferrals = users.filter(u => u.referredBy === referralCode);

  return directReferrals.map(filleul => {
    // Calculate total commissions earned from this filleul (10% of their active investments)
    const commissions = activities
      .filter(act => act.userId === filleul.referredBy && act.type === 'referral' && act.description.includes(filleul.name))
      .reduce((sum, act) => sum + act.amount, 0);

    return {
      name: filleul.name,
      email: filleul.email,
      phone: filleul.phone,
      joinedAt: filleul.createdAt,
      commissionEarned: commissions > 0 ? commissions : Math.round(filleul.totalEarnings * 0.1), // safety fallback representation
      role: filleul.role
    };
  });
};

// Time / Daily simulation
// This lets the user simulate "one day passing" to advance investments and harvest interest!
export const simulateDayPass = (): { payoutsCount: number; earningsTotal: number } => {
  const investments = getInvestments();
  const users = getUsers();
  let payoutsCount = 0;
  let earningsTotal = 0;

  investments.forEach(inv => {
    if (inv.status === 'active') {
      inv.daysElapsed += 1;
      inv.earningsAccumulated += inv.dailyReturn;
      inv.lastPayoutDate = new Date().toISOString();

      earningsTotal += inv.dailyReturn;
      payoutsCount += 1;

      // Credit the individual user's account
      const user = users.find(u => u.id === inv.userId);
      if (user) {
        user.balance += inv.dailyReturn;
        user.totalEarnings += inv.dailyReturn;
        
        // Add activity and notifications
        addActivity(user.id, 'payout', inv.dailyReturn, `Revenu quotidien du ${inv.productName}`);
        createNotification(user.id, 'Revenus versés 💸', `Votre investissement ${inv.productName} a généré un profit quotidien de ${inv.dailyReturn} FCFA.`, 'success');
      }

      // Check if product is completed
      if (inv.daysElapsed >= inv.durationDays) {
        inv.status = 'expired';
        const user = users.find(u => u.id === inv.userId);
        if (user) {
          createNotification(user.id, 'Investissement Terminé 🏁', `Votre investissement dans ${inv.productName} est terminé après ${inv.durationDays} jours.`, 'info');
        }
      }
    }
  });

  // Re-calculate all users' daily return rates based on active products
  users.forEach(user => {
    user.dailyEarnings = investments
      .filter(i => i.userId === user.id && i.status === 'active')
      .reduce((sum, inv) => sum + inv.dailyReturn, 0);
  });

  saveInvestments(investments);
  saveUsers(users);

  return { payoutsCount, earningsTotal };
};

export const getSystemStats = (): SystemStats => {
  const users = getUsers();
  const investments = getInvestments();
  const deposits = getDeposits();
  const withdrawals = getWithdrawals();
  const products = getProducts();

  const totalUsers = users.filter(u => u.role !== 'admin').length;
  
  const totalInvested = investments.reduce((sum, inv) => sum + inv.purchasePrice, 0);
  
  const totalWithdrawals = withdrawals
    .filter(w => w.status === 'approved')
    .reduce((sum, w) => sum + w.amount, 0);

  const totalDeposits = deposits
    .filter(d => d.status === 'approved')
    .reduce((sum, d) => sum + d.amount, 0);

  return {
    totalUsers,
    totalInvested,
    totalWithdrawals,
    totalDeposits,
    globalStats: {
      activeProducts: products.filter(p => p.isActive).length,
      pendingWithdrawals: withdrawals.filter(w => w.status === 'pending').length,
      pendingDeposits: deposits.filter(d => d.status === 'pending').length,
    }
  };
};
