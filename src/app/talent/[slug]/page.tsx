import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AvailabilityCalendar } from "@/components/availability-calendar";
import { ContactLinks } from "@/components/contact-links";
import { SamplePlayer } from "@/components/sample-player";
import { talents } from "@/data/talents";

export function generateStaticParams() {
  return talents.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/talent/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = talents.find((x) => x.slug === slug);
  return t ? { title: t.name, description: `${t.name}: ${t.tags.join(", ")}.` } : {};
}

export default async function TalentPage({ params }: PageProps<"/talent/[slug]">) {
  const { slug } = await params;
  const t = talents.find((x) => x.slug === slug);
  if (!t) notFound();

  return (
    <div className="wrap py-12 md:py-20">
      <Link href="/#voices" className="ulink text-sm text-muted">← All voices</Link>

      <header className="mt-8 grid gap-10 md:grid-cols-[320px_1fr]">
        <div className="profile-photo"><Image src="/studio/console.webp" fill sizes="(min-width: 768px) 320px, 95vw" alt="Analogue recording console" /></div>
        <div className="flex flex-col justify-end">
          <ul className="mb-4 flex flex-wrap gap-2 text-sm">
            {t.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-3 py-1 text-muted">{tag}</li>
            ))}
          </ul>
          <h1 className="font-display text-5xl tracking-tight md:text-7xl">{t.name}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{t.bio}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <SamplePlayer name={t.name} src={t.sampleUrl} />
            <Link href={`/plan?talent=${t.slug}`} className="btn">Plan an event with {t.name.replace("Sir ", "")}</Link>
          </div>
        </div>
      </header>

      <div className="profile-tools mt-12">
        <AvailabilityCalendar name={t.name} slug={t.slug} booked={t.booked} />
        <section aria-labelledby="quote" className="tool-card">
          <h2 id="quote" className="font-display text-3xl tracking-tight">Request a quote</h2>
          <p className="mt-3 text-muted">Every event and script is different. Message us for a quote.</p>
          <div className="mt-5"><ContactLinks /></div>
        </section>
      </div>
    </div>
  );
}
