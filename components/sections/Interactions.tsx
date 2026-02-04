"use client";
import React from "react";
import { Users, Code2, Briefcase, Megaphone, Target, UserCheck } from "lucide-react";
import { useScrollSection } from "@/components/ui/sticky-scroll-section";
import { useTransform, motion, useMotionValue } from "framer-motion";

export function Interactions() {
    const sectionProgress = useScrollSection();
    const defaultProgress = useMotionValue(0);
    const progress = sectionProgress || defaultProgress;

    // Adjusted for 160vh container (Content reveals 0.05 to 0.20, hold 0.20-0.28)

    // Background fade: 0.0 - 0.08
    const bgOpacity = useTransform(progress, [0.0, 0.08], [0, 1]);

    // Title fade: 0.05 - 0.10
    const titleOpacity = useTransform(progress, [0.05, 0.10], [0, 1]);
    const titleY = useTransform(progress, [0.05, 0.10], [15, 0]);

    // Row 1: 0.10 - 0.15
    const row1Opacity = useTransform(progress, [0.10, 0.15], [0, 1]);
    const row1Y = useTransform(progress, [0.10, 0.15], [20, 0]);

    // Row 2: 0.15 - 0.20
    const row2Opacity = useTransform(progress, [0.15, 0.20], [0, 1]);
    const row2Y = useTransform(progress, [0.15, 0.20], [20, 0]);

    return (
        <div className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Grid */}
            <motion.div
                style={{ opacity: bgOpacity }}
                className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
            />

            <div className="relative z-10 max-w-5xl w-full px-4">
                <motion.h2
                    style={{ opacity: titleOpacity, y: titleY }}
                    className="text-4xl font-bold text-white mb-16 text-center"
                >
                    Interactions & Collaboration
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <motion.div style={{ opacity: row1Opacity, y: row1Y }} className="contents">
                        <InteractionCard
                            icon={<Briefcase className="w-8 h-8 text-blue-400" />}
                            title="Product Managers"
                            desc="Align design goals with business strategy and roadmap."
                        />
                        <InteractionCard
                            icon={<Code2 className="w-8 h-8 text-emerald-400" />}
                            title="Developers"
                            desc="Translate visual designs into code, ensure feasibility."
                        />
                        <InteractionCard
                            icon={<Users className="w-8 h-8 text-pink-400" />}
                            title="UX Researchers"
                            desc="Coordinate testing and user studies to refine decisions."
                        />
                    </motion.div>

                    <motion.div style={{ opacity: row2Opacity, y: row2Y }} className="contents">
                        <InteractionCard
                            icon={<Megaphone className="w-8 h-8 text-yellow-400" />}
                            title="Marketing Teams"
                            desc="Ensure design and user journeys align with campaigns."
                        />
                        <InteractionCard
                            icon={<UserCheck className="w-8 h-8 text-purple-400" />}
                            title="Stakeholders"
                            desc="Present designs, gather feedback, and justify decisions."
                        />
                        <InteractionCard
                            icon={<Target className="w-8 h-8 text-red-400" />}
                            title="Project Managers"
                            desc="Sync on timelines, deliverables, and milestones."
                        />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

function InteractionCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="bg-neutral-900/80 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-neutral-800/80 transition-all hover:-translate-y-1">
            <div className="bg-white/5 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">{desc}</p>
        </div>
    );
}
