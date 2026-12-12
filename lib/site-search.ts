export type SearchEntry = {
  title: string;
  href: string;
  sectionId?: string;
  category: string;
  keywords?: string;
};

function normalize(text: string) {
  return text.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function searchPages(entries: SearchEntry[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return [];

  const words = phrase.split(" ");
  return entries.flatMap((entry) => {
    const title = normalize(entry.title);
    const searchable = normalize(`${entry.title} ${entry.category} ${entry.keywords ?? ""}`);
    if (!words.every((word) => searchable.includes(word))) return [];
    const score = (title === phrase ? 12 : title.includes(phrase) ? 6 : 0) +
      words.filter((word) => title.includes(word)).length;
    return [{ entry, score }];
  }).sort((left, right) => right.score - left.score).map(({ entry }) => entry);
}
