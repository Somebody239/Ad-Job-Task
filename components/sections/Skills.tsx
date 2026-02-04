"use client";
import React from "react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { useScrollSection } from "@/components/ui/sticky-scroll-section";
import { useTransform, motion, useMotionValue } from "framer-motion";
import {
    Figma,
    PenTool,
    Search,
    Layout,
    Code,
    Eye,
    MessageSquare,
    Heart,
    Lightbulb,
    Handshake
} from "lucide-react";

interface SkillCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
}

const SkillCard = ({ title, description, icon }: SkillCardProps) => {
    return (
        <div className="relative h-40 w-full rounded-xl bg-neutral-900/50 p-5 flex flex-col justify-between border border-white/10 overflow-hidden group">
            <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
            />
            <div className="relative z-10">
                <div className="mb-3 text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                    {icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
                <p className="text-xs text-neutral-400 leading-tight">{description}</p>
            </div>
        </div>
    );
};

export function Skills() {
    const sectionProgress = useScrollSection();
    const defaultProgress = useMotionValue(0);
    const progress = sectionProgress || defaultProgress;

    // Adjusted for 160vh container (Content reveals 0.05 to 0.20, hold 0.20-0.28)

    const titleOpacity = useTransform(progress, [0.05, 0.08], [0, 1]);

    // Technical Skills
    const techRow1Opacity = useTransform(progress, [0.08, 0.12], [0, 1]);
    const techRow1Y = useTransform(progress, [0.08, 0.12], [20, 0]);

    const techRow2Opacity = useTransform(progress, [0.11, 0.15], [0, 1]);
    const techRow2Y = useTransform(progress, [0.11, 0.15], [20, 0]);

    // Soft Skills - visible by 0.20
    const softSkillsOpacity = useTransform(progress, [0.15, 0.20], [0, 1]);
    const softSkillsY = useTransform(progress, [0.15, 0.20], [20, 0]);

    return (
        <div className="h-full w-full py-10 px-4 flex flex-col items-center justify-center">
            <motion.h2
                style={{ opacity: titleOpacity }}
                className="text-4xl md:text-5xl font-bold text-white mb-10 text-center shrink-0"
            >
                Skills Required
            </motion.h2>

            <div className="max-w-6xl w-full flex flex-col gap-10">
                {/* Technical Skills */}
                <div className="w-full">
                    <motion.h3 style={{ opacity: techRow1Opacity }} className="text-xl font-semibold text-emerald-400 mb-6 border-b border-white/10 pb-2 inline-block">Technical Skills</motion.h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <motion.div style={{ opacity: techRow1Opacity, y: techRow1Y }} className="contents">
                            <SkillCard title="Design Tools" description="Figma, Adobe XD, Sketch, Photoshop" icon={<Figma size={28} />} />
                            <SkillCard title="Prototyping" description="Wireframes & interactive prototypes" icon={<PenTool size={28} />} />
                            <SkillCard title="User Research" description="Surveys, interviews, testing" icon={<Search size={28} />} />
                        </motion.div>
                        <motion.div style={{ opacity: techRow2Opacity, y: techRow2Y }} className="contents">
                            <SkillCard title="Info Architecture" description="Structuring content logically" icon={<Layout size={28} />} />
                            <SkillCard title="Front-End" description="Basic HTML/CSS knowledge" icon={<Code size={28} />} />
                            <SkillCard title="Accessibility" description="WCAG/AODA standards" icon={<Eye size={28} />} />
                        </motion.div>
                    </div>
                </div>

                {/* Soft Skills */}
                <motion.div style={{ opacity: softSkillsOpacity, y: softSkillsY }}>
                    <h3 className="text-xl font-semibold text-purple-400 mb-6 border-b border-white/10 pb-2 inline-block">Soft Skills</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="p-4 rounded-xl bg-neutral-900 border border-white/5 hover:border-purple-500/50 transition-colors">
                            <MessageSquare className="text-purple-400 mb-2" size={20} />
                            <h4 className="text-base font-bold text-white">Communication</h4>
                        </div>
                        <div className="p-4 rounded-xl bg-neutral-900 border border-white/5 hover:border-purple-500/50 transition-colors">
                            <Heart className="text-purple-400 mb-2" size={20} />
                            <h4 className="text-base font-bold text-white">Empathy</h4>
                        </div>
                        <div className="p-4 rounded-xl bg-neutral-900 border border-white/5 hover:border-purple-500/50 transition-colors">
                            <Lightbulb className="text-purple-400 mb-2" size={20} />
                            <h4 className="text-base font-bold text-white">Problem Solving</h4>
                        </div>
                        <div className="p-4 rounded-xl bg-neutral-900 border border-white/5 hover:border-purple-500/50 transition-colors">
                            <Handshake className="text-purple-400 mb-2" size={20} />
                            <h4 className="text-base font-bold text-white">Teamwork</h4>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
