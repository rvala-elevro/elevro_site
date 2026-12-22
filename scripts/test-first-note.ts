import { strict as assert } from "node:assert";
import { test } from "node:test";
import { capacity, decisionCount, play, showtime, type Night, type Pick } from "../lib/first-note";
import { analyze } from "../lib/first-note-report";

function choices(ids: string[]) {
  return ids.map((id, index) => ({ id, tech: index % 2 === 0 }));
}

test("a spare reader can save three minutes and $360 when holding for the crowd", () => {
  const picks = choices(["spares", "b", "wallet", "repair", "audit", "all"]);
  const { actual, reviews, highlight } = analyze("train", picks);
  assert.deepEqual(actual, { arrival: 483, opening: 486, margin: 3, spent: 1020, inside: 10000, delay: 6 });
  assert.equal(highlight, 3);
  assert.deepEqual(reviews[3].alternative, {
    label: "Reader swap", arrival: 480, opening: 483, margin: 3, spent: 660, inside: 10000, delay: 3,
  });
  assert.throws(() => analyze("train", picks.slice(1)));
  assert.throws(() => analyze("train", choices(["spares", "c", "wallet", "repair", "audit", "all"])));
});

test("all rounds and one-decision comparisons reproduce their outcomes", () => {
  let rounds = 0;
  function check(night: Night, picks: Pick[]) {
    const run = play(night, picks);
    if (run.current) {
      assert.equal(run.current.options.length, 3);
      for (const { id } of run.current.options) check(night, [...picks, { id, tech: false }]);
      return;
    }
    const { actual, reviews, highlight } = analyze(night, picks);
    assert.equal(reviews.length, decisionCount);
    assert.ok(reviews[highlight].alternative);
    assert.deepEqual(actual, analyze(night, picks.map(pick => ({ ...pick, tech: true }))).actual);
    assert.ok(actual.inside <= capacity && actual.inside >= 0);
    if (actual.inside === capacity) assert.ok(actual.margin >= 0);
    for (const [index, review] of reviews.entries()) {
      assert.ok(review.lesson);
      if (index === 1) {
        assert.equal(review.alternative, undefined, "another gate changes the ticket question");
        continue;
      }
      const other = review.alternative;
      assert.ok(other);
      const options = play(night, picks.slice(0, index)).current!.options;
      const swap = options.find(option => option.label === other.label);
      assert.ok(swap && swap.id !== picks[index].id);
      const replay = play(night, picks.map((pick, i) => i === index ? { ...pick, id: swap.id } : pick));
      assert.equal(other.spent, replay.spent);
      assert.equal(other.arrival, replay.arrival);
      assert.equal(other.opening, showtime + replay.hold);
      assert.equal(other.inside, capacity - (replay.queue - replay.hold) * 60);
    }
    rounds++;
  }
  check("train", []);
  check("rain", []);
  assert.equal(rounds, 1458);
});
