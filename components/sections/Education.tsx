"use client";
import { GraduationCap, BookOpen, Award, Brain, Laptop } from "lucide-react";
import { useScrollSection } from "@/components/ui/sticky-scroll-section";
import { useTransform, motion, useMotionValue } from "framer-motion";

export function Education() {
    const sectionProgress = useScrollSection();
    const defaultProgress = useMotionValue(0);
    const progress = sectionProgress || defaultProgress;

    // Adjusted for 150vh container (Content reveals 0.05 to 0.18)

    const titleOpacity = useTransform(progress, [0.05, 0.08], [0, 1]);
    const titleY = useTransform(progress, [0.05, 0.08], [15, 0]);

    const formalOpacity = useTransform(progress, [0.08, 0.11], [0, 1]);
    const formalY = useTransform(progress, [0.08, 0.11], [15, 0]);

    const collegeOpacity = useTransform(progress, [0.11, 0.14], [0, 1]);
    const collegeY = useTransform(progress, [0.11, 0.14], [15, 0]);



    return (
        <div className="h-full w-full flex flex-col items-center justify-center relative py-10 overflow-hidden">
            <div className="max-w-6xl w-full px-4 flex flex-col justify-center h-full">
                <motion.div
                    style={{ opacity: titleOpacity, y: titleY }}
                    className="mb-8 shrink-0"
                >
                    <div className="flex items-center gap-4 mb-2">
                        <div className="flex gap-2 text-emerald-400">
                            <Brain className="h-8 w-8" />
                            <GraduationCap className="h-8 w-8" />
                            <Laptop className="h-8 w-8" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white">
                            Education Pathways
                        </h2>
                    </div>
                    <p className="text-lg text-neutral-400 max-w-3xl">
                        To become a UX/UI Designer, you typically need post-secondary education in design, digital media, interaction design, or human-computer interaction. Ontario offers many relevant programs, including diploma and degree pathways. These programs teach essential skills such as UX research, wireframing, visual design, and user testing. Many designers also supplement with intensive bootcamps and online courses to build real portfolios.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white/90">
                    <motion.div
                        style={{ opacity: formalOpacity, y: formalY }}
                        className="space-y-6 border-l-2 border-white/20 pl-6"
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-emerald-400 mb-4">College & University Programs</h3>
                            <ul className="space-y-3 text-base text-neutral-300">
                                <li className="flex items-start gap-2">
                                    <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                    <div>
                                        <a href="https://www.fanshawec.ca/" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-emerald-300 underline decoration-white/30 hover:decoration-emerald-300 transition-colors">Fanshawe College</a>
                                        <span className="block text-sm text-neutral-500">UX Design (Graduate Certificate)</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                    <div>
                                        <a href="https://www.georgebrown.ca/programs/interactive-media-management-program-postgraduate-g412" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-emerald-300 underline decoration-white/30 hover:decoration-emerald-300 transition-colors">George Brown</a>
                                        <span className="block text-sm text-neutral-500">Interactive Media Management</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                    <div>
                                        <a href="https://mediaarts.humber.ca/programs/ux-design.html" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-emerald-300 underline decoration-white/30 hover:decoration-emerald-300 transition-colors">Humber College</a>
                                        <span className="block text-sm text-neutral-500">User Experience (UX) Design</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                    <div>
                                        <a href="https://admissions.ocadu.ca/program/digital-futures" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-emerald-300 underline decoration-white/30 hover:decoration-emerald-300 transition-colors">OCAD University</a>
                                        <span className="block text-sm text-neutral-500">Digital Futures / Environmental Design</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                    <div>
                                        <a href="https://www.mohawkcollege.ca/centre-for-teaching-learning-innovation/innovation-projects/course-design-development-projects" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-emerald-300 underline decoration-white/30 hover:decoration-emerald-300 transition-colors">Mohawk College</a>
                                        <span className="block text-sm text-neutral-500">Digital Design & Development</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Award className="h-4 w-4 mt-1 text-emerald-400 shrink-0" />
                                    <div>
                                        <a href="https://www.sheridancollege.ca/programs/bachelor-of-interaction-design" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-emerald-300 underline decoration-white/30 hover:decoration-emerald-300 transition-colors">Sheridan College</a>
                                        <span className="block text-sm text-neutral-500">Interaction Design</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ opacity: collegeOpacity, y: collegeY }}
                        className="space-y-6 border-l-2 border-white/20 pl-6"
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <BookOpen className="h-6 w-6 text-emerald-400" /> Alternative Pathways
                            </h3>
                            <ul className="space-y-4 text-base text-neutral-300">
                                <li className="group">
                                    <a href="https://careerfoundry.com/en/courses/become-a-ux-designer/" target="_blank" rel="noopener noreferrer" className="block p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5 hover:border-emerald-500/50">
                                        <strong className="text-emerald-300 group-hover:text-emerald-400 block mb-1">Online UX Bootcamps</strong>
                                        <span className="text-sm">Intensive courses like <em>CareerFoundry</em> or <em>Springboard</em> that focus on portfolio building.</span>
                                    </a>
                                </li>
                                <li className="group">
                                    <div className="block p-3 rounded-lg bg-white/5 border border-white/5">
                                        <strong className="text-emerald-300 block mb-1">Self-Taught & Certifications</strong>
                                        <span className="text-sm">Learn tools like <strong>Figma</strong> and <strong>Adobe XD</strong> via YouTube or official certifications.</span>
                                    </div>
                                </li>
                                <li className="group">
                                    <div className="block p-3 rounded-lg bg-white/5 border border-white/5">
                                        <strong className="text-emerald-300 block mb-1">Portfolio Projects</strong>
                                        <span className="text-sm">Re-designing existing apps or creating concept projects is crucial for hiring.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
