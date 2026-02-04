"use client";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import { useScrollSection } from "@/components/ui/sticky-scroll-section";
import { useTransform, motion, useMotionValue } from "framer-motion";

export function Education() {
    const sectionProgress = useScrollSection();
    const defaultProgress = useMotionValue(0);
    const progress = sectionProgress || defaultProgress;

    // Adjusted for 160vh container (Content reveals 0.05 to 0.20, hold 0.20-0.28)

    // All content must be visible by 0.20 to enjoy hold phase

    // 1. Title: 0.05 - 0.09
    const titleOpacity = useTransform(progress, [0.05, 0.09], [0, 1]);
    const titleY = useTransform(progress, [0.05, 0.09], [15, 0]);

    // 2. Formal: 0.09 - 0.13
    const formalOpacity = useTransform(progress, [0.09, 0.13], [0, 1]);
    const formalY = useTransform(progress, [0.09, 0.13], [15, 0]);

    // 3. College: 0.13 - 0.17
    const collegeOpacity = useTransform(progress, [0.13, 0.17], [0, 1]);
    const collegeY = useTransform(progress, [0.13, 0.17], [15, 0]);

    // 4. Alternative: 0.17 - 0.20
    const altOpacity = useTransform(progress, [0.17, 0.20], [0, 1]);
    const altY = useTransform(progress, [0.17, 0.20], [15, 0]);

    return (
        <div className="h-full w-full flex flex-col items-center justify-center relative py-10 overflow-hidden">
            <div className="max-w-5xl w-full px-4 flex flex-col justify-center h-full">
                <motion.h2
                    style={{ opacity: titleOpacity, y: titleY }}
                    className="text-4xl md:text-5xl font-bold text-white mb-8 flex items-center gap-4 shrink-0"
                >
                    <GraduationCap className="h-10 w-10 text-emerald-400" />
                    Education Required
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white/90">
                    <motion.div
                        style={{ opacity: formalOpacity, y: formalY }}
                        className="space-y-4 border-l-2 border-white/20 pl-6"
                    >
                        <h3 className="text-2xl font-bold text-emerald-400">Formal Education</h3>
                        <p className="text-lg leading-relaxed text-neutral-300">
                            Bachelor's degree in design, digital media, interaction design, or HCI.
                            Employers value degrees like <span className="text-white font-bold">Visual Arts</span> or <span className="text-white font-bold">Digital Media</span>.
                        </p>
                    </motion.div>

                    <motion.div
                        style={{ opacity: collegeOpacity, y: collegeY }}
                        className="space-y-4 border-l-2 border-white/20 pl-6"
                    >
                        <h3 className="text-2xl font-bold text-emerald-400">College / Certificate</h3>
                        <ul className="space-y-2 text-base text-neutral-300">
                            <li className="flex items-start gap-2">
                                <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                <div><strong className="text-white">Fanshawe</strong> – UX Design (Grad Cert)</div>
                            </li>
                            <li className="flex items-start gap-2">
                                <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                <div><strong className="text-white">McMaster</strong> – UX/UI Professional</div>
                            </li>
                            <li className="flex items-start gap-2">
                                <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                <div><strong className="text-white">Sheridan</strong> – Interaction Design</div>
                            </li>
                        </ul>
                    </motion.div>

                    <motion.div
                        style={{ opacity: altOpacity, y: altY }}
                        className="space-y-4 border-l-2 border-white/20 pl-6 md:col-span-2"
                    >
                        <h3 className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
                            <BookOpen className="h-6 w-6" /> Alternative Pathways
                        </h3>
                        <p className="text-lg text-neutral-300">
                            Intensive bootcamps (Figma, Adobe XD) are widely used to build practical skills and portfolios.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
