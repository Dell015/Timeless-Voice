import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services", description: "Explore event hosting and voice-over services and choose the right option for your project." };

export default function ServicesPage() {
  return <div className="wrap chapter">
    <header className="page-intro">
      <h1 className="display-title">Services</h1>
      <p>Every event and script is different. Message us for a quote.</p>
    </header>
    <ul className="service-index">{services.map(s => <li key={s.title}>
      <Link href={`/plan?talent=sander&service=${encodeURIComponent(s.option)}`}>
        <div><h2 className="font-display text-2xl">{s.title}</h2><p>{s.description}</p></div><span className="text-sm">Book</span>
      </Link>
    </li>)}</ul>
  </div>;
}
