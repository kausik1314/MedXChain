"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({ className }: { className?: string }) => {
    return (
        <div
            className={cn(
                "absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_at_center,white,transparent)]",
                className
            )}
        >
            <div className="absolute inset-0 bg-background/90" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-primary/20 rounded-full blur-[10rem] opacity-50 animate-pulse" />
            <div className="absolute top-0 left-1/4 w-[40rem] h-[50rem] bg-secondary/10 rounded-full blur-[8rem] opacity-30 animate-blob" />

            {/* Grid */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            {/* Moving beams */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ top: "-10%", left: `${Math.random() * 100}%`, opacity: 0 }}
                    animate={{
                        top: "110%",
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5,
                    }}
                    className="absolute w-[1px] h-[20vh] bg-gradient-to-b from-transparent via-primary to-transparent"
                />
            ))}
        </div>
    );
};
