import { AvailabilityCalendar } from "@/components/availability-calendar";
import { ContactLinks } from "@/components/contact-links";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Voices } from "@/components/home/voices";
import { talents } from "@/data/talents";

export default function Home() {
  const sander = talents[0];
  return <>
    <Hero />
    <Services />
    <Voices />
    <div id="check-a-date" className="wrap chapter">
      <div className="max-w-2xl"><AvailabilityCalendar name={sander.name} slug={sander.slug} booked={sander.booked} /></div>
    </div>
    <section id="contact" className="wrap chapter section-split" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="display-title">Contact</h2>
      <div>
        <p className="mb-6 max-w-lg text-lg text-muted">Every event and script is different. Message us for a quote.</p>
        <ContactLinks />
      </div>
    </section>
  </>;
}
