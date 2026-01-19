import { NextRequest, NextResponse } from 'next/server'
import { getStripe, getStripePriceIds } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  try {
    const stripe = getStripe()
    if (!stripe) {
      return NextResponse.json(
        { error: 'Stripe is not configured' },
        { status: 503 }
      )
    }

    const priceIds = getStripePriceIds()
    const { interval } = await request.json()

    const priceId = interval === 'yearly' ? priceIds.yearly : priceIds.monthly
    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID not configured' },
        { status: 400 }
      )
    }

    // Get current user
    const supabase = await createClient()
    if (!supabase) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 503 }
      )
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Please sign in to upgrade' },
        { status: 401 }
      )
    }

    // Check if user already has a Stripe customer ID
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('stripe_customer_id')
      .eq('user_id', user.id)
      .single()

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${appUrl}/app/account?success=true`,
      cancel_url: `${appUrl}/app/account?canceled=true`,
      metadata: {
        app_name: 'minimal-mood-log',
        user_id: user.id,
      },
    }

    if (subscription?.stripe_customer_id) {
      sessionParams.customer = subscription.stripe_customer_id
    } else {
      sessionParams.customer_email = user.email || undefined
    }

    const session = await stripe.checkout.sessions.create(sessionParams)

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
