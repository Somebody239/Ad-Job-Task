"use client";
import React from "react";
import { SparklesCore } from "@/components/ui/sparkles";
import { AnimatedText } from "@/components/ui/animated-text";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <div className="h-screen relative w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md">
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
