"use client";

import { motion } from "framer-motion";
import { ArrowRight, Activity } from "lucide-react";
import { NeonButton } from "../ui/NeonButton";
import { BackgroundBeams } from "../ui/BackgroundBeams";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            <BackgroundBeams />

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-primary text-sm font-medium mb-8 hover:bg-primary/10 transition-colors cursor-pointer group">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Live on Testnet v1.0
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter">
                        Decentralized <br />
                        <span className="text-gradient drop-shadow-[0_0_30px_rgba(0,207,255,0.3)]">Medical AI</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                        Collaborative model training with <span className="text-white font-medium">differential privacy</span> and <span className="text-white font-medium">blockchain verification</span>.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <NeonButton className="w-full md:w-auto flex items-center justify-center gap-2 text-lg px-8 py-4">
                            <Activity className="w-5 h-5" />
                            Launch Dashboard
                        </NeonButton>
                        <NeonButton variant="secondary" className="w-full md:w-auto flex items-center justify-center gap-2 text-lg px-8 py-4">
                            View Architecture
                            <ArrowRight className="w-5 h-5" />
                        </NeonButton>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
