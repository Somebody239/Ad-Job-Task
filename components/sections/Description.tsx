"use client";

import { motion } from "framer-motion";

export function Description() {
    return (
        <section className="py-32 bg-black min-h-screen flex flex-col items-center justify-center">
            <div className="max-w-4xl mx-auto px-6 text-center">
                {/* Section Tag */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium uppercase tracking-wider mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    About This Role
                </motion.div>

                {/* Paragraph 1 */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-neutral-300 text-xl md:text-2xl leading-relaxed mb-8"
                >
                    A UI/UX Designer in the advertising industry designs digital experiences such as campaign websites, landing pages, and mobile interfaces that are easy to use, visually clear, and aligned with brand and marketing goals. Their main focus is understanding how users behave and designing layouts that guide people toward actions like clicking, signing up, or buying.
                </motion.p>

                {/* Paragraph 2 */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-neutral-400 text-lg md:text-xl leading-relaxed"
                >
                    They work closely with marketers and developers to turn creative ideas into real, working designs, while testing and improving layouts based on user feedback and performance data to make sure campaigns are both engaging and effective.
                </motion.p>
            </div>
        </section>
    );
}
