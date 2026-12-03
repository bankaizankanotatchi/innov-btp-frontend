import { NextResponse } from 'next/server';

/**
 * Relais du formulaire de contact / devis vers l'API.
 * Les formulaires du site postent ici ({ name, email, number, ville, message }).
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production' ? 'https://innov.tadjo.dev' : 'http://localhost:8000');

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ detail: 'Requête invalide' }, { status: 400 });
  }

  const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const message = text(body.message);
  const payload = {
    name: text(body.name),
    email: text(body.email),
    phone: text(body.number) || null,
    city: text(body.ville) || null,
    kind: text(body.kind) === 'devis' || /\bdevis\b/i.test(message) ? 'devis' : 'contact',
    message,
    website: text(body.website) || null,
  };

  try {
    const res = await fetch(`${API_URL}/api/contact-messages/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ detail: "Service momentanément indisponible" }, { status: 502 });
  }
}
