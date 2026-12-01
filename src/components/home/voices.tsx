import Link from "next/link";
import { talents } from "@/data/talents";

export function Voices() {
  const talent = talents[0];
  return (
    <section id="about" className="wrap chapter section-split">
      <h2 className="display-title">About {talent.name}</h2>
      <div>
        <p className="max-w-lg text-lg text-muted">{talent.bio}</p>
        <Link className="text-link mt-4" href={`/talent/${talent.slug}`}>View profile</Link>
      </div>
    </section>
  );
}
