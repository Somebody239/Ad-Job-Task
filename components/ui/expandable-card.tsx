"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { X, Plus } from "lucide-react";

interface ExpandableCardProps {
    title: string;
    icon?: React.ReactNode;
    description: string;
    children?: React.ReactNode;
    className?: string;
    classNameExpanded?: string;
    [key: string]: unknown;
}

export function ExpandableCard({
    title,
    icon,
    description,
    children,
    className,
    classNameExpanded
}: ExpandableCardProps) {
    const [active, setActive] = React.useState(false);
    const cardRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setActive(false);
        };
        if (active) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", onKeyDown);
        } else {
            document.body.style.overflow = "unset";
        }
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [active]);

    return (
        <>
            <AnimatePresence>
                {active && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActive(false)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] cursor-zoom-out"
                    />
                )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
                {active && (
                    <div className="fixed inset-0 grid place-items-center z-[110] p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            ref={cardRef}
                            className={cn(
                                "w-full max-w-[550px] bg-neutral-900 border border-white/10 rounded-3xl shadow-2xl pointer-events-auto relative overflow-hidden",
                                classNameExpanded
                            )}
                        >
                            <button
                                onClick={() => setActive(false)}
                                className="absolute top-6 right-6 h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-20"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="p-8 pb-4">
                                <div className="flex gap-4 items-center mb-6">
                                    <div className="text-emerald-400 p-3 bg-emerald-400/10 rounded-2xl">
                                        {icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-3xl leading-tight">{title}</h3>
                                        <p className="text-neutral-400 text-lg mt-1">{description}</p>
                                    </div>
                                </div>
                                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                            </div>

                            <div className="px-8 pb-8 text-neutral-300 max-h-[60vh] overflow-y-auto custom-scrollbar">
                                {children}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActive(true)}
                className={cn(
                    "relative p-6 flex flex-col justify-between h-52 bg-neutral-900/40 border border-white/5 rounded-2xl cursor-pointer hover:bg-neutral-800/60 hover:border-emerald-500/50 transition-all group overflow-hidden",
                    className
                )}
            >
                {/* Subtle Glow Background */}
                <div className="absolute -inset-1 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity blur-xl shadow-inner" />

                <div className="flex justify-between items-start relative z-10">
                    <div className="text-emerald-400 p-2.5 bg-emerald-400/5 rounded-xl group-hover:bg-emerald-400/20 transition-colors">
                        {icon}
                    </div>
                    <div className="h-9 w-9 flex items-center justify-center rounded-full bg-white/5 text-white/30 group-hover:text-emerald-400 group-hover:bg-emerald-400/10 transition-all border border-transparent group-hover:border-emerald-500/30">
                        <Plus className="w-5 h-5" />
                    </div>
                </div>

                <div className="relative z-10">
                    <h3 className="text-white font-bold text-xl mb-2 group-hover:text-emerald-300 transition-colors">{title}</h3>
                    <p className="text-neutral-500 text-sm line-clamp-2 leading-relaxed group-hover:text-neutral-400 transition-colors">
                        {description}
                    </p>
                </div>
            </motion.div>
        </>
    );
}

