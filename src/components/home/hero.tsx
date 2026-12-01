import Link from "next/link";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-content">
        <div className="hero-copy">
          <h1>Event hosting.<br />Voice-over.</h1>
          <p className="hero-description">Sander hosts events and records voice-over in Tuguegarao, Cagayan and Isabela.</p>
          <div className="hero-actions">
            <Link href="/plan?talent=sander" className="btn">Book Sander</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
