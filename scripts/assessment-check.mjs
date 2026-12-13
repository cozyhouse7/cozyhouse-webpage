import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { assess, validateAssessment } from "../src/lib/assessment.ts";
import { assessments } from "../src/content/assessments.ts";
import { services } from "../src/content/services.ts";

// Unit tests for the "Is this right for your home?" rules on every service page. Run with: npm run test:unit

const pairs = ids => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
const text = outcome => `${outcome.title} ${outcome.body} ${outcome.next}`;

test("every service has an assessment", () => {
  assert.deepEqual(services.map(service => service.id).filter(id => !assessments[id]), []);
  assert.deepEqual(Object.keys(assessments).filter(id => !services.some(service => service.id === id)), []);
});

for (const service of services) {
  const config = assessments[service.id];
  const ids = service.fit.items.map(item => item.id);

  describe(service.name, () => {
    test("configuration matches the checklist", () => {
      assert.deepEqual(validateAssessment(config, ids), []);
      assert.equal(new Set(ids).size, ids.length, "question ids are unique");
    });

    test("no selections shows no recommendation", () => {
      assert.deepEqual(assess(config, []), { kind: "empty" });
      assert.deepEqual(assess(config, ["not-a-question"]), { kind: "empty" });
    });

    test("each situation on its own gives its own recommendation", () => {
      for (const id of ids) {
        const result = assess(config, [id]);
        assert.equal(result.kind, "single", id);
        assert.equal(result.outcome, config.single[id], id);
        assert.deepEqual(result.also, [], id);
      }
      const titles = ids.map(id => config.single[id].title);
      assert.equal(new Set(titles).size, titles.length, "different situations give different headings");
    });

    test("combinations and conflicts are chosen when their situations are selected", () => {
      for (const rule of config.combos ?? []) {
        const result = assess(config, rule.when);
        // A conflict may cover the same situations and win, which is intended.
        if (result.kind === "conflict") continue;
        assert.equal(result.kind, "combo", rule.when.join("+"));
        assert.equal(result.outcome, rule.outcome);
      }
      for (const rule of config.conflicts ?? []) {
        const result = assess(config, rule.when);
        assert.equal(result.kind, "conflict", rule.when.join("+"));
        assert.equal(result.outcome, rule.outcome);
      }
    });

    test("every pair of situations gives one coherent result", () => {
      for (const pair of pairs(ids)) {
        const result = assess(config, pair);
        assert.notEqual(result.kind, "empty");
        assert.ok(result.outcome.title && result.outcome.body && result.outcome.next, pair.join("+"));
        assert.ok(!result.also.includes(result.outcome.title), "the main heading isn’t repeated");
        assert.ok(result.also.length <= 1, "a pair adds at most one extra note");
      }
    });

    test("selection order does not matter", () => {
      for (const pair of pairs(ids)) assert.deepEqual(assess(config, pair), assess(config, [...pair].reverse()));
    });

    test("all situations selected", () => {
      const result = assess(config, ids);
      assert.notEqual(result.kind, "empty");
      const covered = result.kind === "single" ? 1 : result.rule.split("+").length;
      assert.equal(result.also.length, ids.length - covered, "every other situation is listed once");
    });

    test("deselecting returns to the remaining situation’s result", () => {
      for (const [a, b] of pairs(ids)) assert.deepEqual(assess(config, [a, b].filter(id => id !== b)), assess(config, [a]));
    });

    test("wording stays preliminary", () => {
      const outcomes = [...Object.values(config.single), ...(config.combos ?? []).map(rule => rule.outcome), ...(config.conflicts ?? []).map(rule => rule.outcome)];
      for (const outcome of outcomes) {
        assert.doesNotMatch(text(outcome), /guarantee|will save|you qualify|you are eligible|code[- ]compliant|we calculated|your load calculation shows/i, outcome.title);
        assert.ok(outcome.title.length <= 70, `${outcome.title} fits as a heading`);
      }
    });
  });
}

describe("examples from the brief", () => {
  const heatPump = assessments["heat-pump"];
  const title = (config, ids) => assess(config, ids).outcome.title;

  test("heat pump scenarios", () => {
    assert.equal(title(heatPump, ["aging"]), "Consider a Heat Pump Replacement");
    assert.equal(title(heatPump, ["new-system"]), "One System for Heating and Cooling");
    assert.equal(title(heatPump, ["reduce-gas"]), "Explore Electrification Options");
    assert.equal(title(heatPump, ["no-ac"]), "Add Cooling While Upgrading Heating");
    assert.equal(title(heatPump, ["remodel-solar"]), "Plan Your HVAC and Electrical Upgrades Together");
    assert.equal(title(heatPump, ["aging", "reduce-gas"]), "Plan a Heat Pump Replacement and Gas-to-Electric Conversion");
    assert.equal(title(heatPump, ["no-ac", "new-system"]), "Explore a Combined Heating and Cooling Solution");
    assert.equal(title(heatPump, ["remodel-solar", "reduce-gas"]), "Coordinate Home Electrification and HVAC Planning");
  });

  test("two selections are not judged by count alone", () => {
    const results = pairs(heatPump.priority).map(pair => title(heatPump, pair));
    assert.ok(new Set(results).size >= 5, `${new Set(results).size} different recommendations for 10 pairs`);
  });

  test("mini split differentiates rooms, zones and airflow", () => {
    const miniSplit = assessments["mini-split"];
    assert.equal(title(miniSplit, ["no-ducts"]), "Single-Zone Mini Split Assessment");
    assert.equal(title(miniSplit, ["preferences"]), "Multi-Zone Configuration Assessment");
    assert.equal(title(miniSplit, ["addition"]), "Mini Split for a Home Addition");
    assert.equal(title(miniSplit, ["supplemental"]), "Supplemental Heating and Cooling");
    assert.equal(title(miniSplit, ["uneven"]), "Evaluate Existing HVAC Airflow First");
  });

  test("furnace replacement is not always recommended", () => {
    const furnace = assessments.furnace;
    assert.match(title(furnace, ["compare-heat-pump"]), /Heat Pump/);
    assert.match(title(furnace, ["uneven"]), /Airflow/);
    assert.match(title(furnace, ["safety"]), /Safety/);
  });

  test("repairs recommend a diagnosis, not a specific repair", () => {
    for (const id of ["furnace-repair", "ac-repair"]) {
      const config = assessments[id];
      assert.match(config.disclaimer, /diagnosis/);
      for (const outcome of Object.values(config.single)) assert.doesNotMatch(outcome.title, /replace/i, outcome.title);
    }
  });

  test("a new heat pump does not assume a panel upgrade", () => {
    const panel = assessments.panel;
    assert.equal(title(panel, ["hvac"]), "Check Capacity Before Assuming an Upgrade");
    assert.equal(assess(panel, ["limitations", "load-management"]).kind, "conflict");
  });

  test("conflicting selections are explained", () => {
    assert.equal(assess(assessments["water-heater"], ["location", "limited-space"]).kind, "conflict");
    assert.equal(assess(assessments["indoor-air-quality"], ["warm-evenings", "smoke"]).kind, "conflict");
    assert.equal(assess(assessments.ac, ["no-ac", "aging"]).kind, "conflict");
    assert.equal(assess(assessments["furnace-repair"], ["no-heat", "cycling"]).kind, "conflict");
  });
});
