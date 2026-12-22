import { budget, capacity, concertTime, dollars, showtime } from "./first-note";
import type { FirstNoteReport } from "./first-note-report";
import { firstNote } from "./resource-navigation";

export type PublicScore = Pick<FirstNoteReport["actual"], "inside" | "spent" | "delay">;

export function scoreKey({ inside, spent, delay }: PublicScore) {
  return [inside, spent, delay].join("-");
}

export const resultCampaign = "?utm_source=linkedin&utm_medium=organic_social&utm_campaign=product_launch_quiz&utm_content=result_card";

export function scoreCard(score: PublicScore) {
  const { inside, spent, delay } = score;
  const fans = inside.toLocaleString("en-US");
  const start = concertTime(showtime + delay);
  const cost = dollars(spent);
  const balance = budget - spent;
  const lineOne = inside === capacity ? "Full house." : delay === 0 ? "Right on time." : fans + " fans in.";
  const lineTwo = balance > 0 ? dollars(balance) + " to spare."
    : balance === 0 ? "On budget." : dollars(-balance) + " over budget.";
  const path = firstNote.href + "/results/" + scoreKey(score);
  const title = lineOne + " " + lineTwo + " | Elevro Product Launch Quiz";
  const summary = fans + " of 10,000 fans inside by " + start + " with " + cost + " spent.";
  const challenge = "How many fans could you get inside by 8 PM on a $1,000 budget?";
  const tradeoff = inside === capacity
    ? "Everyone heard the first note. Was the wait worth it?"
    : (capacity - inside).toLocaleString("en-US") + " fans missed the opening. Would you have waited longer?";
  const caption = "10,000 fans. An 8 PM show. A $1,000 budget.\n\n" +
    "My show started at " + start + " with " + fans + " fans inside. I spent " + cost +
    ". " + tradeoff + "\n\nTry Elevro’s 90-second Product Launch Quiz.";
  return { fans, start, cost, lineOne, lineTwo, path, title, summary, challenge, caption };
}
