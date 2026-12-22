import { serviceLinks } from "./service-catalog";

export const showtime = 8 * 60;
export const budget = 1000;
export const decisionCount = 6;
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
  note: string;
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
  const incident = night === "rain" ? "Rain will send everyone under cover." : "Two trains are due at once.";
  return {
    id: "budget",
    title: "What’s your backup plan?",
    prompt: `${incident} You have $1,000 for a sold-out show. What do you book before the rush?`,
    tech: `${incident} You have $1,000 for peak load and recovery. Where do you add redundancy?`,
    options: [
      { id: "spares", label: "Spare scanners", plain: "Keep spare scanners ready", tech: "Pre-provision standby readers", cost: 300, note: "A spare can replace a failed reader in one minute." },
      { id: "people", label: "Extra staff", plain: "Station extra staff between gates", tech: "Staff a manual failover lane", cost: 200, note: "A team on standby can redirect fans without a call-out fee." },
      { id: "reserve", label: "Cash reserve", plain: "Wait until a problem appears", tech: "Use on-demand support", cost: 0, note: "You kept the full reserve, but emergency help takes longer." },
    ],
  };
}

function route(night: Night): Scene {
  const waits = night === "train" ? [6, 1, 0] : [3, 4, 1];
  return {
    id: "route",
    title: "Which gate for Maya?",
    prompt: "Maya has ten minutes. Your app predicts the line when she arrives. Which route do you recommend?",
    tech: "The forecast gives queue size on arrival. Include walking time and each gate’s scan rate.",
    options: waits.map((wait, i) => {
      const walk = 1 + 2 * i;
      const rate = [10, 12, 8][i];
      return {
        id: ["a", "b", "c"][i], label: `Gate ${"ABC"[i]}`,
        plain: `${walk} min walk + ${wait ? wait + " min wait" : "no wait"}`,
        tech: `${walk} min walk · ${wait * rate} fans at ${rate}/min`,
        minutes: walk + wait,
        note: walk + wait === 4 ? "The walk and queue together made this the fastest route." : `Gate ${night === "train" ? "B" : "A"} took just four minutes including the wait.`,
      };
    }),
  };
}

function ticket(gate: string): Scene {
  if (gate === "a") return {
    id: "transfer",
    title: "Two names, one ticket.",
    prompt: "At Gate A, Maya’s app still shows the friend who sent her the ticket. How do you confirm it belongs to her?",
    tech: "The app cached the previous ticket holder. The transfer service is online. Which source should the reader use?",
    options: [
      { id: "desk", label: "Box office", plain: "Send both friends to the box office", tech: "Reissue the pass after a manual audit", minutes: 4, note: "Staff confirmed the transfer, but both friends left the line." },
      { id: "refresh", label: "App refresh", plain: "Ask Maya to sign in again", tech: "Refresh the app session and resync", minutes: 3, note: "Signing in refreshed the name, at the cost of a longer wait." },
      { id: "registry", label: "Transfer check", plain: "Check the venue’s transfer record", tech: "Query the authoritative transfer API", minutes: 1, note: "The venue verified current ownership directly, even with stale app data." },
    ],
  };
  if (gate === "c") return {
    id: "battery",
    title: "Her phone just died.",
    prompt: "At Gate C, Maya has ID and her booking number. How do you help her without creating a second usable ticket?",
    tech: "Her device is offline. Staff verified identity. How do you recover access while preserving a single valid credential?",
    options: [
      { id: "charge", label: "Charging point", plain: "Charge the phone at the kiosk", minutes: 4, note: "The original ticket worked once the phone restarted." },
      { id: "replace", label: "Replacement pass", plain: "Cancel the old pass and print a new one", tech: "Atomically revoke and reissue at the kiosk", minutes: 1, note: "One valid pass remained, even after the phone came back online." },
      { id: "escort", label: "Staff escort", plain: "Have a supervisor verify entry in person", tech: "Reconcile the booking at a staffed reader", minutes: 3, note: "The supervisor verified the booking but had to leave another lane." },
    ],
  };
  return {
    id: "signal",
    title: "No mobile data at Gate B.",
    prompt: "Maya can still get texts. The gate scanner is online. Which feature gets her ticket on screen fastest?",
    tech: "SMS works. The reader can check validity with the server. How should the app present the pass?",
    options: [
      { id: "text", label: "Text link", plain: "Text her a link to the ticket", tech: "Send a fresh ticket URL by SMS", minutes: 4, note: "The text arrived, but the link still needed data. Maya had to find Wi-Fi." },
      { id: "wifi", label: "Guest Wi-Fi", plain: "Connect to the venue’s Wi-Fi", tech: "Fetch the pass after Wi-Fi sign-in", minutes: 2, note: "Signing in worked, but a saved pass would have opened instantly." },
      { id: "wallet", label: "Wallet pass", plain: "Open the pass saved at checkout", tech: "Render a locally stored wallet pass", minutes: 0, note: "The phone displayed the pass offline. The reader checked it online." },
    ],
  };
}

function outage(plan: string): Scene {
  const spare = plan === "spares";
  const staffed = plan === "people";
  return {
    id: "outage",
    title: "A reader goes dark.",
    prompt: `${spare ? "Your spare is ready." : staffed ? "Your extra staff are on site." : "You kept the full reserve."} A whole lane stops. How do you get people moving?`,
    tech: "One reader has failed. Replacement restores full capacity. Rerouting shifts load to the remaining lanes.",
    options: [
      { id: "repair", label: "Restart", plain: "Restart the reader · 4 min", tech: "Recover in place · 4 min", minutes: 4, cost: 0, queue: 6, note: "The restart kept costs down but left a six-minute queue at showtime." },
      { id: "swap", label: "Reader swap", plain: spare ? "Swap in your spare · 1 min" : "Call in a replacement · 3 min", minutes: spare ? 1 : 3, cost: spare ? 0 : 500, queue: 3, note: "Restoring the lane left just three minutes of queue at showtime." },
      { id: "redirect", label: "Reroute", plain: staffed ? "Use your extra staff · 1 min" : "Call in extra staff · 2 min", minutes: staffed ? 1 : 2, cost: staffed ? 0 : 300, queue: 4, note: "Redistributing the line helped Maya, but other lanes absorbed four minutes of waiting." },
    ],
  };
}

const scanner: Scene = {
  id: "scan",
  title: "One scan. No reply.",
  prompt: "The scanner sent Maya’s ticket, but the reply got lost. The gate stayed shut. How do you check her in just once?",
  tech: "Check-in committed, but the reader timed out. The API stores results by request ID. How should the reader recover?",
  options: [
    { id: "retry", label: "Same scan", plain: "Ask again with the original scan number", tech: "Retry with the original idempotency key", minutes: 1, note: "The server returned the first approval without recording a second entry." },
    { id: "rescan", label: "Fresh scan", plain: "Start a fresh scan at the next reader", tech: "Resubmit with a new request ID", minutes: 3, note: "A new scan said “already used.” Staff retrieved the original approval." },
    { id: "audit", label: "Manual check", plain: "Ask staff to check the entry record", tech: "Reconcile the entry log and gate sensor", minutes: 5, note: "Staff confirmed the gate never opened. Retrying the first request would have been faster." },
  ],
};

const fansPerMinute = 60;
const holdCost = 120;

function opening(queue: number, arrival: number): Scene {
  const crowd = queue * fansPerMinute;
  return {
    id: "opening",
    title: "Does the band wait?",
    prompt: `Maya’s due in at ${concertTime(arrival)}. At 8 PM, ${crowd} fans will still be outside. Each extra minute lets 60 in and costs $120.`,
    tech: `Maya’s ETA is ${concertTime(arrival)}. The 8 PM backlog is ${crowd} fans. Throughput is 60/min. Delay costs $120/min. What do you tell the promoter?`,
    options: [
      { id: "start", label: "On schedule", plain: "Start at 8 PM as promised", cost: 0, hold: 0, note: "You honored the start time for fans already inside." },
      { id: "pause", label: "Short hold", plain: "Hold for 2 minutes", cost: 2 * holdCost, hold: 2, note: "Another 120 fans heard the opening song from inside." },
      { id: "all", label: "Full house", plain: `Wait ${queue} minutes for everyone`, cost: queue * holdCost, hold: queue, note: "Everyone heard the first note. The entire audience waited for the last arrivals." },
    ],
  };
}

// Replay the same decisions on the client and server. No browser-supplied
// labels, timings, scores or prices are trusted when saving a submission.
export function play(night: Night, picks: Pick[]) {
  const answers: Answer[] = [];
  let arrival = showtime - 10;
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
      case 5: current = opening(queue, arrival); break;
      default: current = undefined;
    }
  }

  const outside = (queue - hold) * fansPerMinute;
  const extraCost = (queue - hold) * holdCost;
  const margin = showtime + hold - arrival;
  const service = spent > budget ? serviceLinks.strategy : margin < 0 ? serviceLinks.digital
    : outside > 0 ? serviceLinks.embedded : serviceLinks.quality;
  return { current, answers, arrival, spent, outside, margin, hold, extraCost, service };
}

export type Run = ReturnType<typeof play>;
