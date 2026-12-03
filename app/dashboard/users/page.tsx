"use client";

import React, { useState, useEffect } from 'react';
import { userService } from '@/services/user';
import { UserProfile } from '@/services/auth';
import { toast } from 'react-toastify';
import { clientCache } from '@/services/cache';
import Pagination from '@/components/ui/Pagination';
import {
  Plus, Trash2, Users, Loader2, X, UserCheck, UserX,
  ShieldCheck, Search, Key, LayoutList, LayoutGrid, Mail, Shield
} from 'lucide-react';

export default function UsersManagement() {
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Vue : 'table' ou 'card' — carte par défaut sur mobile
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');


  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('user');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadUsers = async () => {
    const cachedUsers = clientCache.get<UserProfile[]>('users');
    if (cachedUsers) {
      setUsers(cachedUsers);
      setLoading(false);
    } else {
      setLoading(true);
    }
    try {
      const data = await userService.getUsers();
      setUsers(data);
      clientCache.set('users', data);
    } catch (e) {
      toast.error("Impossible de récupérer la liste des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUsers(); }, []);

  const handleOpenAdd = () => {
    setEmail(''); setPassword(''); setFullName(''); setRole('user');
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || password.length < 6) {
      toast.error("Email et mot de passe (6 car. min) requis"); return;
    }
    setIsSubmitting(true);
    try {
      await userService.createUser({ email, password, full_name: fullName || null, role });
      toast.success("Utilisateur créé !");
      setModalOpen(false);
      clientCache.invalidate('users');
      clientCache.invalidate('dashboard-stats');
      loadUsers();
    } catch (error: any) {
      toast.error(error.message || "Erreur de création");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (id: number, name: string) => {
    try {
      await userService.updateUserStatus(id);
      toast.success("Statut mis à jour !");
      clientCache.invalidate('users');
      clientCache.invalidate('dashboard-stats');
      loadUsers();
    } catch (error: any) {
      toast.error(error.message || "Erreur de mise à jour");
    }
  };

  const handleDelete = async (id: number, emailStr: string) => {
    if (confirm(`Supprimer définitivement "${emailStr}" ?`)) {
      try {
        await userService.deleteUser(id);
        toast.success("Utilisateur supprimé");
        clientCache.invalidate('users');
        clientCache.invalidate('dashboard-stats');
        loadUsers();
      } catch (error: any) {
        toast.error(error.message || "Erreur lors de la suppression");
      }
    }
  };

  const handleResetPassword = async (id: number, emailStr: string) => {
    const newPass = prompt(`Nouveau mot de passe pour "${emailStr}" (min 6 car.) :`);
    if (newPass === null) return;
    if (newPass.trim().length < 6) { toast.error("Minimum 6 caractères."); return; }
    try {
      await userService.updateUser(id, { password: newPass.trim() });
      toast.success("Mot de passe mis à jour !");
      clientCache.invalidate('users');
      loadUsers();
    } catch (error: any) {
      toast.error(error.message || "Erreur de réinitialisation");
    }
  };

  const filteredUsers = users.filter(u =>
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (u.full_name && u.full_name.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  const PER_PAGE = 10;
  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const pagedUsers = filteredUsers.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const UserAvatar = ({ user }: { user: UserProfile }) => (
    <div className="w-9 h-9 rounded-full bg-slate-800 text-indigo-400 flex items-center justify-center font-bold text-sm uppercase shrink-0">
      {user.full_name?.substring(0, 2) || user.email.substring(0, 2)}
    </div>
  );

  const ActionButtons = ({ u }: { u: UserProfile }) => (
    <div className="flex items-center gap-1">
      <button onClick={() => handleToggleStatus(u.id, u.full_name || u.email)} disabled={u.role === 'admin'}
        className={`p-1.5 rounded-lg border transition ${u.role === 'admin' ? 'border-slate-100 text-slate-300 cursor-not-allowed opacity-40' : u.is_active ? 'border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer' : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50 cursor-pointer'}`}
        title={u.role === 'admin' ? "Impossible de modifier un admin" : u.is_active ? "Bloquer" : "Activer"}>
        {u.is_active ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
      </button>
      <button onClick={() => handleResetPassword(u.id, u.email)} disabled={u.role === 'admin'}
        className={`p-1.5 border rounded-lg transition ${u.role === 'admin' ? 'border-slate-100 text-slate-300 cursor-not-allowed opacity-40' : 'border-slate-200 hover:bg-amber-50 hover:border-amber-100 text-slate-500 hover:text-amber-600 cursor-pointer'}`}
        title={u.role === 'admin' ? "Impossible" : "Réinitialiser le mot de passe"}>
        <Key className="w-4 h-4" />
      </button>
      <button onClick={() => handleDelete(u.id, u.email)} disabled={u.role === 'admin'}
        className={`p-1.5 border rounded-lg transition ${u.role === 'admin' ? 'border-slate-100 text-slate-300 cursor-not-allowed opacity-40' : 'border-slate-200 hover:bg-rose-50 hover:border-rose-100 text-slate-500 hover:text-rose-600 cursor-pointer'}`}
        title={u.role === 'admin' ? "Impossible" : "Supprimer"}>
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">

      {/* ── Barre d'actions ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Rechercher par nom ou email..." value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl text-xs outline-none transition-all placeholder-slate-400 text-slate-800 font-medium" />
        </div>
        <div className="flex items-center gap-2">
          {/* Toggle vue */}
          <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-0.5">
            <button onClick={() => setViewMode('table')} title="Vue tableau"
              className={`p-2 rounded-lg transition ${viewMode === 'table' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}>
              <LayoutList className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('card')} title="Vue carte"
              className={`p-2 rounded-lg transition ${viewMode === 'card' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-600'}`}>
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
          <button onClick={handleOpenAdd}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Ajouter un compte</span>
            <span className="sm:hidden">Ajouter</span>
          </button>
        </div>
      </div>

      {/* ── Contenu ── */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
          <p className="text-xs font-semibold text-slate-400">Chargement des comptes...</p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-800 text-sm">Aucun utilisateur</h4>
          <p className="text-xs text-slate-500 mt-1">
            {searchQuery ? "Aucun compte ne correspond." : "Ajoutez des utilisateurs à votre équipe."}
          </p>
        </div>
      ) : viewMode === 'table' ? (
        /* ── VUE TABLEAU ── */
        <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Nom complet</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4 text-center">Rôle</th>
                  <th className="px-6 py-4 text-center">Statut</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {pagedUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <UserAvatar user={u} />
                        <span className="font-bold text-slate-900 text-sm">{u.full_name || 'Non spécifié'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-semibold">{u.email}</td>
                    <td className="px-6 py-4 text-center">
                      {u.role === 'admin'
                        ? <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold text-[9px] uppercase tracking-wide border border-indigo-100"><ShieldCheck className="w-3 h-3" />Admin</span>
                        : <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold text-[9px] uppercase tracking-wide">Éditeur</span>}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {u.is_active
                        ? <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-100">Actif</span>
                        : <span className="inline-flex items-center gap-1 text-[10px] text-red-600 bg-red-50 px-2 py-0.5 rounded font-semibold border border-red-100">Bloqué</span>}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center"><ActionButtons u={u} /></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* ── VUE CARTE ── */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {pagedUsers.map((u) => (
            <div key={u.id} className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col gap-3 hover:border-indigo-200 transition-all">
              {/* En-tête carte */}
              <div className="flex items-center gap-3">
                <UserAvatar user={u} />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 text-sm truncate">{u.full_name || 'Non spécifié'}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                    <p className="text-[11px] text-slate-500 truncate">{u.email}</p>
                  </div>
                </div>
              </div>
              {/* Badges */}
              <div className="flex items-center gap-2">
                {u.role === 'admin'
                  ? <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold text-[9px] uppercase border border-indigo-100"><ShieldCheck className="w-3 h-3" />Admin</span>
                  : <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold text-[9px] uppercase"><Shield className="w-3 h-3" />Éditeur</span>}
                {u.is_active
                  ? <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-100">Actif</span>
                  : <span className="text-[10px] text-red-600 bg-red-50 px-2 py-0.5 rounded font-semibold border border-red-100">Bloqué</span>}
              </div>
              {/* Actions */}
              <div className="border-t border-slate-100 pt-3 flex items-center justify-end">
                <ActionButtons u={u} />
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredUsers.length > PER_PAGE && (
        <div className="flex flex-col items-center gap-2 py-4">
          <Pagination page={currentPage} pages={pageCount} onChange={setPage} />
          <p className="text-[11px] text-slate-500 tabular-nums">
            {(currentPage - 1) * PER_PAGE + 1}–{Math.min(currentPage * PER_PAGE, filteredUsers.length)} sur {filteredUsers.length} comptes
          </p>
        </div>
      )}

      {/* ── Modale d'ajout (Modal Sheet) ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div onClick={() => setModalOpen(false)} className="absolute inset-0 bg-slate-900/40 transition-opacity duration-300" />
          <div className="relative w-full max-w-lg bg-white h-full border-l border-slate-200 flex flex-col z-10 animate-slide-left">
            <div className="h-20 border-b border-slate-200/80 px-6 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-500" />
                Créer un compte d'accès
              </h3>
              <button onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form id="user-create-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Nom complet</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Jean Dupont..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email *</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jean@innovbtp.com" required
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Mot de passe *</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="•••••••• (Min 6 car.)" required minLength={6} autoComplete="new-password"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 outline-none text-xs font-semibold" />
              </div>
              <fieldset className="space-y-1.5">
                <legend className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Rôle *</legend>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'user', label: 'Éditeur', hint: 'Gère le contenu et répond aux messages' },
                    { value: 'admin', label: 'Administrateur', hint: 'Tout, y compris comptes et historique' },
                  ].map((r) => (
                    <label key={r.value}
                      className={`cursor-pointer rounded-xl border p-3 transition ${role === r.value ? 'border-indigo-500 bg-indigo-50/60 ring-1 ring-indigo-500' : 'border-slate-200 bg-slate-50 hover:border-slate-300'}`}>
                      <input type="radio" name="role" value={r.value} checked={role === r.value}
                        onChange={() => setRole(r.value)} className="sr-only" />
                      <span className="block text-xs font-bold text-slate-900">{r.label}</span>
                      <span className="block text-[10px] text-slate-500 mt-0.5 leading-snug">{r.hint}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </form>

            <div className="h-20 border-t border-slate-200/80 px-6 flex items-center justify-end gap-3 shrink-0">
              <button type="button" onClick={() => setModalOpen(false)}
                className="py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs transition">
                Annuler
              </button>
              <button type="submit" form="user-create-form" disabled={isSubmitting}
                className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-50">
                {isSubmitting ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Création...</> : "Créer le compte"}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideLeft { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .animate-slide-left { animation: slideLeft 0.3s cubic-bezier(0.22, 1, 0.36, 1) both; }
      `}</style>
    </div>
  );
}
