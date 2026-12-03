"use client";

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, Star, X } from 'lucide-react';
import { uploadService, UploadFolder } from '@/services/upload';

const MAX_MB = 10;

async function uploadFiles(files: File[], folder: UploadFolder): Promise<string[]> {
  const urls: string[] = [];
  for (const file of files) {
    if (file.size > MAX_MB * 1024 * 1024) {
      toast.error(`"${file.name}" dépasse ${MAX_MB} Mo`);
      continue;
    }
    try {
      urls.push(await uploadService.uploadImage(file, folder));
    } catch (e: any) {
      toast.error(`${file.name} : ${e.message || 'échec du téléversement'}`);
    }
  }
  return urls;
}

/** Upload d'une seule image (galerie). */
export function SingleImageUploader({
  value,
  onChange,
  folder,
}: {
  value: string;
  onChange: (url: string) => void;
  folder: UploadFolder;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    const [url] = await uploadFiles([file], folder);
    if (url) onChange(url);
    setUploading(false);
  };

  if (value) {
    return (
      <div className="relative w-full aspect-video bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
        <img src={value} alt="Aperçu" className="w-full h-full object-cover" />
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute top-2 right-2 w-7 h-7 bg-white/90 hover:bg-rose-600 hover:text-white text-slate-700 rounded-full flex items-center justify-center transition cursor-pointer"
          aria-label="Retirer l'image"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <label className={`w-full aspect-video rounded-xl border-2 border-dashed border-slate-200 hover:border-brand-400 bg-slate-50 flex flex-col items-center justify-center gap-2 text-slate-400 transition ${uploading ? 'cursor-wait' : 'cursor-pointer'}`}>
      {uploading ? <Loader2 className="w-7 h-7 animate-spin text-brand-500" /> : <ImagePlus className="w-7 h-7" />}
      <span className="text-xs font-semibold text-slate-600">{uploading ? 'Téléversement…' : 'Choisir une photo'}</span>
      <span className="text-[10px]">JPG, PNG, WEBP — max {MAX_MB} Mo. Privilégiez une photo nette et bien éclairée.</span>
      <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
    </label>
  );
}

/** Catalogue d'images ordonné (projets). La première image sert de couverture. */
export function MultiImageUploader({
  value,
  onChange,
  folder,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  folder: UploadFolder;
}) {
  const [uploading, setUploading] = useState(0);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;
    setUploading(files.length);
    const urls = await uploadFiles(files, folder);
    setUploading(0);
    if (urls.length) onChange([...value, ...urls]);
  };

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const remove = (index: number) => onChange(value.filter((_, i) => i !== index));

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {value.map((url, i) => (
          <div key={url} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 bg-slate-50 group">
            <img src={url} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
            {i === 0 && (
              <span className="absolute top-1 left-1 inline-flex items-center gap-0.5 text-[11px] font-semibold bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded">
                <Star className="w-2.5 h-2.5" /> Couverture
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-1 bg-gradient-to-t from-black/60 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition">
              <div className="flex gap-1">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0}
                  className="w-6 h-6 rounded bg-white/90 text-slate-700 flex items-center justify-center disabled:opacity-30 cursor-pointer" aria-label="Déplacer à gauche">
                  <ArrowLeft className="w-3 h-3" />
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === value.length - 1}
                  className="w-6 h-6 rounded bg-white/90 text-slate-700 flex items-center justify-center disabled:opacity-30 cursor-pointer" aria-label="Déplacer à droite">
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <button type="button" onClick={() => remove(i)}
                className="w-6 h-6 rounded bg-rose-600 text-white flex items-center justify-center cursor-pointer" aria-label="Retirer">
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}

        <label className={`aspect-square rounded-lg border-2 border-dashed border-slate-200 hover:border-brand-400 bg-slate-50 flex flex-col items-center justify-center gap-1 text-slate-400 transition ${uploading ? 'cursor-wait' : 'cursor-pointer'}`}>
          {uploading ? <Loader2 className="w-5 h-5 animate-spin text-brand-500" /> : <ImagePlus className="w-5 h-5" />}
          <span className="text-[10px] font-semibold text-center px-1">
            {uploading ? `Envoi de ${uploading} photo(s)…` : 'Ajouter des photos'}
          </span>
          <input type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} disabled={!!uploading} />
        </label>
      </div>
      <p className="text-[10px] text-slate-400">
        Sélection multiple possible. La première photo sert de couverture ; utilisez les flèches pour réordonner.
      </p>
    </div>
  );
}
