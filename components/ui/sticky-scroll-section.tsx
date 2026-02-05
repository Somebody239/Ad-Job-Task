"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import React, { useRef, createContext, useContext, useEffect, useCallback } from "react";

interface StickyScrollSectionProps {
    children: React.ReactNode;
    index?: number;
}

const ScrollSectionContext = createContext<MotionValue<number> | null>(null);

export const useScrollSection = () => {
    const context = useContext(ScrollSectionContext);
    return context;
}

function smoothScrollTo(targetY: number, duration: number = 800) {
    const startY = window.scrollY;
    const diff = targetY - startY;
    const startTime = performance.now();

    function easeOutQuint(x: number): number {
        return 1 - Math.pow(1 - x, 5);
    }

    function step(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuint(progress);

        window.scrollTo(0, startY + diff * easedProgress);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

export function StickyScrollSection({ children, index = 0 }: StickyScrollSectionProps) {
    const targetRef = useRef<HTMLDivElement>(null);
    const isHero = index === 0;

    const scrollTimeout = useRef<NodeJS.Timeout | undefined>(undefined);
    const lastSnapTarget = useRef<number>(-1); // Track where we last snapped

    // Height 150vh, Snap Offset 27vh
    const checkSnap = useCallback(() => {
        if (!targetRef.current) return;

        const rect = targetRef.current.getBoundingClientRect();
        const sectionTopAbsolute = window.scrollY + rect.top;
        const viewportHeight = window.innerHeight;

        const snapPointTop = sectionTopAbsolute;
        const snapPointHold = sectionTopAbsolute + (viewportHeight * 0.27);
        const currentScroll = window.scrollY;

        // Threshold to trigger a snap (Increased to 35% of viewport to grab harder)
        const SNAP_THRESHOLD = viewportHeight * 0.35;

        // Threshold to "break free" (if we are closer than this to the last snap, don't snap again)
        const IGNORE_THRESHOLD = 50;

        let target = -1;

        if (isHero) {
            // Hero Snap Logic
            const dist = Math.abs(currentScroll - snapPointTop);
            if (dist < SNAP_THRESHOLD) {
                // Only snap if we aren't already sitting right on it
                if (Math.abs(currentScroll - lastSnapTarget.current) > IGNORE_THRESHOLD) {
                    target = snapPointTop;
                }
            }
        } else {
            // Standard Section Snap Logic
            const dist = Math.abs(currentScroll - snapPointHold);
            if (dist < SNAP_THRESHOLD) {
                // Only snap if we aren't already sitting right on it
                if (Math.abs(currentScroll - lastSnapTarget.current) > IGNORE_THRESHOLD) {
                    target = snapPointHold;
                }
            }
        }

        if (target !== -1) {
            lastSnapTarget.current = target; // Remember this snap
            smoothScrollTo(target, 1000); // Slightly faster snap 1s
        }
    }, [isHero]);

    useEffect(() => {
        const handleScroll = () => {
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
            // 150ms debounce: wait for scroll to truly stop
            scrollTimeout.current = setTimeout(checkSnap, 150);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        };
    }, [checkSnap]);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"],
    });

    // 150vh height logic
    // Phases: 0.05 (Entry) -> 0.18 (Reveal) -> 0.28 (Hold) -> 0.33 (Exit)

    const opacity = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.33], [isHero ? 1 : 0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.33], [isHero ? 1 : 0.97, 1, 1, 0.97]);
    const blur = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.33], [isHero ? "0px" : "6px", "0px", "0px", "6px"]);
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "0%"]);

    return (
        <ScrollSectionContext.Provider value={scrollYProgress}>
            <div ref={targetRef} className="h-[150vh] w-full relative">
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
