import type { Metadata } from "next";
import Link from "next/link";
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
  return t ? { title: t.name, description: t.bio } : {};
}

export default async function TalentPage({ params }: PageProps<"/talent/[slug]">) {
  const { slug } = await params;
  const t = talents.find((x) => x.slug === slug);
  if (!t) notFound();

  return (
    <div className="wrap chapter">
      <header>
        <Link href="/" className="text-link mb-4">Home</Link>
        <h1 className="display-title">{t.name}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted">{t.bio}</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          {t.sampleUrl && <SamplePlayer name={t.name} src={t.sampleUrl} />}
          <Link href={`/plan?talent=${t.slug}`} className="btn">Book {t.name}</Link>
        </div>
      </header>

      <div className="profile-tools mt-12">
        <AvailabilityCalendar name={t.name} slug={t.slug} booked={t.booked} />
        <section aria-labelledby="quote" className="tool-card">
          <h2 id="quote" className="font-display text-3xl tracking-tight">Request a quote</h2>
          <p className="mt-4 text-muted">Every event and script is different. Message us for a quote.</p>
          <div className="mt-6"><ContactLinks /></div>
        </section>
      </div>
    </div>
  );
}
