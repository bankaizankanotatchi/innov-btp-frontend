"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { productService } from '@/services/product';
import { categoryService } from '@/services/category';
import { userService } from '@/services/user';
import { clientCache } from '@/services/cache';
import {
  ShoppingBag,
  Layers,
  Users,
  Coins,
  ArrowRight,
  TrendingUp,
  Boxes,
  ShieldCheck,
  Loader2
} from 'lucide-react';

export default function DashboardHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    productsCount: 0,
    categoriesCount: 0,
    usersCount: 0,
    stockValuation: 0,
    totalStockItems: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      const cached = clientCache.get('dashboard-stats');
      if (cached) {
        setStats(cached);
        setLoading(false);
      } else {
        setLoading(true);
      }
      try {
        const [products, categories, users] = await Promise.all([
          productService.getProductsAdmin(),
          categoryService.getCategories(),
          user?.role === 'admin' ? userService.getUsers() : Promise.resolve([])
        ]);

        const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
        const valuation = products.reduce((acc, p) => acc + (p.price * p.stock), 0);

        const newStats = {
          productsCount: products.length,
          categoriesCount: categories.length,
          usersCount: users.length,
          stockValuation: valuation,
          totalStockItems: totalStock
        };

        setStats(newStats);
        clientCache.set('dashboard-stats', newStats);
        clientCache.set('admin-products', products);
        clientCache.set('categories', categories);
        clientCache.set('users', users);
      } catch (error) {
        console.error("Erreur lors de la récupération des statistiques du dashboard", error);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500 mb-4" />
        <p className="text-sm font-semibold">Calcul des indicateurs clés...</p>
      </div>
    );
  }

  const cards = [
    {
      label: "Total Produits",
      value: stats.productsCount,
      desc: `${stats.totalStockItems} articles en stock`,
      icon: ShoppingBag,
      color: "bg-blue-500",
      link: "/dashboard/products"
    },
    {
      label: "Catégories",
      value: stats.categoriesCount,
      desc: "Découpage du catalogue",
      icon: Layers,
      color: "bg-indigo-500",
      link: "/dashboard/categories"
    },
    {
      label: "Utilisateurs",
      value: stats.usersCount,
      desc: "Comptes d'accès gérés",
      icon: Users,
      color: "bg-emerald-500",
      link: "/dashboard/users"
    },
    {
      label: "Valorisation du Stock",
      value: `${stats.stockValuation.toLocaleString('fr-FR')} FCFA`,
      desc: "Valeur marchande totale",
      icon: Coins,
      color: "bg-amber-500",
      link: "/dashboard/products"
    },
  ].filter((card) => card.link !== '/dashboard/users' || user?.role === 'admin');

  return (
    <div className="space-y-8">
      {/* Salutations */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-slate-800">
            Bonjour, {user?.full_name || 'Admin'}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Ravi de vous revoir. Voici les chiffres clés de la quincaillerie pour aujourd'hui.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/dashboard/products"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition active:scale-95"
          >
            <Boxes className="w-4 h-4" />
            Nouveau Produit
          </Link>
          <Link
            href="/quincaillerie"
            target="_blank"
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition active:scale-95"
          >
            Voir la boutique
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Grid de stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={idx}
              href={card.link}
              className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 hover:border-indigo-200 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">{card.label}</span>
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl ${card.color} text-white flex items-center justify-center`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
              <div>
                <h3 className="text-sm sm:text-xl md:text-2.5xl font-black text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">
                  {card.value}
                </h3>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-1 font-medium">{card.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Actions recommandées et avertissements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Raccourcis rapides */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80">
          <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-500" />
            Raccourcis d'administration
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/dashboard/products"
              className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200/40 text-left transition flex flex-col justify-between h-28"
            >
              <ShoppingBag className="w-5 h-5 text-indigo-600" />
              <div>
                <span className="font-semibold text-slate-800 text-xs block">Gérer le stock</span>
                <span className="text-[10px] text-slate-400 mt-0.5 block">Ajouter et éditer les outils</span>
              </div>
            </Link>

            <Link
              href="/dashboard/categories"
              className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200/40 text-left transition flex flex-col justify-between h-28"
            >
              <Layers className="w-5 h-5 text-indigo-600" />
              <div>
                <span className="font-semibold text-slate-800 text-xs block">Catégories</span>
                <span className="text-[10px] text-slate-400 mt-0.5 block">Organiser les rayonnages</span>
              </div>
            </Link>

{user?.role === 'admin' && (
            <Link
              href="/dashboard/users"
              className="p-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200/40 text-left transition flex flex-col justify-between h-28"
            >
              <Users className="w-5 h-5 text-indigo-600" />
              <div>
                <span className="font-semibold text-slate-800 text-xs block">Utilisateurs</span>
                <span className="text-[10px] text-slate-400 mt-0.5 block">Modifier les accès d'équipe</span>
              </div>
            </Link>
            )}

            <div
              className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-left flex flex-col justify-between h-28"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <div>
                <span className="font-semibold text-emerald-800 text-xs block">Système actif</span>
                <span className="text-[10px] text-emerald-500 mt-0.5 block">Sécurisé</span>
              </div>
            </div>
          </div>
        </div>

        {/* Informations complémentaires / Aide */}
        <div className="bg-indigo-950 text-white p-6 rounded-2xl border border-indigo-900 relative overflow-hidden flex flex-col justify-between min-h-[224px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,rgba(214,171,35,0.15),transparent_70%)]"></div>
          <div className="relative z-10 space-y-3">
            <span className="text-[10px] bg-[#D6AB23] text-[#0a1428] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
              Astuce Stock
            </span>
            <h3 className="font-bold text-lg text-white">
              Gestion de l'image de produit
            </h3>
            <p className="text-indigo-200 text-xs leading-relaxed max-w-md">
              Lors de l'ajout ou de la modification d'un produit, vous pouvez importer directement un fichier image (JPG, PNG, WEBP). L'image est stockée sur votre serveur de stockage sécurisé **MinIO** et son lien public est automatiquement configuré.
            </p>
          </div>
          <div className="relative z-10 mt-4">
            <Link
              href="/dashboard/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D6AB23] hover:underline"
            >
              Aller à la gestion des produits
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
