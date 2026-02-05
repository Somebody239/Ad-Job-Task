"use client";
import React from 'react';
import { ExpandableCard } from "@/components/ui/expandable-card";
import { TextShimmer } from "@/components/ui/text-shimmer";
import {
    Search,
    Layout,
    TestTube2,
    Handshake,
} from "lucide-react";

export function Duties() {
    return (
        <section className="py-32 bg-black min-h-screen flex flex-col items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 w-full">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Core Scope
                    </div>
                    <TextShimmer className="text-4xl md:text-6xl font-bold tracking-tight" duration={2}>
                        Core Responsibilities
                    </TextShimmer>
                    <p className="text-neutral-500 text-xl max-w-2xl mx-auto">
                        Structured workflows designed to bridge user needs with business goals.
                        Click below to explore the details.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

                    {/* 1. User Research */}
                    <ExpandableCard
                        title="User Research"
                        description="Identify target audience habits & find blockers through data-backed discovery."
                        header={
                            <div className="w-full h-full bg-gradient-to-br from-blue-900/40 to-neutral-900 flex items-center justify-center">
                                <Search className="w-24 h-24 text-blue-400" />
                            </div>
                        }
                    >
                        <div className="space-y-8">
                            <section>
                                <h4 className="text-xl font-semibold text-white mb-3">User Research</h4>
                                <p>
                                    User research is the systematic process of understanding the people you’re designing for — their goals, behavior patterns, frustrations, and motivations. Instead of guessing what users want, a UX designer gathers real data through qualitative and quantitative methods.
                                </p>
                                <p className="mt-4">
                                    Good user research reveals who the audience truly is, what they need, why they might struggle, and how design changes impact their experience.
                                </p>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">How It Works</h4>
                                <ul className="space-y-3 list-disc pl-5 marker:text-blue-500">
                                    <li><strong className="text-white">Define questions:</strong> What problem are we solving? What do we need to understand?</li>
                                    <li><strong className="text-white">Choose methods:</strong> Surveys, user interviews, observations, and analytics (heatmaps).</li>
                                    <li><strong className="text-white">Recruit users:</strong> Pick people matching user personas.</li>
                                    <li><strong className="text-white">Conduct sessions:</strong> Ask open-ended questions and document reactions.</li>
                                    <li><strong className="text-white">Synthesize:</strong> Group insights into patterns and journey maps.</li>
                                </ul>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">How to Train</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-blue-400 font-medium mb-1">Courses</h5>
                                        <p className="text-sm">Coursera UX Intro, Google UX Certificate.</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-blue-400 font-medium mb-1">Practice</h5>
                                        <p className="text-sm">Interview 5 people about an app. Collect feedback and identify patterns.</p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </ExpandableCard>

                    {/* 2. Layout Design */}
                    <ExpandableCard
                        title="Layout Design"
                        description="Build wireframes, navigation, and user flows that create clear journeys."
                        header={
                            <div className="w-full h-full bg-gradient-to-br from-emerald-900/40 to-neutral-900 flex items-center justify-center">
                                <Layout className="w-24 h-24 text-emerald-400" />
                            </div>
                        }
                    >
                        <div className="space-y-8">
                            <section>
                                <h4 className="text-xl font-semibold text-white mb-3">Layout Design</h4>
                                <p>
                                    Layout design is about organizing content and interactive elements so users can complete tasks without confusion. It involves creating wireframes (blueprints), defining user flows, and establishing navigation structures.
                                </p>
                                <p className="mt-4">
                                    A strong layout helps users know where they are, what to do next, and why they should care — guiding them toward goals like signing up or purchasing.
                                </p>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">What You Actually Do</h4>
                                <ul className="space-y-3 list-disc pl-5 marker:text-emerald-500">
                                    <li><strong className="text-white">Create wireframes:</strong> Basic visual representations showing content hierarchy.</li>
                                    <li><strong className="text-white">Map navigation:</strong> Defined paths for how users move between sections.</li>
                                    <li><strong className="text-white">Build flows:</strong> Step-by-step paths users take toward goals.</li>
                                </ul>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">How to Train</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-emerald-400 font-medium mb-1">Tools</h5>
                                        <p className="text-sm">Figma, Adobe XD, Sketch.</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-emerald-400 font-medium mb-1">Practice</h5>
                                        <p className="text-sm">Recreate wireframes from favorite apps. Sketch navigation flows.</p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </ExpandableCard>

                    {/* 3. Continuous Testing */}
                    <ExpandableCard
                        title="Continuous Testing"
                        description="A/B test layouts and iterate based on feedback to validate performance."
                        header={
                            <div className="w-full h-full bg-gradient-to-br from-purple-900/40 to-neutral-900 flex items-center justify-center">
                                <TestTube2 className="w-24 h-24 text-purple-400" />
                            </div>
                        }
                    >
                        <div className="space-y-8">
                            <section>
                                <h4 className="text-xl font-semibold text-white mb-3">Continuous Testing</h4>
                                <p>
                                    Continuous testing means designing, measuring, learning, and repeating. A UX designer never assumes designs are perfect. We test versions (button positions, headlines) to find what works best.
                                </p>
                                <p className="mt-4">
                                    Testing not only catches issues, it proves design decisions with data.
                                </p>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">The Process</h4>
                                <ul className="space-y-3 list-disc pl-5 marker:text-purple-500">
                                    <li><strong className="text-white">Define:</strong> What do we want to improve? (e.g. conversions).</li>
                                    <li><strong className="text-white">Create variants:</strong> Separate versions of a page or prototype.</li>
                                    <li><strong className="text-white">Release:</strong> Show to real users or test in labs.</li>
                                    <li><strong className="text-white">Analyze:</strong> Use heatmaps, metrics, and feedback to iterate.</li>
                                </ul>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">How to Train</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-purple-400 font-medium mb-1">Resources</h5>
                                        <p className="text-sm">VWO A/B Testing Guide, NNGroup Usability.</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-purple-400 font-medium mb-1">Portfolio</h5>
                                        <p className="text-sm">Create two landing page versions. Test on peers. Display results.</p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </ExpandableCard>

                    {/* 4. Agency Sync */}
                    <ExpandableCard
                        title="Agency Sync"
                        description="Sync with Devs and Marketing teams daily to bridge ideas and execution."
                        header={
                            <div className="w-full h-full bg-gradient-to-br from-orange-900/40 to-neutral-900 flex items-center justify-center">
                                <Handshake className="w-24 h-24 text-orange-400" />
                            </div>
                        }
                    >
                        <div className="space-y-8">
                            <section>
                                <h4 className="text-xl font-semibold text-white mb-3">Agency Sync</h4>
                                <p>
                                    &quot;Agency sync&quot; refers to communicating and collaborating clearly with cross-functional teams. You don&apos;t work in isolation. You work with Developers (who build), Marketing (who define goals), and PMs (who schedule).
                                </p>
                                <p className="mt-4">
                                    Good agency sync means aligning goals, understanding constraints, and ensures everyone moves in the same direction.
                                </p>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">Daily Tasks</h4>
                                <ul className="space-y-3 list-disc pl-5 marker:text-orange-500">
                                    <li><strong className="text-white">Standups:</strong> Daily check-ins to report progress.</li>
                                    <li><strong className="text-white">Updates:</strong> Sharing design adjustments with developers.</li>
                                    <li><strong className="text-white">Translation:</strong> Explaining marketing goals in design terms.</li>
                                    <li><strong className="text-white">Coordination:</strong> Aligning on launch timelines.</li>
                                </ul>
                            </section>

                            <section>
                                <h4 className="text-white font-medium mb-3 uppercase tracking-wider text-sm border-b border-white/10 pb-2">How to Train</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-orange-400 font-medium mb-1">Skills</h5>
                                        <p className="text-sm">Explain design decisions simply. Write clear briefs.</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <h5 className="text-orange-400 font-medium mb-1">Tools</h5>
                                        <p className="text-sm">Slack, Jira, Asana, Notion.</p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </ExpandableCard>
                </div>
            </div>
        </section>
    );
}
