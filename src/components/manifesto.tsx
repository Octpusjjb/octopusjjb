"use client"

import { motion } from "framer-motion"
import { Brain, Zap, Fingerprint } from "lucide-react"

const features = [
    {
        icon: <Brain className="h-6 w-6 text-octopus-pink" />,
        title: "Intelligence Situationnelle",
        description: "Comprendre le mouvement avant de l'exécuter. Analyser, adapter, dominer."
    },
    {
        icon: <Zap className="h-6 w-6 text-octopus-pink" />,
        title: "Efficacité Pure",
        description: "Le minimum d'effort pour le maximum d'impact. La technique prime sur la force."
    },
    {
        icon: <Fingerprint className="h-6 w-6 text-octopus-pink" />,
        title: "Identité Unique",
        description: "Un style fluide et imprévisible. Soyez l'élément que l'adversaire ne peut pas saisir."
    }
]

export function Manifesto() {
    return (
        <section className="relative overflow-hidden bg-muted/5 py-24 sm:py-32">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
                    >
                        Plus qu&apos;un sport, <span className="text-primary">un système de pensée.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg text-muted-foreground"
                    >
                        Le Jiu-Jitsu Brésilien est souvent réduit au combat au sol. Pour le projet Octopus, c&apos;est l&apos;art de résoudre des problèmes complexes sous pression extrême.
                    </motion.p>
                </div>

                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                            className="relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 p-6 backdrop-blur-sm transition-colors hover:border-primary/50"
                        >
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                {feature.icon}
                            </div>
                            <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
