"use client";

import { useEffect, useState } from 'react';
import { contactService, UNREAD_EVENT } from '@/services/contact';

const POLL_MS = 60_000;

/** Nombre de messages de contact non lus, rafraîchi toutes les minutes et à chaque lecture. */
export function useUnreadMessages(enabled: boolean): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const refresh = () =>
      contactService.unreadCount()
        .then((r) => { if (!cancelled) setCount(r.count); })
        .catch(() => {});
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<number | undefined>).detail;
      if (typeof detail === 'number') setCount(detail);
      else refresh();
    };
    refresh();
    const timer = window.setInterval(refresh, POLL_MS);
    window.addEventListener(UNREAD_EVENT, onChange);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener(UNREAD_EVENT, onChange);
    };
  }, [enabled]);

  return count;
}
