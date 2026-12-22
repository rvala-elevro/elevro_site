// This module runs in the registration route. The browser imports the report type only.
import { budget, capacity, concertTime, decisionCount, dollars, fansPerMinute, holdCost, play, showtime, startTime, type Night, type Pick, type Run } from "./first-note";
import { serviceLinks } from "./service-catalog";

const lessons: Record<string, string> = {
  spares: "Your spare cut the replacement time from three minutes to one. It also avoided the emergency callout fee.",
  people: "Your extra staff moved the line in one minute. The other lanes took the load until the reader came back.",
  reserve: "Holding the cash gave you flexibility. Once the crowd arrived, equipment and staff cost more to bring in.",
  desk: "Staff verified the transfer, but both friends had to leave the line. Give gate staff access to the live transfer record.",
  refresh: "Signing in again refreshed the name. A live ownership check at the gate avoids making the customer fix stale app data.",
  registry: "You verified ownership directly with the venue. A cached name on a phone can lag behind a transfer.",
  charge: "Waiting for a battery charge preserved the pass but tied entry to one device. Staff could have replaced it after checking ID.",
  replace: "You cancelled the original and issued one replacement. The old pass stays invalid even if the phone comes back online.",
  escort: "A supervisor verified the booking but had to leave another lane. A replacement kiosk would free up that person.",
  text: "The text arrived. The link still needed data, so Maya had to find Wi-Fi. Offer a pass that opens offline.",
  wifi: "Guest Wi-Fi worked but added a sign-in step. Saving the ticket at checkout would have avoided that delay.",
  wallet: "Maya could display her pass offline while the reader verified it online. Test these two connections independently.",
  repair: "Restarting the reader stopped the line for four minutes. A faster recovery would have kept the queue shorter.",
  swap: "Replacing the reader restored the lane’s full capacity. Rehearse the handoff before doors open so staff know when to switch.",
  redirect: "Moving the queue reopened the flow, but the other lanes had to absorb it. Monitor their wait times before redirecting more fans.",
  retry: "The same scan number recovered the original approval without admitting anyone twice. Preserve that number across retries.",
  rescan: "The second scan said “already used.” Reusing the first scan number would have recovered the approval without a staff lookup.",
  audit: "Staff checked whether the gate opened. Automate the original approval lookup and reserve manual review for conflicting records.",
  start: "Starting on time protected the schedule. Every extra minute would have let 60 more people in at a cost of $120.",
  pause: "Two extra minutes let 120 more people in for $240. A longer wait would have cost another $120 per minute.",
  all: "Waiting for everyone cost $120 per minute. A shorter hold would cut the bill and leave some fans outside for the first song.",
};

export function outcome(run: Run) {
  const outside = (run.queue - run.hold) * fansPerMinute;
  const opening = showtime + run.hold;
  return {
    arrival: run.arrival, opening, margin: opening - run.arrival,
    inside: capacity - outside, spent: run.spent, delay: run.hold,
  };
}

type Outcome = ReturnType<typeof outcome>;

function explain(id: string, picks: Pick[], actual: Outcome, replay: Outcome) {
  const plan = picks[0].id;
  const recovery = picks[3].id;
  if (id === "spares" && recovery !== "swap") return "You paid $300 for a spare reader that stayed in its box. Give staff a clear signal for when to use it.";
  if (id === "people" && recovery !== "redirect") return "You spent $200 on extra staff but kept the crowd in the same lane. Assign someone to redirect the line when a reader fails.";
  if (id === "repair" && plan === "spares") {
    const saved = actual.delay - replay.delay;
    return saved > 0
      ? `Swapping the reader cuts a four-minute stop to one. That saves ${saved} min of show delay at ${dollars(holdCost)} per minute.`
      : "Restarting took four minutes. Your spare was ready in one. Switching readers would have kept the lane moving.";
  }
  if (id === "repair" && plan === "people") return "The restart took four minutes. The staff you had on site could have moved the line in one.";
  if (id === "reserve" && recovery === "repair") return "Restarting the reader used none of your reserve. The trade-off was a four-minute pause at that gate.";
  if (["start", "pause", "all"].includes(id) && actual.margin < 0 && replay.margin >= 0) {
    return `Maya arrived at ${concertTime(actual.arrival)}. Waiting for the queue to clear would have let her and ${replay.inside - actual.inside - 1} other fans hear the first note.`;
  }
  return lessons[id];
}

// Compare explicit goals in order. Avoid assigning a made-up leadership score.
function priority(a: Outcome, b: Outcome): Exclude<keyof Outcome, "opening"> {
  if (Math.max(0, a.spent - budget) !== Math.max(0, b.spent - budget)) return "spent";
  if ((a.margin < 0) !== (b.margin < 0)) return "margin";
  if (a.inside !== b.inside) return "inside";
  if (a.delay !== b.delay) return "delay";
  if (a.spent !== b.spent) return "spent";
  return "arrival";
}

function compare(a: Outcome, b: Outcome) {
  const key = priority(a, b);
  if (key === "margin" || key === "inside") return b[key] - a[key];
  return a[key] - b[key];
}

// Plot durations and missed entries from zero. Comparing clock times or
// nearly full audiences directly would hide a meaningful difference.
function measure(actual: Outcome, other: Outcome) {
  const metric = priority(actual, other);
  function value(result: Outcome) {
    switch (metric) {
      case "inside": return capacity - result.inside;
      case "margin": return Math.max(0, -result.margin);
      case "arrival": return result.arrival - startTime;
      default: return result[metric];
    }
  }
  return { metric, yours: value(actual), replay: value(other) };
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
        comparison: { metric: "route" as const, yours: choice.minutes!, replay: other.minutes! },
        other: other.label,
        lesson: keep
          ? "You found the fastest combination of walking and waiting. Each gate has a different ticket problem, so only travel time is compared."
          : "Add the walk to the wait to find the quickest gate. Changing gates also changes the ticket problem, so only travel time is compared.",
      };
    }

    // Keep the other five actions fixed, including the original opening policy.
    // If "wait for everyone" was chosen, the resulting hold is recalculated too.
    const [alternative] = options.filter(option => option.id !== choice.id).map(option => {
      const changed = picks.map((pick, i) => i === index ? { ...pick, id: option.id } : pick);
      return { label: option.label, ...outcome(play(night, changed)) };
    }).sort(compare);

    return {
      title, selected: choice.label, lesson: explain(choice.id, picks, actual, alternative),
      comparison: measure(actual, alternative), other: alternative.label,
      keep: compare(actual, alternative) <= 0, alternative,
    };
  });

  const comparable = reviews.flatMap((review, index) =>
    review.alternative ? [{ index, ...review.alternative }] : []);
  const best = comparable.sort(compare)[0];
  // A faster gate may be the only remaining improvement, even though it
  // cannot be compared with later outcomes from a different incident.
  const highlight = reviews[best.index].keep && !reviews[1].keep ? 1 : best.index;
  const service = actual.spent > budget ? serviceLinks.strategy : actual.margin < 0 ? serviceLinks.digital
    : actual.inside < capacity ? serviceLinks.embedded : serviceLinks.quality;
  return { actual, reviews, highlight, service };
}

export type FirstNoteReport = ReturnType<typeof analyze>;
