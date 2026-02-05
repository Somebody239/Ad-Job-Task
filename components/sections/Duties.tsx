"use client";
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
    Search,
    Layout,
    TestTube2,
    Handshake,
} from "lucide-react";

// Define the icon type.
type IconType = React.ElementType;

export interface FeatureItem {
    id: string;
    icon: IconType;
    title: string;
    description: string;
}

const duties: FeatureItem[] = [
    {
        id: "user-research",
        icon: Search,
        title: "User Research",
        description: "Identify target audience habits & find blockers through data-backed discovery.",
    },
    {
        id: "layout-design",
        icon: Layout,
        title: "Layout Design",
        description: "Build wireframes, navigation, and user flows that create clear journeys.",
    },
    {
        id: "continuous-testing",
        icon: TestTube2,
        title: "Continuous Testing",
        description: "A/B test layouts and iterate based on feedback to validate performance.",
    },
    {
        id: "agency-sync",
        icon: Handshake,
        title: "Agency Sync",
        description: "Sync with Devs and Marketing teams daily to bridge ideas and execution.",
    },
];

export function Duties() {
    return (
        <section
            className="py-24 bg-black text-neutral-100 flex flex-col items-center justify-center min-h-screen"
        >
            <div className="max-w-6xl mx-auto px-4 w-full">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Core Scope
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Core Responsibilities
                    </h2>
                    <p className="text-neutral-500 text-lg">
                        Structured workflows designed to bridge user needs with business goals.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {duties.map((feature) => (
                        <Card
                            key={feature.id}
                            className="flex flex-col h-full bg-neutral-900/50 border-white/10 transition-all duration-300 hover:bg-neutral-900 hover:border-emerald-500/30 hover:shadow-2xl hover:-translate-y-1 group"
                        >
                            <CardHeader className="pb-4">
                                <div className="mb-4 p-3 w-fit rounded-xl bg-white/5 text-white border border-white/10 group-hover:bg-emerald-500/10 group-hover:text-emerald-400 transition-colors duration-300">
                                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <CardTitle className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                                    {feature.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription className="text-sm text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors">
                                    {feature.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
