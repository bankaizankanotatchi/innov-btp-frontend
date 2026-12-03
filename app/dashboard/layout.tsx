"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
  LayoutDashboard,
  ShoppingBag,
  Layers,
  Users,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  Menu,
  X,
  Loader2,
  User,
  Briefcase,
  Images,
  History,
  MessageSquare,
  Tag,
} from 'lucide-react';
import { authService } from '@/services/auth';
import { useUnreadMessages } from '@/hooks/useUnreadMessages';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout, refreshUser } = useAuth();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  // États pour la modification de profil personnel (Chaque User)
  const [profileModalOpen, setProfileModalOpen] = React.useState(false);
  const [newFullName, setNewFullName] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [updatingProfile, setUpdatingProfile] = React.useState(false);
  const [profileError, setProfileError] = React.useState<string | null>(null);
  const unreadMessages = useUnreadMessages(!!user);

  const menuItems = [
    { label: "Vue d'ensemble", href: "/dashboard", icon: LayoutDashboard },
    { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
    { label: "Produits", href: "/dashboard/products", icon: ShoppingBag },
    { label: "Catégories", href: "/dashboard/categories", icon: Layers },
    { label: "Projets", href: "/dashboard/projects", icon: Briefcase },
    { label: "Galerie", href: "/dashboard/gallery", icon: Images },
    { label: "Catégories photos", href: "/dashboard/gallery-categories", icon: Tag },
    { label: "Historique", href: "/dashboard/history", icon: History, adminOnly: true },
    { label: "Utilisateurs", href: "/dashboard/users", icon: Users, adminOnly: true },
  ].filter((item) => !item.adminOnly || user?.role === 'admin');

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-brand-950 text-slate-300">
        <Loader2 className="w-6 h-6 animate-spin text-brass-500 mb-3" strokeWidth={1.75} />
        <p className="text-sm">Chargement de votre espace</p>
      </div>
    );
  }

  if (!user) {
    return null; // Le middleware redirigera
  }

  const handleLogout = async () => {
    if (confirm("Êtes-vous sûr de vouloir vous déconnecter ?")) {
      await logout();
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setUpdatingProfile(true);

    try {
      const payload: { full_name?: string; password?: string } = {};
      payload.full_name = newFullName.trim();
      if (newPassword.trim()) {
        if (newPassword.trim().length < 6) {
          throw new Error("Le mot de passe doit faire au moins 6 caractères");
        }
        payload.password = newPassword.trim();
      }

      await authService.updateMe(payload);
      await refreshUser();
      setProfileModalOpen(false);
    } catch (err: any) {
      setProfileError(err.message || "Erreur de mise à jour");
    } finally {
      setUpdatingProfile(false);
    }
  };

  return (
    <div className="h-screen bg-[#f5f6f8] flex overflow-hidden">

      {/* Sidebar - Mobile Toggle overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-brand-950 text-white z-50 transform lg:transform-none lg:static lg:h-full transition-transform duration-300 flex flex-col justify-between shrink-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
        <div>
          {/* Logo & Header avec padding vertical supplémentaire */}
          <div className="h-20 flex items-center px-6 border-b border-white/[0.06] relative">
            <Link href="/dashboard" className="flex items-center gap-3">
              <Image src="/logo_white.svg" alt="Innov-BTP" width={84} height={28} className="object-contain" />
              <span className="text-[11px] text-slate-400 leading-tight border-l border-white/10 pl-3">Espace<br />équipe</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white absolute right-4 top-1/2 -translate-y-1/2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 py-5 space-y-0.5" aria-label="Navigation du dashboard">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex items-center gap-2.5 h-9 px-3 rounded-lg text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brass-500 ${active
                    ? 'bg-white/[0.08] text-white'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                    }`}
                >
                  {active && <span aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-brass-500" />}
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  {item.label}
                  {item.href === '/dashboard/messages' && unreadMessages > 0 && (
                    <span
                      className="ml-auto min-w-5 h-5 px-1.5 rounded-full bg-emerald-600 text-white text-[11px] font-medium leading-5 text-center tabular-nums"
                      aria-label={`${unreadMessages} message(s) non lu(s)`}
                    >
                      {unreadMessages > 99 ? '99+' : unreadMessages}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="px-3 pb-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 h-9 px-3 rounded-lg text-[13px] text-slate-400 hover:bg-white/[0.04] hover:text-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            Voir le site
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-900/[0.07] flex items-center justify-between px-6 lg:px-8 shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-600"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-[15px] font-semibold text-slate-900">
              {menuItems.find(m => m.href === pathname)?.label || "Administration"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right leading-tight">
              <p className="text-[13px] font-medium text-slate-900">{user.full_name || user.email}</p>
              <p className="text-[11px] text-slate-500">{user.role === 'admin' ? 'Administrateur' : 'Éditeur'}</p>
            </div>

            {/* User Profile Dropdown Menu */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-label="Mon compte"
                className="w-9 h-9 rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100 flex items-center justify-center font-medium text-[13px] uppercase cursor-pointer hover:bg-brand-100 transition-colors focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                {user.full_name?.substring(0, 2) || user.email.substring(0, 2)}
              </button>

              {dropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150 shadow-lg shadow-slate-900/5">
                    <div className="mb-3 pb-3 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-800 truncate">{user.full_name || 'Admin'}</p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">{user.email}</p>
                    </div>

                    <div className="space-y-1">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          setNewFullName(user.full_name || '');
                          setNewPassword('');
                          setProfileError(null);
                          setProfileModalOpen(true);
                        }}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition w-full text-left cursor-pointer"
                      >
                        <User className="w-3.5 h-3.5" />
                        Modifier mon profil
                      </button>
                      <Link
                        href="/"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition w-full"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Retour au site
                      </Link>
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition text-left cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Déconnexion
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1400px] w-full mx-auto p-6 lg:p-8">
          {children}
          </div>
        </main>
      </div>

      {/* Modale de Modification de Profil Personnel (Chaque User) */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md overflow-hidden shadow-xl animate-in zoom-in-95 duration-200">
            {/* Entête */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 text-xs">Modifier mon profil</h3>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleUpdateProfile} className="p-6 space-y-4">
              {profileError && (
                <div className="bg-red-50 text-red-650 text-xs p-3 rounded-lg border border-red-150 font-medium animate-pulse">
                  {profileError}
                </div>
              )}

              {/* Email (Non modifiable) */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-400">Adresse Email</label>
                <input
                  type="text"
                  value={user.email}
                  disabled
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-500 font-semibold cursor-not-allowed"
                />
                <p className="text-[11px] text-slate-400 font-medium">L'adresse e-mail ne peut pas être modifiée.</p>
              </div>

              {/* Nom complet */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-400">Nom Complet</label>
                <input
                  type="text"
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  required
                  placeholder="Ex: Jean Dupont"
                  className="w-full bg-white border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-lg px-3.5 py-2 text-xs text-slate-800 font-medium transition outline-none"
                />
              </div>

              {/* Nouveau mot de passe (Facultatif) */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-400">Nouveau Mot de Passe (Optionnel)</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Laisser vide pour ne pas changer"
                  className="w-full bg-white border border-slate-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-lg px-3.5 py-2 text-xs text-slate-800 font-medium transition outline-none"
                />
                <p className="text-[11px] text-slate-450 font-medium">Laissez ce champ vide si vous ne souhaitez pas modifier votre mot de passe.</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-600 transition cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={updatingProfile}
                  className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {updatingProfile ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Mise à jour...
                    </>
                  ) : (
                    "Enregistrer"
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
