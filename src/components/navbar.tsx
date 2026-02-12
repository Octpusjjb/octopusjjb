"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Waves } from "lucide-react"

const navLinks = [
    { name: "Système", href: "#biomecanique" },
    { name: "Neuro & Data", href: "#neuro-data" },
    { name: "Timeline", href: "#timeline" },
    { name: "Laboratoire", href: "#laboratoire" }
]

export function Navbar() {
    const { scrollY } = useScroll()
    const [hidden, setHidden] = useState(false)
    const [lastScrollY, setLastScrollY] = useState(0)

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > lastScrollY && latest > 150) {
            setHidden(true)
        } else {
            setHidden(false)
        }
        setLastScrollY(latest)
    })

    return (
        <motion.header
            variants={{
                visible: { y: 0, opacity: 1 },
                hidden: { y: -100, opacity: 0 }
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-50 px-4 pt-6"
        >
            <div className="mx-auto max-w-5xl rounded-full border border-white/10 bg-black/50 px-6 py-3 backdrop-blur-xl md:px-8 shadow-2xl">
                <nav className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary transition-transform group-hover:scale-110">
                            <Waves className="h-5 w-5" />
                        </div>
                        <span className="hidden text-lg font-bold tracking-tighter text-white sm:block">
                            JJB OCTOPUS
                        </span>
                    </Link>

                    {/* Nav Links */}
                    <div className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={`/${link.href}`}
                                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <Link href="/join">
                        <Button
                            className="rounded-full bg-gradient-to-r from-octopus-pink to-octopus-red px-6 font-semibold text-white transition-opacity hover:opacity-90 active:scale-95"
                        >
                            S'inscrire
                        </Button>
                    </Link>
                </nav>
            </div>
        </motion.header>
    )
}
