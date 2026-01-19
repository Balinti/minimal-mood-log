import Stripe from 'stripe'

let stripeInstance: Stripe | null = null

export function getStripe(): Stripe | null {
  if (stripeInstance) return stripeInstance

  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) return null

  stripeInstance = new Stripe(secretKey, {
    apiVersion: '2025-02-24.acacia',
    typescript: true,
  })

  return stripeInstance
}

export function isStripeConfigured(): boolean {
  return !!process.env.STRIPE_SECRET_KEY
}

export function getStripePriceIds() {
  return {
    monthly: process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID || null,
    yearly: process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID || null,
  }
}

export function hasPriceIds(): boolean {
  const prices = getStripePriceIds()
  return !!(prices.monthly || prices.yearly)
}
