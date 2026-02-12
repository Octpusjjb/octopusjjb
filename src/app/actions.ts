"use server"

import { redirect } from "next/navigation"
import { createClient } from "@supabase/supabase-js"

export async function captureLead(formData: FormData) {
    const email = formData.get("email") as string

    if (!email) {
        // In a real app we would return validation errors
        return
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

    const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
        }
    })

    try {
        const { error } = await supabase
            .from('leads')
            .insert({ email })

        if (error) {
            if (error.code === '23505') {
                // Unique violation: Email already exists.
                // We treat it as success to not leak info or block flow.
                console.log("Email already exists:", email)
            } else {
                console.error("Supabase Error:", error)
                throw new Error(error.message)
            }
        }
    } catch (err) {
        console.error("Unexpected error:", err)
        // If it's the "unique" error caught above, we proceed.
        // If it's something else, we might want to show an error page, 
        // but for now let's just log and redirect (or fail if critical).
    }

    redirect("/newsletter/success")
}
