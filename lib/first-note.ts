import { serviceLinks } from "./service-catalog";

// These are story times. Reading, switching views and going back cost no time.
export const showtime = 8 * 60;
export const startTime = showtime - 8;

export function concertTime(minutes: number) {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")} PM`;
}

export type Choice = {
  label: string;
  plain: string;
  technical: string;
  minutes: number;
  outcome: string;
  insight: string;
};

type Decision = {
  title: (gate: string) => string;
  plain: string;
  technical: string;
  choices: Choice[];
  service: (typeof serviceLinks)[keyof typeof serviceLinks];
};

export const decisions: Decision[] = [
  {
    title: () => "Which gate is fastest?",
    plain: "Your app predicts how long Maya will wait when she reaches each gate. Which route should it recommend?",
    technical: "Your model predicts the queue on arrival. Given each gate’s scan rate, which route has the lowest total travel time?",
    choices: [
      {
        label: "Gate A",
        plain: "1 min walk + 6 min wait",
        technical: "1 min walk · 60 fans at 10/min",
        minutes: 7,
        outcome: "The nearest gate had the longest line. Gate B would have saved three minutes.",
        insight: "Distance alone missed a six-minute queue. Gate B cut total travel time from seven minutes to four.",
      },
      {
        label: "Gate B",
        plain: "3 min walk + 1 min wait",
        technical: "3 min walk · 12 fans at 12/min",
        minutes: 4,
        outcome: "A longer walk paid off. Counting the wait as well as the walk saved Maya time.",
        insight: "Three minutes on foot plus 12 fans at 12 per minute beat both the nearest and the emptiest gate.",
      },
      {
        label: "Gate C",
        plain: "5 min walk + no wait",
        technical: "5 min walk · 0 fans at 8/min",
        minutes: 5,
        outcome: "No line, but a long walk. Even with a short wait, Gate B was a minute faster.",
        insight: "The shortest queue didn’t minimize travel time. Gate B’s three-minute walk and one-minute wait won.",
      },
    ],
    service: serviceLinks.ai,
  },
  {
    title: (gate) => `No mobile data at ${gate}.`,
    plain: "Maya can still get texts. The gate scanner is online. Which feature gets her ticket on screen fastest?",
    technical: "SMS still works. The scanner can check validity and prior use with the server. How should the app present the pass?",
    choices: [
      {
        label: "Text link",
        plain: "Send a link to reopen the ticket.",
        technical: "Send an SMS with a fresh ticket URL.",
        minutes: 4,
        outcome: "The link arrived, but Maya had to find Wi-Fi. A saved pass would have opened offline.",
        insight: "SMS delivered the URL, but fetching the pass still required data. Store the pass itself at checkout.",
      },
      {
        label: "Guest Wi-Fi",
        plain: "Connect to the venue’s free Wi-Fi.",
        technical: "Fetch the pass after Wi-Fi sign-in.",
        minutes: 2,
        outcome: "Signing in worked, but a pass saved before arrival would have opened instantly.",
        insight: "The Wi-Fi login added a network dependency at the gate. A local pass avoids it.",
      },
      {
        label: "Wallet pass",
        plain: "Open the pass saved at checkout.",
        technical: "Render a locally stored wallet pass.",
        minutes: 0,
        outcome: "Maya opened her pass offline. The connected scanner could still check it.",
        insight: "The phone displayed the pass locally. The reader checked its current status against the server.",
      },
    ],
    service: serviceLinks.digital,
  },
  {
    title: () => "One scan. No reply.",
    plain: "The scanner sent Maya’s ticket, but the reply got lost. The gate stayed shut. What’s the quickest way to check her in just once?",
    technical: "Check-in committed, but the reader timed out and the gate stayed shut. The API stores results by request ID. How should the reader recover?",
    choices: [
      {
        label: "Same scan",
        plain: "Ask again using the original scan number.",
        technical: "Retry with the original idempotency key.",
        minutes: 1,
        outcome: "The server returned the first approval. The gate opened without recording a second entry.",
        insight: "The API replayed the stored response for the same key. One check-in, even after a lost reply.",
      },
      {
        label: "Fresh scan",
        plain: "Start a new scan at the next reader.",
        technical: "Resubmit with a new request ID.",
        minutes: 3,
        outcome: "The new scan said “already used.” Staff found the original approval that a retry could have retrieved.",
        insight: "A new ID triggered the duplicate ticket check. Retrying the original ID would have returned the approval.",
      },
      {
        label: "Help desk",
        plain: "Have staff check the entry record.",
        technical: "Reconcile the entry log with the gate sensor manually.",
        minutes: 5,
        outcome: "Staff confirmed the gate never opened. Reusing the first scan number would have been faster.",
        insight: "Manual reconciliation worked. Replaying the request with its original key would have recovered the same result.",
      },
    ],
    service: serviceLinks.embedded,
  },
];

// Point to the engineering discipline that could recover the most time.
export function relatedService(answers: Choice[]) {
  let service: Decision["service"] = serviceLinks.strategy;
  let largestDelay = 0;
  answers.forEach((answer, index) => {
    const decision = decisions[index];
    const fastest = Math.min(...decision.choices.map((choice) => choice.minutes));
    if (answer.minutes - fastest > largestDelay) {
      largestDelay = answer.minutes - fastest;
      service = decision.service;
    }
  });
  return service;
}
