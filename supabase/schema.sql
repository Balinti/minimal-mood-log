-- Minimal Mood Log Database Schema
-- Run this first, then run rls.sql

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  display_name TEXT
);

-- Sessions table (anxiety moment tracking)
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  occurred_at TIMESTAMPTZ NOT NULL,
  context_tag TEXT NOT NULL,
  before_score INTEGER NOT NULL CHECK (before_score >= 0 AND before_score <= 10),
  after_score INTEGER NOT NULL CHECK (after_score >= 0 AND after_score <= 10),
  exercise_id TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'suggestion')),
  what_helped TEXT[] NULL,
  note TEXT NULL
);

-- User settings table
CREATE TABLE IF NOT EXISTS user_settings (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  preferred_moments TEXT[] NOT NULL DEFAULT '{}',
  preferred_style TEXT NULL,
  zero_analytics BOOLEAN NOT NULL DEFAULT TRUE
);

-- Subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  status TEXT NOT NULL DEFAULT 'inactive' CHECK (status IN ('inactive', 'active', 'past_due', 'canceled')),
  stripe_customer_id TEXT NULL,
  stripe_subscription_id TEXT NULL,
  current_period_end TIMESTAMPTZ NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meetings table (optional, for meeting suggestions feature)
CREATE TABLE IF NOT EXISTS meetings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  time TIMESTAMPTZ NOT NULL,
  label TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_occurred_at ON sessions(occurred_at);
CREATE INDEX IF NOT EXISTS idx_meetings_user_id ON meetings(user_id);
CREATE INDEX IF NOT EXISTS idx_meetings_time ON meetings(time);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_customer ON subscriptions(stripe_customer_id);
