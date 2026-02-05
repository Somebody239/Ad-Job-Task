"use client";
import React from "react";
import { Users, Code2, Briefcase, Megaphone, Target, UserCheck } from "lucide-react";
import { useScrollSection } from "@/components/ui/sticky-scroll-section";
import { useTransform, motion, useMotionValue } from "framer-motion";

export function Interactions() {
    const sectionProgress = useScrollSection();
    const defaultProgress = useMotionValue(0);
    const progress = sectionProgress || defaultProgress;

    // Background fade: 0.0 - 0.05
    const bgOpacity = useTransform(progress, [0.0, 0.05], [0, 1]);
    const titleOpacity = useTransform(progress, [0.05, 0.08], [0, 1]);

    const items = [
        {
            title: "Product Managers",
            icon: <Briefcase className="w-8 h-8 text-blue-400" />,
            short: "Align design goals with business strategy.",
            detail: "They define the 'what' and 'why'. You work with them to ensure your designs solve the core user problem while meeting business deadlines."
        },
        {
            title: "Developers",
            icon: <Code2 className="w-8 h-8 text-emerald-400" />,
            short: "Translate visual designs into code.",
            detail: "You provide them with assets, spacing, and logic. Collaboration here ensures what looks good in Figma actually works in the browser."
        },
        {
            title: "UX Researchers",
            icon: <Users className="w-8 h-8 text-pink-400" />,
            short: "Coordinate testing and user studies.",
            detail: "They provide data that backs your decisions. You use their insights to refine wireframes and prove your design works."
        },
        {
            title: "Marketing Teams",
            icon: <Megaphone className="w-8 h-8 text-yellow-400" />,
            short: "Ensure designs align with campaigns.",
            detail: "They care about messaging and visual consistency. You ensure the landing page matches the ad that brought the user there."
        },
        {
            title: "Stakeholders",
            icon: <UserCheck className="w-8 h-8 text-purple-400" />,
            short: "Present designs & justify decisions.",
            detail: "They approve the final product. Your job is to present efficiently, handling feedback without losing the core design intent."
        },
        {
            title: "Project Managers",
            icon: <Target className="w-8 h-8 text-red-400" />,
            short: "Sync on timelines & deliverables.",
            detail: "They keep the ship moving. You report progress to them and flag if a design challenge will delay the launch."
        }
    ];

    return (
        <div className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Grid */}
            <motion.div
                style={{ opacity: bgOpacity }}
                className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
            />

            <div className="relative z-10 max-w-6xl w-full px-4">
                <motion.h2
                    style={{ opacity: titleOpacity }}
                    className="text-4xl font-bold text-white mb-10 text-center"
                >
                    Interactions & Collaboration
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item, idx) => (
                        <InteractiveCard key={idx} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}

import { AnimatePresence } from "framer-motion";
import { useState } from "react";

interface InteractionItem {
    title: string;
    icon: React.ReactNode;
    short: string;
    detail: string;
}

function InteractiveCard({ item }: { item: InteractionItem }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            layout
            onClick={() => setIsOpen(!isOpen)}
            className={`bg-neutral-900/80 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-neutral-800/80 transition-colors cursor-pointer relative overflow-hidden group ${isOpen ? 'ring-2 ring-emerald-500/50' : ''}`}
            transition={{ layout: { duration: 0.4, type: "spring", bounce: 0, stiffness: 200, damping: 25 } }}
        >
            <motion.div layout="position" className="flex items-center gap-4 mb-4">
                <div className="bg-white/5 w-12 h-12 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                </div>
                <div>
                    <motion.h3 layout="position" className="text-xl font-bold text-white leading-tight">{item.title}</motion.h3>
                </div>
            </motion.div>

            <motion.div layout="position">
                <p className="text-neutral-400 text-sm leading-relaxed mb-2">{item.short}</p>
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="pt-4 mt-2 border-t border-white/10">
                            <p className="text-white/90 text-sm leading-relaxed">{item.detail}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className={`absolute top-4 right-4 text-neutral-600 transition-all duration-300 ${isOpen ? 'rotate-45 text-emerald-500' : 'group-hover:text-emerald-400'}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {isOpen ? (
                        <path d="M18 6L6 18M6 6l12 12" />
                    ) : (
                        <>
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="16" />
                            <line x1="8" y1="12" x2="16" y2="12" />
                        </>
                    )}
                </svg>
            </div>
        </motion.div>
    );
}
