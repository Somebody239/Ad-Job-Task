import React from "react";
import { cn } from "@/lib/utils";

interface FlippingCardProps {
    className?: string;
    height?: string | number;
    width?: string | number;
    frontContent?: React.ReactNode;
    backContent?: React.ReactNode;
}

export function FlippingCard({
    className,
    frontContent,
    backContent,
    height = "100%",
    width = "100%",
}: FlippingCardProps) {
    return (
        <div
            className="group/flipping-card [perspective:1000px] w-full h-full min-h-[300px]"
        >
            <div
                className={cn(
                    "relative rounded-xl border border-white/10 bg-neutral-900/50 shadow-lg transition-all duration-700 [transform-style:preserve-3d] group-hover/flipping-card:[transform:rotateY(180deg)]",
                    "h-full w-full",
                    className
                )}
            >
                {/* Front Face */}
                <div className="absolute inset-0 h-full w-full rounded-[inherit] bg-neutral-900 border border-white/5 text-white [transform-style:preserve-3d] [backface-visibility:hidden] [transform:rotateY(0deg)]">
                    <div className="[transform:translateZ(30px)] h-full w-full">
                        {frontContent}
                    </div>
                </div>
                {/* Back Face */}
                <div className="absolute inset-0 h-full w-full rounded-[inherit] bg-neutral-950 border border-emerald-500/20 text-white [transform-style:preserve-3d] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="[transform:translateZ(30px)] h-full w-full">
                        {backContent}
                    </div>
                </div>
            </div>
        </div>
    );
}
