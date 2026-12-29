// The 2:1 photo also appears on the homepage and industry cards.
export function caseStudyImage(slug: string) {
  // Use a distinct URL for the revised BLE cover so optimized cards refresh too.
  const file = slug === "ble-module-sdk-validation" ? "ble-evaluation-board-farms.webp" : "hero.webp";
  return `/resources/case-studies/${slug}/${file}`;
}

export function caseStudyArtwork(slug: string) {
  const base = `/resources/case-studies/${slug}`;
  return {
    photo: caseStudyImage(slug),
    illustration: `${base}/technical.webp`,
    diagram: `${base}/workflow.svg`,
  };
}
