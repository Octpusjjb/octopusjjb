"use client"

import { motion } from "framer-motion"
import { CheckCircle2, CircleDashed, Loader2 } from "lucide-react"

const steps = [
    {
        title: "Phase 1 : Genèse",
        description: "Conception de l'identité, de la philosophie et des programmes techniques.",
        status: "completed",
        date: "Q4 2025"
    },
    {
        title: "Phase 2 : Le Signal",
        description: "Lancement de la plateforme digitale et ouverture des pré-inscriptions (Membres Fondateurs).",
        status: "current",
        date: "Q1 2026"
    },
    {
        title: "Phase 3 : La Tanière",
        description: "Sélection et aménagement du local. Création d'un espace unique optimisé pour l'étude.",
        status: "upcoming",
        date: "Q2 2026"
    },
    {
        title: "Phase 4 : L'Éclosion",
        description: "Ouverture officielle et début des cours.",
        status: "upcoming",
        date: "Q3 2026"
    }
]

export function Timeline() {
    return (
        <section className="bg-background py-24 sm:py-32" id="timeline">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Le Plan d&apos;Occupation</h2>
                    <p className="text-lg text-muted-foreground">
                        L&apos;évolution est un processus constant. Voici où nous en sommes.
                    </p>
                </div>

                <div className="mx-auto max-w-3xl">
                    <div className="relative border-l border-muted ml-4 md:ml-0 space-y-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-12 md:pl-0"
                            >

                                {/* Icon Wrapper */}
                                <div className={`absolute left-[-9px] flex h-5 w-5 items-center justify-center rounded-full bg-background ring-4 ring-background ${step.status === 'completed' ? 'text-primary' :
                                    step.status === 'current' ? 'text-octopus-pink animate-pulse' :
                                        'text-muted-foreground'
                                    }`}>
                                    {step.status === 'completed' && <CheckCircle2 className="h-5 w-5" />}
                                    {step.status === 'current' && <Loader2 className="h-5 w-5 animate-spin" />}
                                    {step.status === 'upcoming' && <CircleDashed className="h-5 w-5" />}
                                </div>


                                {/* Content */}
                                <div className="md:grid md:grid-cols-5 md:gap-8">
                                    <div className="md:col-span-1 md:text-right hidden md:block pt-1">
                                        <span className="text-sm font-medium text-muted-foreground">{step.date}</span>
                                    </div>

                                    <div className="md:col-span-4 rounded-xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-card/80">
                                        <div className="flex items-center justify-between mb-2 md:hidden">
                                            <span className="text-sm font-medium text-muted-foreground">{step.date}</span>
                                        </div>
                                        <h3 className={`text-xl font-semibold mb-2 flex items-center gap-2 ${step.status === 'current' ? 'text-primary' : ''}`}>
                                            {step.title}
                                            {step.status === 'current' && (
                                                <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">
                                                    En cours
                                                </span>
                                            )}
                                        </h3>
                                        <p className="text-muted-foreground">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
