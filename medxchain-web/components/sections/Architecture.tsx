"use client";

import { useState } from "react";
import { GlassCard } from "../ui/GlassCard";
import { motion, AnimatePresence } from "framer-motion";
import { Database, Lock, Server, ShieldCheck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
    {
        id: 1,
        title: "Local Training",
        desc: "Hospitals train models on private patient data.",
        icon: Database,
        details: "Raw patient data never leaves the local premise. Local models (weights) are computed securely."
    },
    {
        id: 2,
        title: "Gradient Encryption",
        desc: "Model updates are encrypted & noised.",
        icon: Lock,
        details: "Differential privacy noise is injected (Gaussian mechanism) to guarantee anonymity before transmission."
    },
    {
        id: 3,
        title: "Secure Aggregation",
        desc: "Server combines updates invisibly.",
        icon: Server,
        details: "The aggregator sums encrypted updates using Multi-Party Computation (MPC). It only sees the final result."
    },
    {
        id: 4,
        title: "Blockchain Verification",
        desc: "Contribution proof is recorded.",
        icon: ShieldCheck,
        details: "A hash of the global model update is minted on-chain, proving the integrity of the training round."
    },
];

export function Architecture() {
    const [activeStep, setActiveStep] = useState(1);

    return (
        <section className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">System <span className="text-gradient">Architecture</span></h2>
                    <p className="text-white/60">Explore the secure flow of data in MedXChain.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Interactive Steps List */}
                    <div className="w-full lg:w-1/3 space-y-4">
                        {steps.map((step) => (
                            <div
                                key={step.id}
                                onClick={() => setActiveStep(step.id)}
                                className={cn(
                                    "p-4 rounded-xl cursor-pointer transition-all duration-300 border",
                                    activeStep === step.id
                                        ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(0,207,255,0.2)]"
                                        : "bg-white/5 border-transparent hover:bg-white/10"
                                )}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                                        activeStep === step.id ? "bg-primary text-black" : "bg-white/10 text-white"
                                    )}>
                                        <step.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className={cn("font-bold text-lg", activeStep === step.id ? "text-primary" : "text-white")}>
                                            {step.title}
                                        </h3>
                                        <p className="text-xs text-white/50">{step.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Viz Panel */}
                    <div className="w-full lg:w-2/3">
                        <GlassCard className="h-full min-h-[500px] relative flex flex-col items-center justify-center p-12 overflow-hidden">
                            {/* Background Animation based on step */}
                            <div className="absolute inset-0 z-0 opacity-20">
                                {activeStep === 1 && <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent" />}
                                {activeStep === 2 && <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent" />}
                                {activeStep === 3 && <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent" />}
                                {activeStep === 4 && <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-transparent" />}
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeStep}
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative z-10 text-center max-w-md"
                                >
                                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 flex items-center justify-center mb-8 shadow-2xl">
                                        {steps.find(s => s.id === activeStep)?.icon && (
                                            (() => {
                                                const Icon = steps.find(s => s.id === activeStep)!.icon;
                                                return <Icon className="w-10 h-10 text-white" />;
                                            })()
                                        )}
                                    </div>

                                    <h3 className="text-3xl font-bold mb-4">{steps.find(s => s.id === activeStep)?.title}</h3>
                                    <p className="text-lg text-white/70 leading-relaxed mb-8">
                                        {steps.find(s => s.id === activeStep)?.details}
                                    </p>

                                    <div className="flex justify-center">
                                        {activeStep < 4 ? (
                                            <button
                                                onClick={() => setActiveStep(activeStep + 1)}
                                                className="flex items-center gap-2 text-primary hover:text-white transition-colors"
                                            >
                                                Next Step <ArrowRight className="w-4 h-4" />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => setActiveStep(1)}
                                                className="flex items-center gap-2 text-primary hover:text-white transition-colors"
                                            >
                                                Restart Flow <ArrowRight className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </section>
    );
}
