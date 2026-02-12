"use server"

import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { stripe } from "@/lib/stripe"

export async function createCheckoutSession() {
    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect("/")
    }

    const origin = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

    const session = await stripe.checkout.sessions.create({
        customer_email: user.email,
        client_reference_id: user.id,
        line_items: [
            {
                price_data: {
                    currency: 'eur',
                    product_data: {
                        name: 'Membre Fondateur Octopus',
                        description: 'Accès exclusif, t-shirt collector, et soutien au projet.',
                    },
                    unit_amount: 5000, // 50.00 EUR
                },
                quantity: 1,
            },
        ],
        mode: 'payment',
        success_url: `${origin}/dashboard?success=true`,
        cancel_url: `${origin}/dashboard?canceled=true`,
        metadata: {
            userId: user.id
        }
    })

    if (session.url) {
        redirect(session.url)
    }
}
