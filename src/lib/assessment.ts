/**
 * Rules-based "Is this right for your home?" assessment shared by every service page.
 *
 * Each service supplies a configuration (see src/content/assessments.ts): one outcome per question, combinations
 * that describe two or more situations together, and conflicts between situations that point in different
 * directions. The result depends on which situations are selected, not on how many. Everything is deterministic and
 * runs in the browser; answers are never stored or sent anywhere.
 *
 * This file has no imports so the unit tests can load it directly with Node (`node --test`).
 */

export type AssessmentOutcome = {
  /** Recommendation heading. */
  title: string;
  /** Why the selected situation matters, as preliminary guidance. */
  body: string;
  /** The recommended next step. */
  next: string;
};

export type AssessmentRule = { when: string[]; outcome: AssessmentOutcome };

export type AssessmentConfig = {
  /** Question ids in priority order: the first selected one leads when no combination or conflict applies. */
  priority: string[];
  /** One outcome per question id. */
  single: Record<string, AssessmentOutcome>;
  /** Situations that belong together. The rule with the most matching situations wins; earlier rules win ties. */
  combos?: AssessmentRule[];
  /** Situations that point in different directions. A matching conflict is shown before any combination. */
  conflicts?: AssessmentRule[];
  /** Shown under every result. */
  disclaimer?: string;
};

export type AssessmentResult =
  | { kind: "empty" }
  | {
    kind: "single" | "combo" | "conflict";
    /** Stable id of the rule that produced the result, for tests. */
    rule: string;
    outcome: AssessmentOutcome;
    /** Selected situations the main outcome does not cover, as the headings of their own outcomes. */
    also: string[];
  };

export const defaultDisclaimer = "Recommendations are preliminary. Final equipment selection and installation requirements depend on an in-home evaluation.";
export const emptyMessage = "Select the situations that apply to your home to see a personalized recommendation.";

const ruleId = (rule: AssessmentRule) => rule.when.join("+");

/** Picks the most specific matching rule: the one that covers the most selected situations, earliest on ties. */
function bestRule(rules: AssessmentRule[] | undefined, selected: Set<string>) {
  let best: AssessmentRule | undefined;
  for (const rule of rules ?? []) {
    if (!rule.when.every(id => selected.has(id))) continue;
    if (!best || rule.when.length > best.when.length) best = rule;
  }
  return best;
}

export function assess(config: AssessmentConfig, selectedIds: readonly string[]): AssessmentResult {
  const selected = new Set(selectedIds.filter(id => id in config.single));
  if (selected.size === 0) return { kind: "empty" };

  const ordered = config.priority.filter(id => selected.has(id));
  const conflict = bestRule(config.conflicts, selected);
  const combo = conflict ? undefined : bestRule(config.combos, selected);
  const rule = conflict ?? combo;
  const covered = new Set(rule ? rule.when : [ordered[0]]);
  const also = ordered.filter(id => !covered.has(id)).map(id => config.single[id].title);

  if (rule) return { kind: conflict ? "conflict" : "combo", rule: ruleId(rule), outcome: rule.outcome, also };
  return { kind: "single", rule: ordered[0], outcome: config.single[ordered[0]], also };
}

/** Configuration problems, for tests: unknown ids, missing outcomes, rules that can never be chosen. */
export function validateAssessment(config: AssessmentConfig, questionIds: readonly string[]): string[] {
  const problems: string[] = [];
  const known = new Set(questionIds);
  for (const id of questionIds) {
    if (!config.single[id]) problems.push(`no outcome for "${id}"`);
    if (!config.priority.includes(id)) problems.push(`"${id}" missing from priority`);
  }
  for (const id of [...Object.keys(config.single), ...config.priority]) if (!known.has(id)) problems.push(`unknown id "${id}"`);
  for (const rule of [...(config.combos ?? []), ...(config.conflicts ?? [])]) {
    if (rule.when.length < 2) problems.push(`rule ${ruleId(rule)} needs two or more situations`);
    for (const id of rule.when) if (!known.has(id)) problems.push(`rule ${ruleId(rule)} uses unknown id "${id}"`);
  }
  const rules = [...(config.combos ?? []), ...(config.conflicts ?? [])];
  const seen = new Set<string>();
  for (const rule of rules) {
    const key = [...rule.when].sort().join("+");
    if (seen.has(key)) problems.push(`duplicate rule ${key}`);
    seen.add(key);
  }
  return problems;
}
