import { track } from "@vercel/analytics";
import { campaignTags, isQuizAttempt, type Campaign } from "./quiz-campaign";

const campaignKey = "elevro:quiz:campaign";
const referralKey = "elevro:quiz:consultation";
let current: Campaign | undefined;

// Last tagged visit wins as a unit. Untagged internal navigation retains it.
export function quizCampaign(): Campaign {
  const tags = campaignTags(new URLSearchParams(window.location.search));
  try {
    if (Object.keys(tags).length) {
      current = tags;
      sessionStorage.setItem(campaignKey, JSON.stringify(tags));
    }
    current ??= campaignTags(JSON.parse(sessionStorage.getItem(campaignKey) || "null"));
  } catch {
    // Private browsing may block storage. The current page can still be attributed.
  }
  return current ?? tags;
}

const events = {
  quiz_start: "First Note started",
  quiz_complete: "First Note completed",
  quiz_registration: "First Note submitted",
  quiz_consultation_click: "First Note consultation clicked",
  quiz_consultation_submitted: "First Note consultation submitted",
  quiz_linkedin_open: "First Note LinkedIn opened",
  quiz_card_download: "First Note card downloaded",
  quiz_caption_copy: "First Note caption copied",
};

export function quizEvent(
  event: keyof typeof events,
  details: { entry?: "homepage" | "quiz page"; night?: "train" | "rain"; tech?: boolean } = {},
  campaign = quizCampaign(),
) {
  const properties = { ...campaign, ...details };
  try {
    track(events[event], properties);
    const host = window as Window & { dataLayer?: object[] };
    // Clear omitted fields so Tag Manager cannot reuse a previous campaign.
    (host.dataLayer ??= []).push({
      event, utm_source: null, utm_medium: null, utm_campaign: null, utm_content: null, utm_term: null,
      ...properties,
    });
  } catch {
    // Reporting must never interfere with registration or a successful enquiry.
  }
}

export function startConsultation(attemptId: string) {
  const campaign = quizCampaign();
  quizEvent("quiz_consultation_click", {}, campaign);
  try {
    sessionStorage.setItem(referralKey, JSON.stringify({ attemptId, campaign, at: Date.now() }));
  } catch { /* The contact form also works without storage. */ }
  void fetch("/api/first-note", {
    method: "PATCH", keepalive: true, headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ attemptId }),
  }).catch(() => {});
}

export function pendingConsultation() {
  if (window.location.pathname !== "/contact-us") return;
  try {
    const referral = JSON.parse(sessionStorage.getItem(referralKey) || "null");
    if (isQuizAttempt(referral?.attemptId) && typeof referral.at === "number" &&
        Date.now() >= referral.at && Date.now() - referral.at < 30 * 60_000) {
      return { attemptId: referral.attemptId, campaign: campaignTags(referral.campaign) };
    }
    sessionStorage.removeItem(referralKey);
  } catch { /* No referral. */ }
}

export function finishConsultation(campaign: Campaign) {
  try { sessionStorage.removeItem(referralKey); } catch { /* Storage unavailable. */ }
  quizEvent("quiz_consultation_submitted", {}, campaign);
}
