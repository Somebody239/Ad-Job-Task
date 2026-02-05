"use client";
import React from "react";
import { DollarSign, Briefcase } from "lucide-react";

export function SalaryJobAd() {
    return (
        <div className="min-h-screen bg-black w-full flex flex-col items-center justify-center py-20 px-4">
            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Salary Section */}
                <div className="space-y-8">
                    <h2 className="text-4xl font-bold text-white flex items-center gap-3">
                        <DollarSign className="text-emerald-400 h-10 w-10" />
                        Salary Expectations
                    </h2>
                    <div className="space-y-6">
                        <SalaryBar level="Entry-Level" years="0-2 years" salary="$60k - $80k" width="40%" />
                        <SalaryBar level="Mid-Level" years="3-5 years" salary="$80k - $100k" width="60%" />
                        <SalaryBar level="Senior" years="6+ years" salary="$100k - $140k+" width="85%" />
                    </div>
                    <p className="text-sm text-neutral-500 italic mt-4">
                        *Ranges vary by city (e.g., Toronto is higher) and employer size.
                    </p>
                </div>

                {/* Job Ad Section */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
                    <div className="absolute top-0 right-0 bg-emerald-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg">LIVE</div>
                    <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                        <Briefcase className="text-emerald-400 h-5 w-5" />
                        Job Opportunity
                    </h3>
                    <div className="text-neutral-300 space-y-4 text-sm leading-relaxed">
                        <p className="font-semibold text-white text-lg">Technical UX/UI Designer <span className="text-neutral-500 text-sm font-normal">— DataStealth (Mississauga)</span></p>

                        <ul className="list-disc pl-4 space-y-1 text-neutral-400">
                            <li>5+ years Product Design (UX/UI) experience</li>
                            <li>Transform complex security challenges into clear UX</li>
                            <li>Proficiency in Figma & Systems Thinking</li>
                            <li>Hybrid work environment</li>
                        </ul>

                        <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                            <span className="text-emerald-400 font-bold">$120k - $150k / year</span>
                            <a
                                href="https://ca.indeed.com/viewjob?jk=f736aa91ce4ce518&from=shareddesktop_copy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 px-4 py-2 rounded-md text-sm transition-colors"
                            >
                                Apply Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function SalaryBar({ level, years, salary, width }: { level: string, years: string, salary: string, width: string }) {
    return (
        <div>
            <div className="flex justify-between text-white font-medium mb-2">
                <span>{level} <span className="text-neutral-500 text-sm font-normal">({years})</span></span>
                <span>{salary}</span>
            </div>
            <div className="h-4 w-full bg-neutral-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"
                    style={{ width }}
                />
            </div>
        </div>
    );
}
