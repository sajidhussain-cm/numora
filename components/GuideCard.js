import Link from "next/link";

// Photo-led card for the three long-form guides (Ledger guide-card anatomy:
// photo, kicker, title, standfirst, read link). Photos are self-hosted in
// /public/images — the same images approved in the design previews.
const GUIDE_IMAGES = {
  "how-compound-interest-works": {
    src: "/images/seedling.jpg",
    alt: "A seedling growing out of a pile of coins",
  },
  "bmi-explained-honestly": {
    src: "/images/papers.jpg",
    alt: "Reviewing paperwork with a calculator close at hand",
  },
  "how-gpa-is-calculated-and-how-to-raise-it": {
    src: "/images/planner.jpg",
    alt: "A paper planner open beside a cup of coffee",
  },
};

export default function GuideCard({ guide }) {
  const img = GUIDE_IMAGES[guide.slug];
  return (
    <Link href={`/guides/${guide.slug}`} className="guide-card">
      {img ? <img src={img.src} alt={img.alt} loading="lazy" /> : null}
      <span className="gc-body">
        <span className="kicker">
          {guide.category} · {guide.readingTime}
        </span>
        <h3>{guide.title}</h3>
        <p>{guide.description}</p>
        <span className="go">Read the guide →</span>
      </span>
    </Link>
  );
}
