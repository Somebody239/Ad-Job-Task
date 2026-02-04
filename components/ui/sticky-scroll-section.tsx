"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import React, { useRef, createContext, useContext } from "react";

interface StickyScrollSectionProps {
    children: React.ReactNode;
    index?: number;
}

const ScrollSectionContext = createContext<MotionValue<number> | null>(null);

export const useScrollSection = () => {
    const context = useContext(ScrollSectionContext);
    return context;
}

export function StickyScrollSection({ children, index = 0 }: StickyScrollSectionProps) {
    const targetRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"],
    });

    // Container Height: 160vh
    // Sticky Range: 160 - 100 = 60vh
    // Sticky End Progress: 60 / 160 = 0.375

    // Animation Phases:
    // 0.00 - 0.05: Entry (Very fast fade in)
    // 0.05 - 0.20: Child content reveals
    // 0.20 - 0.28: HOLD PHASE (Everything visible) <- SNAP HERE
    // 0.28 - 0.37: Exit (Fade out)

    // Snap point at 0.20 progress = 0.20 * 160vh = 32vh from section top

    const isHero = index === 0;

    const opacity = useTransform(scrollYProgress, [0, 0.05, 0.28, 0.37], [isHero ? 1 : 0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.05, 0.28, 0.37], [isHero ? 1 : 0.97, 1, 1, 0.97]);
    const blur = useTransform(scrollYProgress, [0, 0.05, 0.28, 0.37], [isHero ? "0px" : "6px", "0px", "0px", "6px"]);

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "0%"]);

    return (
        <ScrollSectionContext.Provider value={scrollYProgress}>
            <div ref={targetRef} className="h-[160vh] w-full relative">
                {/* 
                    SNAP POINT: Only snap to the "fully visible" position.
                    For Hero (index 0): snap at top (content already visible)
                    For others: snap at 32vh (after content has faded in)
                */}
                <div
                    className={`absolute left-0 w-full h-0 snap-start snap-always ${isHero ? 'top-0' : 'top-[32vh]'}`}
                />

                <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                    <motion.div
                        style={{ opacity, scale, filter: `blur(${blur})`, y }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        {children}
                    </motion.div>
                </div>
            </div>
        </ScrollSectionContext.Provider>
    );
}
