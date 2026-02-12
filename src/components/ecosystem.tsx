"use client"

import { motion } from "framer-motion"

// Placeholder partners
const partners = [
    "Partenaire Institutionnel",
    "Sponsor Technique",
    "Marque Sportive",
    "Media Partenaire",
    "Club Affilié",
    "Soutien Local"
]

export function Ecosystem() {
    return (
        <section id="ecosystem" className="py-24 sm:py-32 border-t border-border/10">
            <div className="container px-4 md:px-8 mx-auto text-center">
                <h2 className="text-2xl font-bold tracking-tight mb-12 text-muted-foreground/50">L&apos;Écosystème</h2>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.1, opacity: 1, color: "var(--octopus-pink)" }}
                            transition={{ duration: 0.3 }}
                            className="text-xl font-bold font-mono tracking-widest uppercase cursor-default hover:text-primary transition-colors"
                        >
                            {partner}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
