import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { DemoInbox } from "@/components/admin/demo-inbox";

export const metadata: Metadata = { title: "Demo inbox", robots: { index: false, follow: false } };

async function StudioDemo() {
  await connection();
  if (process.env.NODE_ENV === "production" && !process.env.SUPABASE_URL?.trim()) notFound();
  return <div className="studio-shell">
    <header className="page-intro"><Link className="text-link text-sm" href="/admin">← Studio access</Link><h1 className="display-title">Demo inbox</h1>
      <p>Explore two fictional inquiries. Changes last until you leave or refresh this page.</p></header>
    <DemoInbox />
  </div>;
}

export default function DemoPage() {
  return <div className="wrap chapter"><Suspense fallback={<p>Opening studio…</p>}><StudioDemo /></Suspense></div>;
}
