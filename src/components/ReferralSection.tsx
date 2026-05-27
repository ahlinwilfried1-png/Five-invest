/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  Copy, 
  Check, 
  Award, 
  TrendingUp, 
  Heart, 
  HelpCircle,
  Clock,
  UserCheck
} from 'lucide-react';
import { User, TeamMember } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ReferralSectionProps {
  currentUser: User;
  team: TeamMember[];
  theme: 'dark' | 'light';
}

export default function ReferralSection({
  currentUser,
  team,
  theme
}: ReferralSectionProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Generate real sharing url dynamically based on current host URL or window location
  const appUrl = window.location.origin;
  const inviteUrl = `${appUrl}/?ref=${currentUser.referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentUser.referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Aggregated KPI stats
  const totalCommissions = team.reduce((sum, member) => sum + member.commissionEarned, 0);

  return (
    <div className="space-y-6">
      
      {/* Sponsor Introduction details */}
      <div className="max-w-3xl">
        <h2 className="text-xl font-extrabold tracking-tight">Programme d'Affiliation & Parrainage</h2>
        <p className="text-xs text-slate-400 mt-1">
          Bâtissez votre propre équipe d'investisseurs et bénéficiez de hauts bonus sur le réseau ! Gagnez <strong>10% sur les dépôts / achats de packs</strong> effectués par vos filleuls directs de niveau 1.
        </p>
      </div>

      {/* Sharing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Affiliate Link card */}
        <div className={`md:col-span-2 p-6 rounded-3xl border ${
          theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
        }`}>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 block">Partagez votre Lien d'invitation</h3>
          
          <div className="flex gap-2.5 items-center">
            <div className="bg-slate-950 px-4 py-3 rounded-xl flex-1 border border-slate-800 overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="font-mono text-xs text-slate-400 select-all">{inviteUrl}</span>
            </div>
            <button
              onClick={handleCopyLink}
              className="py-3 px-4 bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-xs rounded-xl cursor-pointer flex items-center gap-1.5 shrink-0 select-none transition-transform active:scale-95"
            >
              {copiedLink ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copiedLink ? 'Copié!' : 'Copier'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-800/40 text-xs text-slate-450">
            <span className="font-bold text-slate-400">Votre Code de parrainage:</span>
            <span className="font-mono bg-slate-800 px-2 py-0.5 rounded text-emerald-400 font-black tracking-widest">{currentUser.referralCode}</span>
            <button onClick={handleCopyCode} className="text-[10px] text-emerald-400 font-bold underline hover:no-underline cursor-pointer">
              {copiedCode ? 'Copié' : 'Copier le code'}
            </button>
          </div>
        </div>

        {/* Commissions earned */}
        <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
          theme === 'dark' ? 'bg-[#1e293b]/40 border-slate-800 text-slate-100' : 'bg-white border-slate-200 shadow-sm text-slate-800'
        }`}>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
              <Award className="h-4 w-4 text-emerald-400 shrink-0" />
              Gains Affiliation
            </h3>
            <h2 className="text-3xl font-black text-emerald-400 text-white leading-none">
              {(totalCommissions).toLocaleString()} <span className="text-xs text-slate-500">FCFA</span>
            </h2>
            <p className="text-[10px] text-slate-450 mt-1">Intérêts d'équipe déjà reversés sur votre solde principal</p>
          </div>

          <div className="pt-4 border-t border-slate-800/20 text-[10px] font-bold text-slate-400 flex justify-between items-center">
            <span>Membres parrainés:</span>
            <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-black">{team.length} direct(s)</span>
          </div>
        </div>

      </div>

      {/* Team list table layout */}
      <div className={`p-6 rounded-3xl border ${
        theme === 'dark' ? 'bg-[#1e293b]/30 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
          <Users className="h-4 w-4 text-indigo-400" />
          Membres parrainés (Mon Équipe)
        </h3>

        {team.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <Users className="h-10 w-10 text-slate-500 mx-auto mb-2 animate-bounce" />
            <p className="text-xs font-bold text-slate-350">Votre équipe est encore vide.</p>
            <p className="text-[10px] text-slate-500 mt-1">Invitez vos amis et commencez à percevoir vos commissions d'achat!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-extrabold uppercase tracking-wider">
                  <th className="py-2.5">Filleul</th>
                  <th className="py-2.5">Téléphone / E-mail</th>
                  <th className="py-2.5">Inscrit le</th>
                  <th className="py-2.5 text-right">Commissions touchées</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/10 text-slate-50">
                {team.map((member, i) => (
                  <tr key={i} className="hover:bg-slate-800/10">
                    <td className="py-3 font-semibold text-slate-100 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full" />
                      {member.name}
                    </td>
                    <td className="py-3 font-medium">
                      <div className="text-xs text-white">{member.phone}</div>
                      <div className="text-[10px] text-slate-450">{member.email}</div>
                    </td>
                    <td className="py-3 text-slate-400">{new Date(member.joinedAt).toLocaleDateString()}</td>
                    <td className="py-3 text-right font-mono font-extrabold text-emerald-400">
                      +{member.commissionEarned.toLocaleString()} FCFA
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
