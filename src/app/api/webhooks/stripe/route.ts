import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { resend } from '@/lib/resend'
import Stripe from 'stripe'

export async function POST(req: Request) {
    const body = await req.text()
    const headerList = await headers()
    const signature = headerList.get('Stripe-Signature') as string

    let event: Stripe.Event

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error'
        return new NextResponse(`Webhook Error: ${errorMessage}`, { status: 400 })
    }

    const session = event.data.object as Stripe.Checkout.Session

    if (event.type === 'checkout.session.completed') {
        const userId = session.metadata?.userId

        if (userId) {
            // 1. Update User Status in Supabase
            await supabaseAdmin.auth.admin.updateUserById(userId, {
                user_metadata: {
                    is_member: true,
                    stripe_customer_id: session.customer as string
                }
            })

            // 2. Send Welcome Email via Resend
            if (session.customer_details?.email) {
                await resend.emails.send({
                    from: 'Octopus <onboarding@jjb-octopus.com>',
                    to: session.customer_details.email,
                    subject: 'Bienvenue dans le cercle Octopus',
                    html: `
                    <h1>Bienvenue, Membre Fondateur.</h1>
                    <p>Votre statut est désormais actif.</p>
                    <p>L'adaptation commence maintenant.</p>
                    <br/>
                    <a href="${process.env.NEXT_PUBLIC_BASE_URL}/dashboard">Accéder au QG</a>
                `
                })
            }
        }
    }

    return new NextResponse('ok', { status: 200 })
}
