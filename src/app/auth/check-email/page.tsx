import { Mail } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CheckEmailPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
            <div className="mx-auto max-w-sm space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-8 w-8 text-primary" />
                </div>

                <h1 className="text-3xl font-bold tracking-tight">Vérifiez vos emails</h1>

                <p className="text-muted-foreground">
                    Un lien de connexion magique a été envoyé à votre adresse. Cliquez dessus pour accéder au projet Octopus.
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
