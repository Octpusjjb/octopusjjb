"use client"

import { motion } from "framer-motion"

export function Footer() {
    return (
        <footer className="relative bg-black pt-32 pb-12 overflow-hidden">
            {/* Deep Sea Visual */}
            <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none">
                <img
                    src="/images/footer-deep-sea.png"
                    alt="Deep Sea Octopus"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
            </div>

            <div className="container relative z-10 px-4 md:px-8 mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 border-t border-white/10 pt-12">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold tracking-tighter text-primary">JJB OCTOPUS</h3>
                        <p className="max-w-xs text-muted-foreground">
                            L'intelligence mène l'évolution. <br />
                            Le Jiu-Jitsu Brésilien réimaginé pour le laboratoire.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-12 sm:gap-24">
                        <div className="space-y-4">
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Navigation</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><a href="#" className="hover:text-primary transition-colors">Accueil</a></li>
                                <li><a href="#timeline" className="hover:text-primary transition-colors">Timeline</a></li>
                                <li><a href="#origine" className="hover:text-primary transition-colors">Le Projet</a></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Social</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">YouTube</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Discord</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-24 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>© 2026 JJB Octopus. Tous droits réservés.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
                        <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
