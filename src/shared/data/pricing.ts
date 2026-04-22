export interface PlanPricing {
  monthly: number;
  annual: number;
}

export const PLAN_PRICES: Record<string, PlanPricing> = {
  solo: { monthly: 49, annual: 39 },
  studio: { monthly: 149, annual: 119 },
};
