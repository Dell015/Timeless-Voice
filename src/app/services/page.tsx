import type { Metadata } from "next";
import Link from "next/link";
import { talents } from "@/data/talents";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services", description: "Explore event hosting and voice-over services and choose the right option for your project." };

export default function ServicesPage() {
  const sander = talents[0];
  return <div className="wrap chapter">
    <header className="page-intro"><Link href="/" className="text-link text-sm">← Home</Link>
      <h1 className="display-title">Services</h1>
      <p>Find the right service for your event or recording with {sander.name}.</p>
    </header>
    <section aria-labelledby="quote" className="tool-card max-w-xl">
      <h2 id="quote" className="font-display text-3xl">Request a quote</h2>
      <p className="mt-3 text-muted">Every event and script is different. Message us for a quote.</p>
      <Link className="text-link mt-3" href="/plan">Plan your event <span aria-hidden="true">→</span></Link>
    </section>
    <section className="mt-14 section-split" aria-labelledby="choose"><div><h2 id="choose" className="font-display text-3xl">Choose a service</h2><p className="mt-3 text-muted">Start a brief with your service selected.</p></div>
      <ul className="service-index">{services.map(s => <li key={s.title}><Link href={`/plan?service=${encodeURIComponent(s.option)}`}><div><h3>{s.title}</h3><p>{s.description}</p></div><span aria-hidden="true">↗</span></Link></li>)}</ul>
    </section>
  </div>;
}
