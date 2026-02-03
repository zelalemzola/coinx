/**
 * Report draft and answers stored in localStorage for CoinX flow.
 * Keys: coinx_email, coinx_plan, coinx_plan_amount, coinx_answers
 */

const STORAGE_KEYS = {
  email: "coinx_email",
  plan: "coinx_plan",
  planAmount: "coinx_plan_amount",
  answers: "coinx_answers",
} as const;

export interface ReportDraft {
  email: string | null;
  plan: string | null;
  planAmount: number | null;
  answers: Record<string, unknown>;
}

export function getReportDraft(): ReportDraft {
  if (typeof window === "undefined") {
    return { email: null, plan: null, planAmount: null, answers: {} };
  }
  let email: string | null = null;
  let plan: string | null = null;
  let planAmount: number | null = null;
  let answers: Record<string, unknown> = {};
  try {
    email = localStorage.getItem(STORAGE_KEYS.email);
    plan = localStorage.getItem(STORAGE_KEYS.plan);
    const amt = localStorage.getItem(STORAGE_KEYS.planAmount);
    if (amt != null) planAmount = parseFloat(amt);
    const raw = localStorage.getItem(STORAGE_KEYS.answers);
    if (raw) answers = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    // ignore
  }
  return { email, plan, planAmount, answers };
}

export function setReportDraft(draft: Partial<ReportDraft>): void {
  if (typeof window === "undefined") return;
  try {
    if (draft.email != null) localStorage.setItem(STORAGE_KEYS.email, draft.email);
    if (draft.plan != null) localStorage.setItem(STORAGE_KEYS.plan, draft.plan);
    if (draft.planAmount != null)
      localStorage.setItem(STORAGE_KEYS.planAmount, String(draft.planAmount));
    if (draft.answers != null)
      localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify(draft.answers));
  } catch {
    // ignore
  }
}

export interface GeneratedReport {
  planName: string;
  planAmount: string;
  email: string;
  interestInValue: string;
  coinTypesExplored: string[];
  strengths: string[];
  tips: string[];
  whatYouGet: string[];
}

export function generateReportFromAnswers(
  answers: Record<string, unknown>
): GeneratedReport {
  const draft = getReportDraft();
  const planName =
    draft.plan === "limited"
      ? "LIMITED plan"
      : draft.plan === "annual"
        ? "ANNUAL plan"
        : "PRO RICH PLAN";
  const planAmount =
    draft.planAmount != null
      ? `$${draft.planAmount.toFixed(2)}`
      : planName.includes("PRO")
        ? "$10.99"
        : planName.includes("ANNUAL")
          ? "$99.99"
          : "$4.99";

  const interestInValue =
    (answers.checkedValue as string) ||
    "You're interested in learning the true value of your coins.";
  const coinTypesExplored = [
    "Eisenhower Dollar (1976)",
    "Lincoln Cents",
    "330,000+ coin types in our database",
  ];
  const strengths = [
    "Ready to identify and value your collection",
    "Access to secure marketplace",
    "Premium coin facts and history",
  ];
  const tips = [
    "Scan one coin at a time in good lighting for best results.",
    "Use the Compare feature to see similar coins and their values.",
    "Check the marketplace regularly for rare coins matching your collection.",
    "Enable notifications so you don't miss price alerts on your saved coins.",
  ];
  const whatYouGet = [
    "Identify 330,000+ coins instantly",
    "Know actual market value",
    "Sell & buy rare coins with other users",
    "Discover coin facts and history",
  ];

  return {
    planName,
    planAmount,
    email: draft.email || "Valued Member",
    interestInValue,
    coinTypesExplored,
    strengths,
    tips,
    whatYouGet,
  };
}
