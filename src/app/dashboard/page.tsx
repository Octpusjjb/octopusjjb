import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { LogOut, CreditCard } from 'lucide-react'
import { createCheckoutSession } from './actions'

export default async function DashboardPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        return redirect('/')
    }

    // Check metadata for membership status
    const isMember = user.user_metadata?.is_member === true

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="mx-auto max-w-4xl space-y-8">
                <header className="flex items-center justify-between border-b border-border/50 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold">QG Octopus</h1>
                        <p className="text-muted-foreground">Bienvenue, {user.email}</p>
                    </div>
                    <form action="/auth/signout" method="post">
                        <Button variant="ghost" size="sm">
                            <LogOut className="mr-2 h-4 w-4" />
                            Déconnexion
                        </Button>
                    </form>
                </header>

                <section className="grid gap-6 md:grid-cols-2">
                    {/* Membership Status */}
                    <div className="rounded-xl border border-border/50 bg-card p-6">
                        <h2 className="mb-4 text-xl font-semibold">Statut Membre</h2>
                        {isMember ? (
                            <div className="flex items-center gap-2 text-green-500">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                                Membre Fondateur Actif
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <span className="h-3 w-3 rounded-full bg-muted-foreground/30"></span>
                                    Inactif
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Rejoignez le cercle des membres fondateurs pour soutenir le projet et accéder aux avantages exclusifs.
                                </p>
                                <form action={createCheckoutSession}>
                                    <Button type="submit" className="w-full bg-octopus-pink hover:bg-octopus-pink/90 text-white">
                                        <CreditCard className="mr-2 h-4 w-4" />
                                        Devenir Membre Fondateur
                                    </Button>
                                </form>
                            </div>
                        )}
                    </div>

                    {/* Resources / Content */}
                    <div className="rounded-xl border border-border/50 bg-card p-6">
                        <h2 className="mb-4 text-xl font-semibold">Documents Classifiés</h2>
                        <p className="text-muted-foreground">
                            L&apos;accès aux documents techniques et stratégiques sera débloqué prochainement.
                        </p>
                        <div className="mt-4 space-y-2">
                            <div className="h-2 w-full animate-pulse rounded bg-muted/20"></div>
                            <div className="h-2 w-3/4 animate-pulse rounded bg-muted/20"></div>
                            <div className="h-2 w-1/2 animate-pulse rounded bg-muted/20"></div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}
