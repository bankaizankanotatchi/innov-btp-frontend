"use client";

import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Numéros affichés : 1 … 4 5 6 … 12 */
function pageList(page: number, pages: number): (number | '…')[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const out: (number | '…')[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pages - 1, page + 1);
  if (start > 2) out.push('…');
  for (let i = start; i <= end; i++) out.push(i);
  if (end < pages - 1) out.push('…');
  out.push(pages);
  return out;
}

export default function Pagination({
  page,
  pages,
  onChange,
  hrefFor,
  tone = 'admin',
}: {
  page: number;
  pages: number;
  /** Pagination côté client (dashboard). */
  onChange?: (page: number) => void;
  /** Pagination par URL (site public). */
  hrefFor?: (page: number) => string;
  tone?: 'admin' | 'site';
}) {
  if (pages <= 1) return null;

  const active = tone === 'site' ? 'bg-[#FBC12A] text-slate-900 border-[#FBC12A]' : 'bg-slate-900 text-white border-slate-900';
  const idle = 'bg-white text-slate-700 border-slate-200 hover:border-slate-400';
  const base = 'min-w-10 h-10 px-3 rounded-full border text-sm font-semibold inline-flex items-center justify-center transition-colors tabular-nums';
  const disabled = 'opacity-40 pointer-events-none';

  const item = (to: number, children: React.ReactNode, label: string, isActive = false, isDisabled = false, key?: React.Key) => {
    const cls = `${base} ${isActive ? active : idle} ${isDisabled ? disabled : ''}`;
    if (hrefFor) {
      return (
        <Link key={key} href={hrefFor(to)} scroll={false} aria-label={label} aria-current={isActive ? 'page' : undefined}
          aria-disabled={isDisabled || undefined} tabIndex={isDisabled ? -1 : undefined} className={cls}>
          {children}
        </Link>
      );
    }
    return (
      <button key={key} type="button" onClick={() => onChange?.(to)} disabled={isDisabled} aria-label={label}
        aria-current={isActive ? 'page' : undefined} className={cls}>
        {children}
      </button>
    );
  };

  return (
    <nav className="flex items-center justify-center gap-1.5 flex-wrap" aria-label="Pagination">
      {item(page - 1, <ChevronLeft className="w-4 h-4" />, 'Page précédente', false, page <= 1)}
      {pageList(page, pages).map((p, i) =>
        p === '…' ? (
          <span key={`e${i}`} className="px-1 text-slate-400" aria-hidden="true">…</span>
        ) : (
          item(p, p, `Page ${p}`, p === page, false, p)
        )
      )}
      {item(page + 1, <ChevronRight className="w-4 h-4" />, 'Page suivante', false, page >= pages)}
    </nav>
  );
}
