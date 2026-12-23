import { strict as assert } from "node:assert";
import { test } from "node:test";
import { parseIntoClientConfig } from "pg-connection-string";
import { capacity, decisionCount, play, showtime, type Night, type Pick } from "../lib/first-note";
import { analyze } from "../lib/first-note-report";
import { quizConnectionString } from "../lib/first-note-storage";
import { publicQuizUrl, resultShare, scoreCard, scoreKey } from "../lib/first-note-card";
import { publicScore } from "../lib/first-note-scores";
import { campaignTags, isQuizAttempt } from "../lib/quiz-campaign";

test("campaign attribution accepts only bounded, public tags", () => {
  const tags = { utm_source: "linkedin", utm_medium: "paid_social", utm_content: "A-1",
    utm_term: "VP Engineering", utm_campaign: "product_launch_quiz" };
  assert.deepEqual(campaignTags(new URLSearchParams({ ...tags, email: "private@example.test" })), tags);
  assert.deepEqual(campaignTags({ ...tags, utm_source: "  linkedin ", password: "ignore" }), tags);
  assert.deepEqual(campaignTags({ utm_source: "an@email.test", utm_campaign: "a".repeat(65),
    utm_medium: ["foo"], utm_content: "https://example.test", utm_term: "=formula" }), {});
  assert.deepEqual(campaignTags(null), {});
  assert.ok(isQuizAttempt("abdfbd5f-4365-4821-9b8c-459a32101ca6"));
  assert.equal(isQuizAttempt("abdfbd5f-4365-4821-9b8c-459a32101ca6 "), false);
});

test("public cards expose only a reachable aggregate score", () => {
  const score = { inside: 10000, spent: 1020, delay: 6 };
  const card = scoreCard(score);
  assert.equal(card.path, "/resources/product-launch-quiz/results/10000-1020-6");
  assert.ok(card.summary.includes("8:06 PM"));
  assert.equal(card.lineTwo, "$20 over budget.");
  assert.deepEqual(publicScore("10000-1020-6"), score);
  for (const bad of ["10000-0-0", "10000-1020-06", "10000-1020-6-name", "9999-100-3", "me@example.test"]) {
    assert.equal(publicScore(bad), undefined);
  }
});

test("LinkedIn and copied posts use public Elevro links on every host", () => {
  const score = { inside: 10000, spent: 660, delay: 3 };
  const live = "https://www.elevro.com";
  const quiz = live + "/resources/product-launch-quiz";
  const result = quiz + "/results/10000-660-3";
  assert.equal(publicQuizUrl, quiz);
  for (const origin of [live, "https://elevro-site-preview.vercel.app", "http://localhost:3000", live + ".example.test"]) {
    const { preview, linkedin, post, card } = resultShare(score, origin);
    assert.equal(preview, origin !== live);
    assert.equal(card.publicUrl, result);
    const composer = new URL(linkedin);
    assert.equal(composer.origin + composer.pathname, "https://www.linkedin.com/sharing/share-offsite/");
    assert.deepEqual([...composer.searchParams.keys()], ["url"]);
    const target = new URL(composer.searchParams.get("url")!);
    assert.equal(target.origin + target.pathname, origin === live ? result : quiz);
    assert.deepEqual(Object.fromEntries(target.searchParams), {
      utm_source: "linkedin", utm_medium: "organic_social", utm_campaign: "product_launch_quiz", utm_content: "result_card",
    });
    assert.ok(post.endsWith("\n" + target.href));
    assert.ok(post.includes("$660"));
    assert.doesNotMatch(post, /vercel\.|localhost|example\.test/);
  }
});

test("quiz connections verify the host before pg interprets SSL aliases", () => {
  for (const mode of ["require", "prefer", "verify-ca", "verify-full", "disable", "no-verify"]) {
    const url = quizConnectionString(
      `postgres://test:a%40b%2Bc%23@db.example.test:5432/quiz?sslmode=${mode}&channel_binding=require`, true,
    );
    assert.equal(new URL(url).searchParams.get("sslmode"), "verify-full");
    assert.equal(new URL(url).searchParams.get("channel_binding"), "require");
    const config = parseIntoClientConfig(url);
    assert.equal(config.password, "a@b+c#");
    assert.equal(config.host, "db.example.test");
    assert.ok(config.ssl && typeof config.ssl === "object");
    assert.notEqual(config.ssl.rejectUnauthorized, false);
    assert.equal(config.ssl.checkServerIdentity, undefined);
  }
  const tokenUrl = quizConnectionString("postgres://user@db.example.test/quiz", true);
  assert.equal(new URL(tokenUrl).searchParams.get("sslmode"), "verify-full");
  assert.ok(!parseIntoClientConfig(tokenUrl).password);
  const local = "postgres://localhost/quiz";
  assert.equal(quizConnectionString(local, false), local);
  assert.equal(quizConnectionString(local + "?sslmode=require", false), local + "?sslmode=verify-full");
});

function choices(ids: string[]) {
  return ids.map((id, index) => ({ id, tech: index % 2 === 0 }));
}

test("a spare reader can save three minutes and $360 when holding for the crowd", () => {
  const picks = choices(["spares", "b", "wallet", "repair", "audit", "all"]);
  const { actual, reviews, highlight } = analyze("train", picks);
  assert.deepEqual(actual, { arrival: 483, opening: 486, margin: 3, spent: 1020, inside: 10000, delay: 6 });
  assert.equal(highlight, 3);
  assert.deepEqual(reviews[highlight].comparison, { metric: "spent", yours: 1020, replay: 660 });
  assert.deepEqual(reviews[1].comparison, { metric: "route", yours: 4, replay: 5 });
  assert.ok(reviews[0].lesson.includes("stayed in its box"));
  assert.equal(reviews[1].other, "Gate C");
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
    assert.deepEqual(publicScore(scoreKey(actual)), { inside: actual.inside, spent: actual.spent, delay: actual.delay });
    assert.equal(reviews.length, decisionCount);
    assert.equal(reviews[highlight].keep, reviews.every(review => review.keep));
    assert.deepEqual(actual, analyze(night, picks.map(pick => ({ ...pick, tech: true }))).actual);
    assert.ok(actual.inside <= capacity && actual.inside >= 0);
    if (actual.inside === capacity) assert.ok(actual.margin >= 0);
    for (const [index, review] of reviews.entries()) {
      assert.ok(review.lesson);
      const { metric, yours, replay: comparison } = review.comparison;
      assert.ok(Number.isFinite(yours) && Number.isFinite(comparison) && Math.min(yours, comparison) >= 0);
      assert.notEqual(yours, comparison);
      assert.equal(review.keep, yours < comparison);
      assert.notEqual(review.selected, review.other);
      assert.equal(metric === "route", index === 1);
      if (index === 1) {
        assert.equal(review.alternative, undefined, "another gate changes the ticket question");
        continue;
      }
      const other = review.alternative;
      assert.ok(other);
      assert.equal(review.other, other.label);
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
