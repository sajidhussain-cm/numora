export const dynamic = "force-dynamic";
import { SITE_URL } from "../lib/site";
import { CALCULATORS, CATEGORIES } from "../lib/calculators";
import { GUIDES } from "../lib/guides";
import { getSettings } from "../lib/settings";

export default async function sitemap() {
  const settings = await getSettings();
  const enabled = (slug) => settings.calculators[slug]?.enabled !== false;
  // No lastModified (QA finding M8): a uniform generated timestamp is worse
  // than none — omit it until real per-page dates exist.
  const entry = (path, priority, changeFrequency = "monthly") => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1.0, "weekly"),
    entry("/calculators", 0.9, "weekly"),
    ...CATEGORIES.map((c) => entry(`/category/${c.slug}`, 0.8)),
    ...CALCULATORS.filter((c) => enabled(c.slug)).map((c) =>
      entry(`/calculators/${c.slug}`, 0.85)
    ),
    entry("/guides", 0.7),
    ...GUIDES.map((g) => entry(`/guides/${g.slug}`, 0.75)),
    entry("/about", 0.5),
    entry("/contact", 0.5),
    entry("/privacy-policy", 0.3),
    entry("/terms", 0.3),
  ];
}
