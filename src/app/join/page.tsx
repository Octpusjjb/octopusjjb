"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Waves, X } from "lucide-react"
import { captureLead } from "@/app/actions"
import Link from "next/link"

export default function JoinPage() {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col items-center justify-center px-4">
            {/* Background Hero Image */}
            <div className="absolute inset-0 z-0">
                <motion.img
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.4 }}
                    transition={{ duration: 2 }}
                    src="/images/hero-octopus.png"
                    alt="Background"
                    className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />
            </div>

            {/* Close Button / Back Home */}
            <Link href="/" className="absolute top-8 right-8 z-50 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                <X className="h-6 w-6 text-white/50 group-hover:text-white" />
            </Link>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-2xl text-center space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-4"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-octopus-pink/30 bg-octopus-pink/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-octopus-pink">
                        <Waves className="h-4 w-4" />
                        Membres Fondateurs
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                        REJOIGNEZ <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-octopus-pink to-octopus-red">
                            LA MUTATION
                        </span>
                    </h1>
                    <p className="text-lg text-white/60 max-w-md mx-auto">
                        Inscrivez votre email pour recevoir votre invitation exclusive au cercle des membres fondateurs.
                    </p>
                </motion.div>

                {/* Animated Gradient Input Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative group"
                >
                    {/* Animated Glow Aura */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-octopus-pink via-octopus-red to-octopus-pink rounded-2xl blur-lg opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-gradient-x" />

                    <form action={captureLead} className="relative flex flex-col md:flex-row gap-4 p-2 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                        <Input
                            type="email"
                            name="email"
                            placeholder="votre@email.com"
                            required
                            className="h-16 flex-1 bg-transparent border-0 text-xl text-white placeholder:text-white/20 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                        <Button
                            type="submit"
                            size="lg"
                            className="h-16 px-8 rounded-xl bg-gradient-to-r from-octopus-pink to-octopus-red hover:opacity-90 text-white font-bold text-lg group/btn shadow-xl active:scale-95 transition-all"
                        >
                            ACCÉDER AU LAB
                            <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                    </form>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-sm text-white/30"
                >
                    Accès restreint • Soumis à validation par le système
                </motion.p>
            </div>

            {/* Add Custom Animation to Tailwind / CSS if needed */}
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
        </div>
    )
}
