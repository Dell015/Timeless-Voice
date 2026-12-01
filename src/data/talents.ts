export type Talent = {
  slug: string;
  name: string;
  bio: string;
  sampleUrl?: string;
  /** Dates already taken, as "YYYY-MM-DD". Edit this list to update the calendar. */
  booked: string[];
};

export const talents: Talent[] = [
  {
    slug: "sander",
    name: "Sander",
    bio: "Sander hosts weddings, debuts and corporate events in Tuguegarao and across Cagayan and Isabela. His studio services include narration, commercials and character reads.",
    booked: [],
  },
];
