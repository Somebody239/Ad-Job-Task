"use client";
import React from "react";
import { CheckCircle2 } from "lucide-react";
import { TextShimmer } from "@/components/ui/text-shimmer";

const duties = [
    { title: "User Research", desc: "Understanding the needs of target audiences" },
    { title: "Wireframe Creation", desc: "Building foundational structure of interfaces" },
    { title: "Prototyping", desc: "Turning designs into clickable models that can be tested" },
    { title: "Usability Testing", desc: "Collecting user feedback and iterating on designs" },
    { title: "Visual Design", desc: "Choosing layout, typography and visual elements" },
    { title: "Collaboration", desc: "Aligning designs with developers, product, marketing teams" },
    { title: "Accessibility", desc: "Ensuring usability across platforms and devices" },
];

export function Duties() {
    return (
        <div className="min-h-[80vh] bg-black w-full flex flex-col items-center justify-center py-24 px-4">
            <div className="mb-12">
                <TextShimmer className="text-4xl md:text-5xl font-bold" duration={3}>
                    Expected Duties & Responsibilities
                </TextShimmer>
            </div>

            <div className="max-w-3xl w-full">
                <ul className="space-y-6">
                    {duties.map((duty, idx) => (
                        <li key={idx} className="flex items-start gap-4 group">
                            <CheckCircle2 className="text-emerald-500 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                            <div>
                                <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">{duty.title}</h3>
                                <p className="text-neutral-400">{duty.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
