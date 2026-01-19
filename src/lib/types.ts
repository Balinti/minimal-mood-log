export interface User {
  id: string
  email: string
}

export interface Profile {
  user_id: string
  created_at: string
  display_name: string | null
}

export interface Session {
  id: string
  user_id: string
  created_at: string
  occurred_at: string
  context_tag: string
  before_score: number
  after_score: number
  exercise_id: string
  source: 'manual' | 'suggestion'
  what_helped: string[] | null
  note: string | null
}

export interface UserSettings {
  user_id: string
  preferred_moments: string[]
  preferred_style: string | null
  zero_analytics: boolean
}

export interface Subscription {
  user_id: string
  plan: 'free' | 'pro'
  status: 'inactive' | 'active' | 'past_due' | 'canceled'
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  current_period_end: string | null
  updated_at: string
}

export interface Meeting {
  id: string
  user_id: string
  time: string
  label: string
  category: string
  created_at: string
}
