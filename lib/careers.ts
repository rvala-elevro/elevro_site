export const careersPortalUrl = "https://elevrosolutions.keka.com/careers/";

export type CareerOpening = {
  title: string;
  href: string;
  locations: string[];
  experience?: string;
  employment?: string;
};

const openingsUrl = new URL("api/embedjobs/default/active/dc06d700-93f6-44b0-bc8c-3c1b3fffa92b", careersPortalUrl);
const employmentLabels: Record<number, string> = { 1: "Part-time", 2: "Full-time" };

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}

function nonemptyText(value: unknown) {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

function readOpening(value: unknown): CareerOpening | undefined {
  const job = asRecord(value);
  if (!job || typeof job.id !== "number" || !Number.isSafeInteger(job.id) || job.id <= 0) return;
  const title = nonemptyText(job.title);
  if (!title) return;

  const locations = new Set<string>();
  if (Array.isArray(job.jobLocations)) {
    for (const value of job.jobLocations) {
      const location = asRecord(value);
      const city = nonemptyText(location?.city);
      const name = nonemptyText(location?.name);
      const label = [...new Set([name, city].filter((part): part is string => Boolean(part)))].join(", ");
      if (label) locations.add(label);
    }
  }

  const experience = nonemptyText(job.experience);
  return {
    title,
    href: new URL(`jobdetails/${job.id}`, careersPortalUrl).href,
    locations: [...locations],
    experience: experience && /^\d+\s*-\s*\d+$/.test(experience)
      ? `${experience.replace(/\s*-\s*/, "–")} years`
      : experience,
    employment: typeof job.jobType === "number" ? employmentLabels[job.jobType] : undefined,
  };
}

export async function fetchPublicOpenings(signal: AbortSignal): Promise<CareerOpening[]> {
  const response = await fetch(openingsUrl, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal,
  });
  if (!response.ok) throw new Error("Keka response was unsuccessful");

  const data: unknown = await response.json();
  if (!Array.isArray(data)) throw new Error("Keka response was not a job list");

  const openings = data.map(readOpening).filter((job): job is CareerOpening => Boolean(job));
  if (data.length && !openings.length) throw new Error("Keka returned no readable listings");
  return openings;
}
