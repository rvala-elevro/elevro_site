// This module runs in the registration route. The browser imports the report type only.
import { budget, capacity, decisionCount, fansPerMinute, play, showtime, type Night, type Pick, type Run } from "./first-note";
import { serviceLinks } from "./service-catalog";

const lessons: Record<string, string> = {
  spares: "A spare reader cuts a swap from three minutes to one. That investment pays off only if the team actually swaps readers.",
  people: "Extra staff can reroute the line in a minute. They cannot restore a failed reader, so the other lanes still take the load.",
  reserve: "Keeping cash free works if the reader restarts. Emergency equipment or staffing costs more once the crowd arrives.",
  desk: "Staff verified the transfer, but both friends had to leave the line. Give gate staff access to the live transfer record.",
  refresh: "Signing in again refreshed the name. A live ownership check at the gate avoids making the customer fix stale app data.",
  registry: "You verified ownership directly with the venue. A cached name on a phone can lag behind a transfer.",
  charge: "Waiting for a battery charge preserved the pass but tied entry to one device. Staff could have replaced it after checking ID.",
  replace: "You cancelled the original and issued one replacement. The old pass stays invalid even if the phone comes back online.",
  escort: "A supervisor verified the booking but had to leave another lane. A replacement kiosk would free up that person.",
  text: "The text arrived. The link still needed data, so Maya had to find Wi-Fi. Offer a pass that opens offline.",
  wifi: "Guest Wi-Fi worked but added a sign-in step. Saving the ticket at checkout would have avoided that delay.",
  wallet: "Maya could display her pass offline while the reader verified it online. Test these two connections independently.",
  repair: "Restarting cost nothing at the gate, but the lane stood still for four minutes. Include the cost of holding the show in the recovery plan.",
  swap: "Replacing the reader restored the lane’s full capacity. Rehearse the handoff before doors open so staff know when to switch.",
  redirect: "Moving the queue reopened the flow, but the other lanes had to absorb it. Monitor their wait times before redirecting more fans.",
  retry: "The same scan number recovered the original approval without admitting anyone twice. Preserve that number across retries.",
  rescan: "The second scan said “already used.” Reusing the first scan number would have recovered the approval without a staff lookup.",
  audit: "Staff checked whether the gate opened. Automate the original approval lookup and reserve manual review for conflicting records.",
  start: "You kept the promise to the seated audience. Fans still outside missed the opening, so an earlier intervention would have mattered.",
  pause: "Two extra minutes let 120 more people in. Each of those places cost $2, while everyone already seated also waited.",
  all: "You waited until the last fan entered. Every minute saved at the gate can reduce the cost of a full house by $120.",
};

function outcome(run: Run) {
  const outside = (run.queue - run.hold) * fansPerMinute;
  const opening = showtime + run.hold;
  return {
    arrival: run.arrival, opening, margin: opening - run.arrival,
    inside: capacity - outside, spent: run.spent, delay: run.hold,
  };
}

type Outcome = ReturnType<typeof outcome>;

// Compare explicit goals in order. Avoid assigning a made-up leadership score.
function compare(a: Outcome, b: Outcome) {
  return Math.max(0, a.spent - budget) - Math.max(0, b.spent - budget)
    || Number(a.margin < 0) - Number(b.margin < 0)
    || b.inside - a.inside || a.delay - b.delay || a.spent - b.spent || a.arrival - b.arrival;
}

export function analyze(night: Night, picks: Pick[]) {
  if (picks.length !== decisionCount) throw new Error("Incomplete round");
  const run = play(night, picks);
  const actual = outcome(run);
  const reviews = run.answers.map(({ question, title, choice }, index) => {
    const options = play(night, picks.slice(0, index)).current!.options;
    if (question === "route") {
      // Changing gates changes the next incident. Only compare the known travel time.
      const [fastest, second] = options.sort((a, b) => a.minutes! - b.minutes!);
      const keep = choice.id === fastest.id;
      const other = keep ? second : fastest;
      return {
        title, selected: choice.label, keep,
        lesson: `Walking and waiting at ${choice.label} took ${choice.minutes} minutes. ${other.label} would take ${other.minutes}. ${keep ? "You picked the fastest route." : "Check both the walk and the line before routing a fan."} Each gate has a different ticket problem.`,
      };
    }

    // Keep the other five actions fixed, including the original opening policy.
    // If "wait for everyone" was chosen, the resulting hold is recalculated too.
    const [alternative] = options.filter(option => option.id !== choice.id).map(option => {
      const changed = picks.map((pick, i) => i === index ? { ...pick, id: option.id } : pick);
      return { label: option.label, ...outcome(play(night, changed)) };
    }).sort(compare);

    return {
      title, selected: choice.label, lesson: lessons[choice.id],
      keep: compare(actual, alternative) <= 0, alternative,
    };
  });

  const comparable = reviews.flatMap((review, index) =>
    review.alternative ? [{ index, ...review.alternative }] : []);
  const best = comparable.sort(compare)[0];
  const service = actual.spent > budget ? serviceLinks.strategy : actual.margin < 0 ? serviceLinks.digital
    : actual.inside < capacity ? serviceLinks.embedded : serviceLinks.quality;
  return { actual, reviews, highlight: best.index, service };
}

export type FirstNoteReport = ReturnType<typeof analyze>;
