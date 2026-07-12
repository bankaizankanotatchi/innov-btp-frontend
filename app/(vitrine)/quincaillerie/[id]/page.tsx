"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { productService, Product } from '@/services/product';
import {
  ArrowLeft,
  ShoppingBag,
  PhoneCall,
  FileText,
  X,
  ChevronRight,
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
  Loader2,
  Eye
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!id || isNaN(id)) {
      setLoading(false);
      return;
    }

    async function loadProductData() {
      setLoading(true);
      try {
        const prodData = await productService.getProduct(id);
        setProduct(prodData);
        setImageLoaded(false);

        // Charger les produits similaires dans la même catégorie
        if (prodData.category_id) {
          const related = await productService.getProducts({
            category_id: prodData.category_id,
            size: 5
          });
          // Filtrer le produit actuel
          setRelatedProducts(related.items.filter(item => item.id !== prodData.id).slice(0, 4));
        }
      } catch (e) {
        console.error("Erreur de chargement du produit", e);
      } finally {
        setLoading(false);
      }
    }

    loadProductData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-28 pb-16 bg-white flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#1A2B5F] mb-4" />
        <p className="text-slate-500 text-sm font-semibold">Chargement des détails du produit...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-28 pb-16 bg-white max-w-xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-400">
          <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
        </div>
        <h1 className="text-xl font-bold text-slate-800 mb-2">Produit non trouvé</h1>
        <p className="text-slate-500 text-sm mb-8 leading-relaxed">
          Le produit demandé n'existe pas ou a été retiré de notre catalogue.
        </p>
        <Link
          href="/quincaillerie"
          className="bg-[#1A2B5F] hover:bg-[#132047] text-white font-bold py-3 px-6 rounded-xl text-xs sm:text-sm transition-all duration-150"
        >
          Retourner à la quincaillerie
        </Link>
      </div>
    );
  }

  const whatsappText = encodeURIComponent(
    `Bonjour, je souhaite commander ou obtenir des informations complémentaires sur le produit "${product.name}" (Prix: ${product.price.toLocaleString('fr-FR')} FCFA) vu sur Innov-BTP.`
  );

  return (
    <div className="bg-white min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* ── BREADCRUMB ── */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-2 sm:mb-4 font-medium overflow-x-auto whitespace-nowrap pb-2">
          <Link href="/" className="hover:text-[#1A2B5F] transition">Accueil</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
          <Link href="/quincaillerie" className="hover:text-[#1A2B5F] transition">Quincaillerie</Link>
          {product.category && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span className="text-slate-400">{product.category.name}</span>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
          <span className="text-slate-800 font-bold truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* ── RETOUR BOUTON ── */}
        <button
          onClick={() => router.push('/quincaillerie')}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#1A2B5F] transition mb-2 bg-white py-2.5 px-4 rounded-xl border border-slate-100 cursor-pointer w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour au catalogue
        </button>

        {/* ── PRODUCT CARD DETAIL SPLIT ── */}
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden p-2 md:p-6 lg:p-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

            {/* Colonne Gauche : Image */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                onClick={() => product.image_url && setLightboxOpen(true)}
                className={`relative aspect-square w-full max-w-[400px] bg-white rounded-2xl flex items-center justify-center p-6 overflow-hidden ${product.image_url ? 'cursor-zoom-in group' : ''
                  }`}
              >
                {product.image_url ? (
                  <>
                    {!imageLoaded && (
                      <div className="absolute inset-0 bg-slate-100 flex items-center justify-center animate-pulse">
                        <div className="w-6 h-6 border-2 border-[#1A2B5F] border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                    <img
                      src={product.image_url}
                      alt={product.name}
                      onLoad={() => setImageLoaded(true)}
                      className={`object-contain w-full h-full max-h-full transition-all duration-500 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                        }`}
                    />
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-350 py-16">
                    <ShoppingBag className="w-16 h-16 stroke-[1.2] mb-2" />
                    <span className="text-xs uppercase font-bold tracking-wider">Aucun visuel</span>
                  </div>
                )}
              </div>
              {product.image_url && (
                <p className="text-[10px] text-slate-400 mt-3 font-semibold uppercase tracking-wide">
                  Cliquez sur l'image pour agrandir
                </p>
              )}
            </div>

            {/* Colonne Droite : Données et Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="space-y-2">

                {/* Catégorie & Statut */}
                <div className="flex flex-wrap gap-2 items-center">
                  {product.category && (
                    <span className="bg-slate-50 border border-slate-200 text-[#1A2B5F] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {product.category.name}
                    </span>
                  )}
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${product.stock > 0
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    : 'bg-red-50 text-red-650 border-red-100'
                    }`}>
                    {product.stock > 0 ? 'En stock / Disponible' : 'En rupture de stock'}
                  </span>
                </div>

                {/* Nom du Produit */}
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">
                  {product.name}
                </h1>

                {/* Prix */}
                <div className="bg-slate-50/70 border border-slate-100 rounded-xl p-4 sm:p-5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                    Tarif Unitaire
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-[#1A2B5F] flex items-baseline gap-1">
                    {product.price.toLocaleString('fr-FR')}
                    <span className="text-sm font-bold text-[#2EAA2E]">FCFA</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Description de l'article
                  </h3>
                  <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line font-medium">
                    {product.description && product.description.trim() ? product.description : "Aucune description détaillée n'est disponible pour cet article."}
                  </div>
                </div>

                {/* Avantages & Garanties Innov-BTP */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-[#2EAA2E] shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-slate-700">Qualité Pro</p>
                      <p className="text-slate-400 text-[10px]">Matériel certifié</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-[#1A2B5F] shrink-0">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-slate-700">Livraison</p>
                      <p className="text-slate-400 text-[10px]">Rapide sur chantier</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-[#D6AB23] shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-slate-700">Garantie</p>
                      <p className="text-slate-400 text-[10px]">Service client réactif</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 pt-6 border-t border-slate-100">
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/237655118623?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2EAA2E] hover:bg-[#238323] text-white text-center font-bold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer active:scale-[0.98]"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  Commander via WhatsApp
                </a>

                {/* Devis Officiel */}
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="bg-[#1A2B5F] hover:bg-[#132047] text-white text-center font-bold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98]"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  Demander un Devis
                </Link>
              </div>

            </div>

          </div>
        </div>

        {/* ── SECTION PRODUITS SIMILAIRES ── */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <Sparkles className="w-4 h-4 text-[#D6AB23]" />
              <h2 className="font-extrabold text-slate-800 text-lg sm:text-xl uppercase tracking-wider">
                Produits Similaires
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
              {relatedProducts.map((item) => {
                const itemWhatsappText = encodeURIComponent(
                  `Bonjour, je souhaite commander ou obtenir des informations complémentaires sur le produit "${item.name}" (Prix: ${item.price.toLocaleString('fr-FR')} FCFA) vu sur Innov-BTP.`
                );
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-slate-100 hover:border-[#1A2B5F]/20 transition-all duration-300 flex flex-col group overflow-hidden"
                  >
                    {/* Image Container */}
                    <div
                      onClick={() => item.image_url && router.push(`/quincaillerie/${item.id}`)}
                      className={`relative aspect-square w-full bg-white flex items-center justify-center p-3 sm:p-5 overflow-hidden ${item.image_url ? 'cursor-pointer' : ''
                        }`}
                    >
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="object-contain w-full h-full max-h-full transition-transform duration-500 group-hover:scale-106"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-slate-350">
                          <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title & Eye Link */}
                        <Link href={`/quincaillerie/${item.id}`} className="flex items-center justify-between gap-2 group/title mb-1.5">
                          <h3
                            className="font-bold text-slate-800 text-xs sm:text-sm hover:text-[#1A2B5F] group-hover/title:text-[#1A2B5F] transition-colors duration-200 line-clamp-1 cursor-pointer"
                          >
                            {item.name}
                          </h3>
                          <Eye className="w-3.5 h-3.5 text-slate-400 hover:text-[#1A2B5F] group-hover/title:text-[#1A2B5F] transition-colors shrink-0" />
                        </Link>
                        {/* Price */}
                        <div className="text-slate-900 font-extrabold text-xs sm:text-sm mt-1 text-[#1A2B5F]">
                          {item.price.toLocaleString('fr-FR')} <span className="text-[9px] font-bold text-[#2EAA2E]">FCFA</span>
                        </div>
                      </div>

                      {/* Devis / WhatsApp Grid */}
                      <div className="grid grid-cols-2 gap-1.5 mt-3 pt-3 border-t border-slate-100">
                        <Link
                          href={`/contact?product=${encodeURIComponent(item.name)}`}
                          className="bg-[#1A2B5F] hover:bg-[#132047] text-white text-center font-bold py-2 rounded-lg text-[9px] sm:text-[10px] flex items-center justify-center gap-1 transition"
                        >
                          Devis
                        </Link>
                        <a
                          href={`https://wa.me/237655118623?text=${itemWhatsappText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#2EAA2E] hover:bg-[#238323] text-white text-center font-bold py-2 rounded-lg text-[9px] sm:text-[10px] flex items-center justify-center gap-1 transition"
                        >
                          WA
                        </a>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* ── LIGHTBOX PLEIN ÉCRAN ── */}
      {lightboxOpen && product.image_url && (
        <div
          className="fixed inset-0 bg-black/90 z-55 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-slate-350 p-2 cursor-pointer focus:outline-none"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={product.image_url}
            alt={product.name}
            className="max-w-full max-h-[90vh] object-contain rounded-md select-none"
          />
        </div>
      )}

    </div>
  );
}
