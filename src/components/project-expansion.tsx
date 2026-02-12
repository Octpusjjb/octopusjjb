"use client"

import { motion } from "framer-motion"
import { Shield, Target, Zap, Search, MapPin, Code, UserPlus } from "lucide-react"

const detailedSections = [
    {
        id: "biomecanique",
        icon: <Zap className="h-8 w-8" />,
        title: "Biomécanique Appliquée",
        content: "Nous ne croyons pas à la force brute. Chaque levier, chaque point d'appui est étudié pour maximiser l'efficacité. Apprenez à utiliser la structure de votre corps comme un exosquelette naturel, multipliant votre puissance par la précision.",
        image: "/images/octopus-tentacles.png"
    },
    {
        id: "neuro-data",
        icon: <Target className="h-8 w-8" />,
        title: "Système Nerveux & Data",
        content: "Le combat commence dans les synapses. Nous intégrons des protocoles de visualisation et d'analyse vidéo pour cartographier vos patterns. Traitez l'information plus vite que l'adversaire et transformez chaque donnée en vecteur de succès.",
        image: "/images/octopus-eyes.png"
    },
    {
        id: "discretion",
        icon: <Search className="h-8 w-8" />,
        title: "Furtivité Tactique",
        content: "L'art de ne pas être saisi. Comme une pieuvre changeant de texture, apprenez à modifier votre densité et votre pression pour devenir insaisissable. Le contrôle passe par l'effacement des points d'ancrage de l'autre.",
        image: "/images/hero-octopus.png"
    },
    {
        id: "laboratoire",
        icon: <MapPin className="h-8 w-8" />,
        title: "Le Laboratoire Octopus",
        content: "Oubliez les dojos classiques. Le Laboratoire est un espace ultra-moderne conçu pour la recherche haute performance. Chaque élément est optimisé pour favoriser l'état de Flow et l'étude approfondie sous pression.",
        image: "/images/hero-octopus.png"
    },
    {
        id: "philosophie",
        icon: <Shield className="h-8 w-8" />,
        title: "Philosophie de Convergence",
        content: "L'adaptation au tatami n'est qu'un test. Notre méthode forme des esprits capables de pivoter sous pression dans les affaires, la technologie ou la vie. Le Jiu-Jitsu est notre simulateur de réalité complexe.",
        image: "/images/octopus-tentacles.png"
    },
    {
        id: "elite",
        icon: <UserPlus className="h-8 w-8" />,
        title: "Cercle des Fondateurs",
        content: "Nous ne bâtissons pas une salle, nous formons un groupe de pionniers. L'accès est sélectif pour garantir un environnement d'échange de haut niveau. Rejoignez l'élite dès la genèse du projet.",
        image: "/images/hero-octopus.png"
    }
]

export function ProjectExpansion() {
    return (
        <section className="bg-black py-24">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="space-y-32">
                    {detailedSections.map((section, index) => (
                        <div key={section.id} className={`flex flex-col gap-12 lg:flex-row lg:items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="flex-1 space-y-6"
                            >
                                <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 text-primary">
                                    {section.icon}
                                </div>
                                <h2 className="text-4xl font-bold tracking-tight text-white">{section.title}</h2>
                                <p className="text-xl text-muted-foreground leading-relaxed">
                                    {section.content}
                                </p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="flex-1"
                            >
                                <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10">
                                    <img
                                        src={section.image}
                                        alt={section.title}
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
