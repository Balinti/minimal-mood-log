export type Plan = 'free' | 'pro'

export interface Entitlements {
  plan: Plan
  maxExercises: number
  maxHistoryDays: number
  maxSuggestionsPerDay: number
  canExport: boolean
  canAccessPlaybooks: boolean
}

const FREE_ENTITLEMENTS: Entitlements = {
  plan: 'free',
  maxExercises: 5,
  maxHistoryDays: 1,
  maxSuggestionsPerDay: 2,
  canExport: false,
  canAccessPlaybooks: false,
}

const PRO_ENTITLEMENTS: Entitlements = {
  plan: 'pro',
  maxExercises: Infinity,
  maxHistoryDays: 7,
  maxSuggestionsPerDay: Infinity,
  canExport: true,
  canAccessPlaybooks: true,
}

export function getEntitlements(plan: Plan): Entitlements {
  return plan === 'pro' ? PRO_ENTITLEMENTS : FREE_ENTITLEMENTS
}

export function isProFeature(feature: keyof Entitlements): boolean {
  const freeValue = FREE_ENTITLEMENTS[feature]
  const proValue = PRO_ENTITLEMENTS[feature]
  return freeValue !== proValue
}
