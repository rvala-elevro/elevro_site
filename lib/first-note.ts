export const showtime = 8 * 60;
export const startTime = showtime - 10;
export const budget = 1000;
export const decisionCount = 6;
export const legacyRegistrationConsent = "I agree that Elevro may save my name, email and six decisions to provide and review this report.";
export const registrationConsent = "I agree that Elevro may save my details, six decisions and campaign source to provide my report and measure quiz activity.";
export const marketingConsent = "Email me occasional product engineering insights from Elevro.";
export const capacity = 10000;
export type Night = "train" | "rain";
export type Pick = { id: string; tech: boolean };

export function concertTime(minutes: number) {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")} PM`;
}

export function dollars(value: number) {
  return "$" + value.toLocaleString("en-US");
}

type Option = {
  id: string;
  label: string;
  plain: string;
  tech?: string;
  cost?: number;
  minutes?: number;
  hold?: number;
  queue?: number;
};

type Scene = {
  id: string;
  title: string;
  prompt: string;
  tech: string;
  options: Option[];
};

type Answer = {
  question: string;
  title: string;
  prompt: string;
  choice: Option;
  tech: boolean;
};

// All time, spend and queue figures belong to this fictional concert.
function backup(night: Night): Scene {
  const incident = night === "rain" ? "Rain is pushing the crowd under cover." : "Two trains arrive at once.";
  return {
    id: "budget",
    title: "What’s your backup plan?",
    prompt: `${incident} How do you prepare?`,
    tech: `${incident} How will you handle peak load if a reader fails?`,
    options: [
      { id: "spares", label: "Spare scanners", plain: "Reserve spare scanners", tech: "Set up standby readers", cost: 300 },
      { id: "people", label: "Extra staff", plain: "Bring in extra staff", tech: "Staff a manual failover lane", cost: 200 },
      { id: "reserve", label: "Cash reserve", plain: "Keep the money in reserve", tech: "Use on-demand support", cost: 0 },
    ],
  };
}

function route(night: Night): Scene {
  const waits = night === "train" ? [6, 1, 0] : [3, 4, 1];
  return {
    id: "route",
    title: "Which gate gets Maya in fastest?",
    prompt: "Maya has ten minutes. The app shows the walk and the expected wait at each gate.",
    tech: "Add walking time to the time each gate needs to scan its queue.",
    options: waits.map((wait, i) => {
      const walk = 1 + 2 * i;
      const rate = [10, 12, 8][i];
      return {
        id: ["a", "b", "c"][i], label: `Gate ${"ABC"[i]}`,
        plain: `${walk} min walk + ${wait ? wait + " min wait" : "no wait"}`,
        tech: `${walk} min walk · ${wait * rate} fans at ${rate}/min`,
        minutes: walk + wait,
      };
    }),
  };
}

function ticket(gate: string): Scene {
  if (gate === "a") return {
    id: "transfer",
    title: "Two names, one ticket.",
    prompt: "Maya’s pass shows her friend’s name. How will Gate A confirm the transfer?",
    tech: "The app cached the previous ticket holder. The transfer service is online. Which source should the reader use?",
    options: [
      { id: "desk", label: "Box office", plain: "Send both friends to the box office", tech: "Reissue the pass after a manual audit", minutes: 4 },
      { id: "refresh", label: "App refresh", plain: "Ask Maya to sign in again", tech: "Refresh the app session and resync", minutes: 3 },
      { id: "registry", label: "Transfer check", plain: "Check the venue’s transfer record", tech: "Query the authoritative transfer API", minutes: 1 },
    ],
  };
  if (gate === "c") return {
    id: "battery",
    title: "Her phone just died.",
    prompt: "Maya has ID and a booking number at Gate C. How do you let her in and keep just one ticket valid?",
    tech: "Her device is offline. Staff verified identity. How do you recover access while preserving a single valid credential?",
    options: [
      { id: "charge", label: "Charging point", plain: "Charge the phone at the kiosk", minutes: 4 },
      { id: "replace", label: "Replacement pass", plain: "Cancel the old pass and print a new one", tech: "Atomically revoke and reissue at the kiosk", minutes: 1 },
      { id: "escort", label: "Staff escort", plain: "Have a supervisor verify entry in person", tech: "Reconcile the booking at a staffed reader", minutes: 3 },
    ],
  };
  return {
    id: "signal",
    title: "No mobile data at Gate B.",
    prompt: "The scanner is online. Maya can get texts. How can she show her pass fastest?",
    tech: "SMS works. The reader can check validity with the server. How should the app present the pass?",
    options: [
      { id: "text", label: "Text link", plain: "Text her a link to the ticket", tech: "Send a fresh ticket URL by SMS", minutes: 4 },
      { id: "wifi", label: "Guest Wi-Fi", plain: "Connect to the venue’s Wi-Fi", tech: "Fetch the pass after Wi-Fi sign-in", minutes: 2 },
      { id: "wallet", label: "Wallet pass", plain: "Open the pass saved at checkout", tech: "Render a locally stored wallet pass", minutes: 0 },
    ],
  };
}

function outage(plan: string): Scene {
  const spare = plan === "spares";
  const staffed = plan === "people";
  return {
    id: "outage",
    title: "A reader goes dark.",
    prompt: `${spare ? "Your spare is ready." : staffed ? "Your extra staff are on site." : "You kept the full reserve."} How do you reopen the lane?`,
    tech: "One reader has failed. Replacement restores full capacity. Rerouting shifts load to the remaining lanes.",
    options: [
      { id: "repair", label: "Restart", plain: "Restart the reader · 4 min", tech: "Recover in place · 4 min", minutes: 4, cost: 0, queue: 6 },
      { id: "swap", label: "Reader swap", plain: spare ? "Swap in your spare · 1 min" : "Replace it · 3 min", minutes: spare ? 1 : 3, cost: spare ? 0 : 500, queue: 3 },
      { id: "redirect", label: "Reroute", plain: staffed ? "Use your extra staff · 1 min" : "Call in extra staff · 2 min", minutes: staffed ? 1 : 2, cost: staffed ? 0 : 300, queue: 4 },
    ],
  };
}

const scanner: Scene = {
  id: "scan",
  title: "One scan. No reply.",
  prompt: "The gate stays shut after Maya scans her pass. How do you confirm entry just once?",
  tech: "Check-in committed, but the reader timed out. The API stores results by request ID. How should the reader recover?",
  options: [
    { id: "retry", label: "Same scan", plain: "Ask again with the original scan number", tech: "Retry with the original idempotency key", minutes: 1 },
    { id: "rescan", label: "Fresh scan", plain: "Start a fresh scan at the next reader", tech: "Resubmit with a new request ID", minutes: 3 },
    { id: "audit", label: "Manual check", plain: "Ask staff to check the entry record", tech: "Reconcile the entry log and gate sensor", minutes: 5 },
  ],
};

export const fansPerMinute = 60;
export const holdCost = 120;

function opening(queue: number): Scene {
  const crowd = queue * fansPerMinute;
  return {
    id: "opening",
    title: "Does the band wait?",
    prompt: `At 8 PM, ${crowd} fans will still be outside. Each extra minute lets 60 in and costs $120.`,
    tech: `The 8 PM backlog is ${crowd} fans. Throughput is 60/min. Delay costs $120/min. What do you tell the promoter?`,
    options: [
      { id: "start", label: "On schedule", plain: "Start at 8 PM", cost: 0, hold: 0 },
      { id: "pause", label: "Short hold", plain: "Hold for 2 minutes", cost: 2 * holdCost, hold: 2 },
      { id: "all", label: "Full house", plain: `Wait ${queue} minutes for everyone`, cost: queue * holdCost, hold: queue },
    ],
  };
}

// Replay the same decisions on the client and server. No browser-supplied
// labels, timings, scores or prices are trusted when saving a submission.
export function play(night: Night, picks: Pick[]) {
  const answers: Answer[] = [];
  let arrival = startTime;
  let spent = 0;
  let queue = 0;
  let hold = 0;
  let current: Scene | undefined = backup(night);

  for (const pick of picks) {
    const choice: Option | undefined = current?.options.find((option: Option) => option.id === pick.id);
    if (!choice || !current) throw new Error("Invalid decision");
    answers.push({ question: current.id, title: current.title, prompt: pick.tech ? current.tech : current.prompt, choice, tech: pick.tech });
    arrival += choice.minutes ?? 0;
    spent += choice.cost ?? 0;
    queue = Math.max(choice.queue ?? queue, arrival - showtime);
    hold = choice.hold ?? 0;
    switch (answers.length) {
      case 1: current = route(night); break;
      case 2: current = ticket(choice.id); break;
      case 3: current = outage(picks[0].id); break;
      case 4: current = scanner; break;
      case 5: current = opening(queue); break;
      default: current = undefined;
    }
  }

  return { current, answers, arrival, spent, queue, hold };
}

export type Run = ReturnType<typeof play>;
