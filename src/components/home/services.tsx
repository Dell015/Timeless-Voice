import Link from "next/link";

export function Services() {
  return (
    <section id="services" className="section-wash">
      <div className="wrap chapter section-split">
        <h2 className="display-title">Services</h2>
        <div>
          <ul className="home-service-summary">
            <li><strong>Event hosting</strong><span>Weddings, debuts, corporate and community events.</span></li>
            <li><strong>Voice-over</strong><span>Narration, advertising, character voices and audio projects.</span></li>
          </ul>
          <Link href="/services" className="text-link mt-4">View all services</Link>
        </div>
      </div>
    </section>
  );
}
