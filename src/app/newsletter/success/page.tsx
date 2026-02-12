import { CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NewsletterSuccessPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
            <div className="mx-auto max-w-sm space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>

                <h1 className="text-3xl font-bold tracking-tight">Bienvenue dans l&apos;Ecosystème</h1>

                <p className="text-muted-foreground">
                    Votre email a été enregistré. Vous serez informé en premier de l&apos;ouverture des inscriptions "Membre Fondateur".
                </p>

                <div className="pt-4">
                    <Button asChild variant="outline" className="w-full">
                        <Link href="/">Retour à l&apos;accueil</Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}
