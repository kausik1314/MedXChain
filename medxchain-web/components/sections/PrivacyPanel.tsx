"use client";

import { GlassCard } from "../ui/GlassCard";
import { Shield, Lock, EyeOff, FileKey } from "lucide-react";

export function PrivacyPanel() {
    return (
        <section id="security" className="py-20 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute right-0 top-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-12 items-center">

                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Differential <br /> <span className="text-gradient">Privacy Engine</span>
                        </h2>
                        <p className="text-lg text-white/60 mb-8 leading-relaxed">
                            Our advanced noise-injection mechanism ensures that no individual patient data can be reverse-engineered from the model updates.
                            Mathematically guaranteed privacy with epsilon-budget tracking.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                                <div className="text-3xl font-bold text-primary mb-1">ε = 4.2</div>
                                <div className="text-xs text-white/40 uppercase tracking-widest">Privacy Budget</div>
                            </div>
                            <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                                <div className="text-3xl font-bold text-secondary mb-1">10^-5</div>
                                <div className="text-xs text-white/40 uppercase tracking-widest">Delta (δ)</div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <GlassCard className="bg-gradient-to-br from-white/5 to-transparent hover:border-green-500/50 transition-colors">
                            <Lock className="w-8 h-8 text-green-400 mb-4" />
                            <h3 className="font-bold text-lg mb-2">Gradient Clipping</h3>
                            <p className="text-sm text-white/50">Limits the impact of any single data point on the model update.</p>
                        </GlassCard>
                        <GlassCard className="bg-gradient-to-br from-white/5 to-transparent hover:border-primary/50 transition-colors">
                            <EyeOff className="w-8 h-8 text-primary mb-4" />
                            <h3 className="font-bold text-lg mb-2">Noise Injection</h3>
                            <p className="text-sm text-white/50">Gaussian noise added to gradients before aggregation.</p>
                        </GlassCard>
                        <GlassCard className="bg-gradient-to-br from-white/5 to-transparent hover:border-secondary/50 transition-colors sm:col-span-2">
                            <FileKey className="w-8 h-8 text-secondary mb-4" />
                            <h3 className="font-bold text-lg mb-2">Secure Aggregation</h3>
                            <p className="text-sm text-white/50">The server only sees the sum of updates, never individual contributions.</p>
                        </GlassCard>
                    </div>

                </div>
            </div>
        </section>
    );
}
