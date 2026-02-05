"use client";
import React from "react";
import { SparklesCore } from "@/components/ui/sparkles";
import { AnimatedText } from "@/components/ui/animated-text";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <div className="h-screen relative w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md">
            {/* Scribble Lines */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                <svg className="w-full h-full" overflow="visible">
                    <defs>
                        <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ff0000" />
                            <stop offset="20%" stopColor="#ff9a00" />
                            <stop offset="40%" stopColor="#d0de21" />
                            <stop offset="60%" stopColor="#4fdc4a" />
                            <stop offset="80%" stopColor="#3fdad8" />
                            <stop offset="100%" stopColor="#2fc9e2" />
                        </linearGradient>
                    </defs>

                    {/* Top Left Scribble */}
                    <motion.path
                        d="M -50 100 Q 50 50 100 -50"
                        stroke="url(#rainbow-gradient)"
                        strokeWidth="4"
                        fill="none"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.6 }}
                        transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
                    />
                    <motion.path
                        d="M -30 150 Q 80 80 150 -30"
                        stroke="url(#rainbow-gradient)"
                        strokeWidth="2"
                        fill="none"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.4 }}
                        transition={{ duration: 2.5, delay: 0.2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
                    />

                    {/* Bottom Right Scribble */}
                    <motion.path
                        d="M 100% 80% Q 90% 90% 80% 100%" // Approximate positioning, needs refinement based on container size usually, but SVG scales. 
                    // Actually strict coordinates might be better or percentages if viewBox is set. 
                    // Let's use absolute positioning relative to a standard view or percent-based if possible.
                    // SVG paths don't support simple % in d attribute directly like that.
                    // Instead, we will use a separate absolute div for corners or huge SVG with responsive pathing.
                    // For simplicity in this prompt, let's use fixed paths that "look" like corners or use multiple SVGs.
                    />
                </svg>

                {/* Top Left Corner */}
                <svg className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none opacity-60" viewBox="0 0 500 500">
                    <motion.path
                        d="M -20 200 C 50 200, 150 150, 200 -20"
                        stroke="url(#rainbow-gradient-1)"
                        strokeWidth="4"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                    />
                    <motion.path
                        d="M -20 250 C 70 240, 180 180, 250 -20"
                        stroke="url(#rainbow-gradient-1)"
                        strokeWidth="2"
                        strokeDasharray="10 10"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
                    />
                    <defs>
                        <linearGradient id="rainbow-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#ef4444" />
                            <stop offset="25%" stopColor="#eab308" />
                            <stop offset="50%" stopColor="#22c55e" />
                            <stop offset="75%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Bottom Right Corner */}
                <svg className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none opacity-60" viewBox="0 0 500 500">
                    <motion.path
                        d="M 520 300 C 450 300, 350 350, 300 520"
                        stroke="url(#rainbow-gradient-2)"
                        strokeWidth="4"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                    />
                    <motion.path
                        d="M 520 250 C 430 260, 320 320, 250 520"
                        stroke="url(#rainbow-gradient-2)"
                        strokeWidth="2"
                        strokeDasharray="20 10"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
                    />
                    <defs>
                        <linearGradient id="rainbow-gradient-2" x1="100%" y1="100%" x2="0%" y2="0%">
                            <stop offset="0%" stopColor="#ef4444" />
                            <stop offset="25%" stopColor="#eab308" />
                            <stop offset="50%" stopColor="#22c55e" />
                            <stop offset="75%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="w-full absolute inset-0 h-screen">
                <SparklesCore
                    id="tsparticlesfullpage"
                    background="transparent"
                    minSize={0.6}
                    maxSize={1.4}
                    particleDensity={100}
                    className="w-full h-full"
                    particleColor="#FFFFFF"
                />
            </div>
            <div className="relative z-20 flex flex-col items-center justify-center gap-4">
                <AnimatedText
                    text="UI/UX Designer"
                    textClassName="text-6xl md:text-9xl font-bold text-white tracking-tighter"
                    underlineClassName="hidden"
                />
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-neutral-400 text-xl md:text-2xl text-center max-w-2xl px-4"
                >
                    Compelling experiences. Intuitive interfaces.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0, duration: 1 }}
                    className="mt-8 text-sm text-neutral-500 animate-bounce"
                >
                    Scroll to explore
                </motion.div>
            </div>

            {/* Radial Gradient to prevent sharp edges */}
            <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
        </div>
    );
}
