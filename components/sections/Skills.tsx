"use client";
import React from "react";
import { useScrollSection } from "@/components/ui/sticky-scroll-section";
import { useTransform, motion, useMotionValue } from "framer-motion";
import {
    Handshake,
    Search,
    Layout,
    PenTool,
    Eye,
    UserCheck,
    ArrowUpRight
} from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
} from "@/components/ui/dialog";

export function Skills() {
    const sectionProgress = useScrollSection();
    const defaultProgress = useMotionValue(0);
    const progress = sectionProgress || defaultProgress;

    // Adjusted for 150vh container (Content reveals 0.05 to 0.18)
    const titleOpacity = useTransform(progress, [0.05, 0.08], [0, 1]);

    const items = [
        {
            title: "User Research",
            icon: <Search size={28} />,
            desc: "Understanding target audience & behaviors.",
            detail: {
                role: "Understand who the user is (age, habits, goals) and what stops them from engaging.",
                train: "Pick a real site (e.g. Spotify), ask 3 people to do a task, and record where they struggle.",
                responsibility: "Turn observations into clear design decisions."
            }
        },
        {
            title: "Wireframing",
            icon: <Layout size={28} />,
            desc: "Structuring page layouts & user journeys.",
            detail: {
                role: "Design page layouts, buttons, and how a user moves from screen to screen.",
                train: "Learn Figma auto-layout. Re-design a bad landing page focusing only on flow.",
                responsibility: "Make the experience fast, clear, and persuasive."
            }
        },
        {
            title: "Prototyping",
            icon: <PenTool size={28} />,
            desc: "Creating interactive clickable models.",
            detail: {
                role: "Build realistic models to test ideas before coding.",
                train: "Create a clickable prototype in Figma that links 5+ screens together.",
                responsibility: "Simulate the final product to catch errors early."
            }
        },
        {
            title: "Visual Design",
            icon: <Eye size={28} />,
            desc: "Typography, color theory, and layout.",
            detail: {
                role: "Apply UI design principles to wireframes. Create a visual hierarchy that guides the eye.",
                train: "Copy an interface you love pixel-by-pixel to understand spacing and typography.",
                responsibility: "Create a professional, trustworthy aesthetic."
            }
        },
        {
            title: "Usability Testing",
            icon: <UserCheck size={28} />,
            desc: "Validating designs with real users.",
            detail: {
                role: "Observe problems, A/B test layouts, and improve conversion rates.",
                train: "Create two versions of a page (A vs B). Ask users which they prefer and why.",
                responsibility: "Prove your design works better than previous versions."
            }
        },
        {
            title: "Hand-off & Collab",
            icon: <Handshake size={28} />,
            desc: "Working with devs & marketing teams.",
            detail: {
                role: "Explain designs clearly to developers and marketers.",
                train: "Learn basic HTML/CSS. Practice explaining 'why' you made a design choice.",
                responsibility: "Bridge the gap between creative ideas and working products."
            }
        }
    ];

    return (
        <div className="h-full w-full py-10 px-4 flex flex-col items-center justify-center">
            <motion.h2
                style={{ opacity: titleOpacity }}
                className="text-4xl md:text-5xl font-bold text-white mb-10 text-center shrink-0"
            >
                Skills & Training
            </motion.h2>

            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((item, idx) => (
                    <Dialog key={idx}>
                        <DialogTrigger asChild>
                            <div className="group relative bg-neutral-900/40 border border-white/5 p-6 rounded-2xl cursor-pointer hover:bg-neutral-800/60 hover:border-white/10 transition-all duration-300">
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400">
                                    <ArrowUpRight size={20} />
                                </div>

                                <div className="mb-4 text-emerald-400 group-hover:text-emerald-300 transition-colors">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-50 transition-colors">{item.title}</h3>
                                <p className="text-neutral-400 text-sm leading-relaxed pr-6">{item.desc}</p>
                            </div>
                        </DialogTrigger>

                        <DialogContent className="bg-neutral-950 border-neutral-800 text-neutral-100 sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                                    <span className="text-emerald-400">{item.icon}</span>
                                    {item.title}
                                </DialogTitle>
                                <DialogDescription className="text-neutral-400 text-base">
                                    {item.desc}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-6 pt-4">
                                <section>
                                    <span className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.2em] block mb-2">Daily Tasks</span>
                                    <p className="text-sm text-neutral-200 leading-relaxed">{item.detail.role}</p>
                                </section>

                                <section className="bg-emerald-950/20 p-4 rounded-xl border border-emerald-500/10">
                                    <span className="text-[10px] font-black uppercase text-emerald-500/70 tracking-[0.2em] block mb-2">Practical Training</span>
                                    <p className="text-sm text-emerald-100/80 leading-relaxed">{item.detail.train}</p>
                                </section>

                                <section>
                                    <span className="text-[10px] font-black uppercase text-neutral-500 tracking-[0.2em] block mb-2">Core Responsibility</span>
                                    <p className="text-white font-medium italic text-sm leading-relaxed border-l-2 border-emerald-500/50 pl-3">
                                        &quot;{item.detail.responsibility}&quot;
                                    </p>
                                </section>
                            </div>
                        </DialogContent>
                    </Dialog>
                ))}
            </div>
        </div>
    );
}

