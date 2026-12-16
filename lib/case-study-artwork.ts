// The 2:1 photo also appears on the homepage and industry cards.
export function caseStudyImage(slug: string) {
  return `/resources/case-studies/${slug}/hero.webp`;
}

export function caseStudyArtwork(slug: string) {
  const base = `/resources/case-studies/${slug}`;
  return {
    photo: caseStudyImage(slug),
    illustration: `${base}/technical.webp`,
    diagram: `${base}/workflow.svg`,
  };
}
