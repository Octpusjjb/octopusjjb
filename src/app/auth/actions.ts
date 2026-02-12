"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"

export async function login(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get("email") as string

    const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
            shouldCreateUser: true,
            emailRedirectTo: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/auth/callback`,
        }
    })

    if (error) {
        redirect("/error")
    }

    revalidatePath("/", "layout")
    // Ideally, we'd return a success state to the client to show a toast
    // Since we are in a server action, let's redirect to a confirmation page
    redirect("/auth/check-email")
}
