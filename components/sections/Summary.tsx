"use client";
import React from "react";

export function Summary() {
    return (
        <div className="min-h-[50vh] bg-black w-full flex flex-col items-center justify-center py-20 px-4 pb-32">
            <h2 className="text-4xl font-bold text-white mb-12">Summary</h2>

            <div className="max-w-4xl w-full overflow-x-auto">
                <table className="w-full text-left text-neutral-300 border-collapse">
                    <thead>
                        <tr className="border-b border-white/10 text-emerald-400">
                            <th className="py-4 px-4 font-bold uppercase text-sm tracking-wider">Category</th>
                            <th className="py-4 px-4 font-bold uppercase text-sm tracking-wider">Notes</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <Row category="Schooling" notes="Bachelor’s or college UX/UI design programs" />
                        <Row category="Skills" notes="UX research, prototyping, interaction design, tools (Figma, XD)" />
                        <Row category="Duties" notes="Research, wireframing, testing, collaboration, visual design" />
                        <Row category="Interactions" notes="With product managers, developers, marketing, stakeholders" />
                        <Row category="Salary" notes="CAD ~$60k–$140k+ depending on experience" />
                    </tbody>
                </table>
            </div>

            <footer className="mt-20 text-neutral-600 text-sm">
                Ad Job Task Project
            </footer>
        </div>
    );
}

function Row({ category, notes }: { category: string, notes: string }) {
    return (
        <tr className="hover:bg-white/5 transition-colors">
            <td className="py-4 px-4 font-semibold text-white">{category}</td>
            <td className="py-4 px-4">{notes}</td>
        </tr>
    );
}
