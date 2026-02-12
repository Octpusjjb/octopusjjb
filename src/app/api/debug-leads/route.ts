import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

    const supabase = createClient(supabaseUrl, supabaseKey)

    const testEmail = `debug-${Date.now()}@test.com`

    const { data, error } = await supabase
        .from('leads')
        .insert({ email: testEmail })
        .select()

    return NextResponse.json({
        testEmail,
        config: {
            url: supabaseUrl,
            keyLength: supabaseKey?.length
        },
        success: !error,
        data,
        error
    })
}
