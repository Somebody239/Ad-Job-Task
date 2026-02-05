"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ExpandableCardProps {
    title: string;
    description: string;
    children?: React.ReactNode;
    className?: string;
    classNameExpanded?: string;
    header?: React.ReactNode;
}

export function ExpandableCard({
    title,
    description,
    children,
    className,
    classNameExpanded,
    header,
}: ExpandableCardProps) {
    const [active, setActive] = React.useState(false);
    const cardRef = React.useRef<HTMLDivElement>(null);
    const id = React.useId();

    React.useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setActive(false);
            }
        };

        const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
                setActive(false);
            }
        };

        window.addEventListener("keydown", onKeyDown);
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("touchstart", handleClickOutside);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("touchstart", handleClickOutside);
        };
    }, []);

    return (
        <>
            <AnimatePresence>
                {active && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-md h-full w-full z-10"
                    />
                )}
            </AnimatePresence>
            <AnimatePresence>
                {active && (
                    <div
                        className={cn(
                            "fixed inset-0 grid place-items-center z-[100] sm:mt-16 before:pointer-events-none",
                        )}
                    >
                        <motion.div
                            layoutId={`card-${title}-${id}`}
                            ref={cardRef}
                            className={cn(
                                "w-full max-w-[850px] h-full flex flex-col overflow-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch] sm:rounded-t-3xl bg-neutral-950 relative",
                                classNameExpanded,
                            )}
                        >
                            <motion.div layoutId={`image-${title}-${id}`}>
                                <div className="relative before:absolute before:inset-x-0 before:bottom-[-1px] before:h-[70px] before:z-50 before:bg-gradient-to-t before:from-neutral-950">
                                    <div className="w-full h-80">
                                        {header}
                                    </div>
                                </div>
                            </motion.div>
                            <div className="relative h-full before:fixed before:inset-x-0 before:bottom-0 before:h-[70px] before:z-50 before:bg-gradient-to-t before:from-neutral-950">
                                <div className="flex justify-between items-start p-8 h-auto">
                                    <div>
                                        <motion.p
                                            layoutId={`description-${description}-${id}`}
                                            className="text-neutral-400 text-lg"
                                        >
                                            {description}
                                        </motion.p>
                                        <motion.h3
                                            layoutId={`title-${title}-${id}`}
                                            className="font-semibold text-white text-4xl sm:text-4xl mt-0.5"
                                        >
                                            {title}
                                        </motion.h3>
                                    </div>
                                    <motion.button
                                        aria-label="Close card"
                                        layoutId={`button-${title}-${id}`}
                                        className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-neutral-950 text-white/70 border border-neutral-800 hover:border-neutral-700 hover:text-white transition-colors duration-300 focus:outline-none"
                                        onClick={() => setActive(false)}
                                    >
                                        <motion.div
                                            animate={{ rotate: active ? 45 : 0 }}
                                            transition={{ duration: 0.4 }}
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M5 12h14" />
                                                <path d="M12 5v14" />
                                            </svg>
                                        </motion.div>
                                    </motion.button>
                                </div>
                                <div className="relative px-6 sm:px-8">
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="text-neutral-400 text-base pb-10 flex flex-col items-start gap-4 overflow-auto"
                                    >
                                        {children}
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <motion.div
                role="dialog"
                aria-labelledby={`card-title-${id}`}
                aria-modal="true"
                layoutId={`card-${title}-${id}`}
                onClick={() => setActive(true)}
                className={cn(
                    "p-3 flex flex-col justify-between items-center bg-neutral-950 rounded-2xl cursor-pointer border border-neutral-800 hover:border-emerald-500/30 transition-colors",
                    className,
                )}
            >
                <div className="flex gap-4 flex-col w-full">
                    <motion.div layoutId={`image-${title}-${id}`}>
                        <div className="w-full h-48 rounded-lg overflow-hidden">
                            {header}
                        </div>
                    </motion.div>
                    <div className="flex justify-between items-center px-1 pb-1">
                        <div className="flex flex-col">
                            <motion.p
                                layoutId={`description-${description}-${id}`}
                                className="text-neutral-400 text-sm font-medium line-clamp-1"
                            >
                                {description}
                            </motion.p>
                            <motion.h3
                                layoutId={`title-${title}-${id}`}
                                className="text-white font-semibold"
                            >
                                {title}
                            </motion.h3>
                        </div>
                        <motion.button
                            aria-label="Open card"
                            layoutId={`button-${title}-${id}`}
                            className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full bg-neutral-950 text-white/70 border border-neutral-800 hover:border-neutral-700 hover:text-white transition-colors duration-300 focus:outline-none"
                        >
                            <motion.div
                                animate={{ rotate: active ? 45 : 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </motion.div>
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </>
    );
}
