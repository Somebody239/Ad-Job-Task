"use client";

import { FC, ReactNode, useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";
import { useScrollSection } from "@/components/ui/sticky-scroll-section";

interface TextRevealByWordProps {
    text: string;
    className?: string;
}

const TextRevealByWord: FC<TextRevealByWordProps> = ({
    text,
    className,
}) => {
    const targetRef = useRef<HTMLDivElement | null>(null);

    // Try to use parent section scroll first, fall back to element scroll
    const sectionProgress = useScrollSection();
    const { scrollYProgress: localProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"],
    });

    // If using section progress, we need a default motion value if context is null
    // But standard hook rules apply, so we can't conditionally use hooks.
    // Fortunately hooks are always called above.

    const progress = sectionProgress || localProgress;

    // Map portion of section scroll to reveal animation
    const revealProgress = useTransform(progress, [0.2, 0.55], [0, 1]);

    const words = text.split(" ");

    return (
        <div ref={targetRef} className={cn("relative z-20", className)}>
            <div
                className={
                    "mx-auto flex max-w-4xl items-center bg-transparent px-[1rem] py-[5rem]"
                }
            >
                <p
                    className={
                        "flex flex-wrap p-5 text-2xl font-bold text-black/20 dark:text-white/20 md:p-8 md:text-3xl lg:p-10 lg:text-4xl xl:text-5xl"
                    }
                >
                    {words.map((word, i) => {
                        const start = i / words.length;
                        const end = start + 1 / words.length;
                        return (
                            <Word key={i} progress={revealProgress} range={[start, end]}>
                                {word}
                            </Word>
                        );
                    })}
                </p>
            </div>
        </div>
    );
};

interface WordProps {
    children: ReactNode;
    progress: MotionValue<number>;
    range: [number, number];
}

const Word: FC<WordProps> = ({ children, progress, range }) => {
    const opacity = useTransform(progress, range, [0, 1]);
    return (
        <span className="xl:lg-3 relative mx-1 lg:mx-2.5">
            <span className={"absolute opacity-30"}>{children}</span>
            <motion.span
                style={{ opacity: opacity }}
                className={"text-black dark:text-white"}
            >
                {children}
            </motion.span>
        </span>
    );
};

export { TextRevealByWord };
