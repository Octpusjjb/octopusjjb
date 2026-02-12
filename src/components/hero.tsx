"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Waves } from "lucide-react"
import { captureLead } from "@/app/actions"

export function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-24 text-center md:px-8">
            {/* Background Effects & Octopus Visual */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-[60vh] md:h-[80vh] overflow-hidden">
                    <motion.img
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.6, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        src="/images/hero-octopus.png"
                        alt="Menacing Octopus"
                        className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-background" />
                </div>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 blur-[100px]">
                    <div className="h-[400px] w-[400px] rounded-full bg-primary/50 mix-blend-screen animate-pulse" />
                </div>
                <div className="absolute left-1/3 top-1/3 h-[200px] w-[200px] rounded-full bg-octopus-red/20 blur-[80px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-4xl space-y-8">
                {/* Badge / Tag */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-md"
                >
                    <Waves className="h-4 w-4" />
                    <span>Projet Octopus - Lancement Imminent</span>
                </motion.div>

                {/* Main Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="bg-gradient-to-br from-white via-white/90 to-white/50 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl md:text-8xl"
                >
                    L&apos;adaptation est <br />
                    <span className="text-primary">la mère de l&apos;évolution.</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl"
                >
                    Rejoignez le laboratoire. Une approche du Jiu-Jitsu Brésilien fondée sur l&apos;intelligence, la fluidité et l&apos;adaptation.
                    <br className="hidden sm:block" />
                    Inscrivez-vous pour devenir membre fondateur.
                </motion.p>

                {/* CTA Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className="relative group max-w-sm mx-auto"
                >
                    {/* Animated Glow Aura */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-octopus-pink via-octopus-red to-octopus-pink rounded-xl blur-md opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-gradient-x" />

                    <form id="newsletter-form" action={captureLead} className="relative flex flex-col items-center gap-4 sm:flex-row bg-background/40 backdrop-blur-md p-1.5 rounded-xl border border-white/10 shadow-2xl">
                        <Input
                            type="email"
                            name="email"
                            placeholder="votre@email.com"
                            required
                            className="h-12 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50"
                        />
                        <Button type="submit" size="lg" className="h-12 w-full bg-primary hover:bg-primary/90 sm:w-auto rounded-lg">
                            Rejoindre
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </form>
                </motion.div>

                {/* Animation Styles */}
                <style jsx global>{`
                    @keyframes gradient-x {
                        0%, 100% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                    }
                    .animate-gradient-x {
                        background-size: 200% 200%;
                        animation: gradient-x 3s ease infinite;
                    }
                `}</style>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-xs text-muted-foreground"
                >
                    Places limitées pour la première vague.
                </motion.p>
            </div>
        </section>
    )
}
