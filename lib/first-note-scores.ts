import { play, type Night, type Pick } from "./first-note";
import { scoreKey, type PublicScore } from "./first-note-card";
import { outcome } from "./first-note-report";

// Enumerate the small, finite set of possible scores once per server instance.
// Identical outcomes share a URL. There is no lookup against the registrations table.
let scores: Map<string, PublicScore> | undefined;

export function publicScore(key: string) {
  if (!/^\d{4,5}-\d{1,4}-\d{1,2}$/.test(key)) return;
  if (!scores) {
    const results = new Map<string, PublicScore>();
    function visit(night: Night, picks: Pick[]) {
      const run = play(night, picks);
      if (run.current) {
        for (const { id } of run.current.options) visit(night, [...picks, { id, tech: false }]);
      } else {
        const { inside, spent, delay } = outcome(run);
        const score = { inside, spent, delay };
        results.set(scoreKey(score), score);
      }
    }
    visit("train", []);
    visit("rain", []);
    scores = results;
  }
  return scores.get(key);
}
