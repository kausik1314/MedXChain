"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "../ui/GlassCard";
import { Activity, Server, Database, Shield, Box } from "lucide-react";
import { motion, useSpring, useTransform } from "framer-motion";

function Counter({ value, label, icon: Icon, suffix = "" }: { value: number; label: string; icon: any; suffix?: string }) {
    const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
    const display = useTransform(spring, (current) => Math.round(current).toLocaleString() + suffix);

    useEffect(() => {
        spring.set(value);
    }, [value, spring]);

    return (
        <GlassCard hoverEffect className="flex flex-col items-center text-center p-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <Icon className="w-6 h-6" />
            </div>
            <motion.div className="text-4xl font-bold text-white mb-2 font-mono">
                {display}
            </motion.div>
            <div className="text-sm text-white/60 font-medium uppercase tracking-wider">{label}</div>
        </GlassCard>
    );
}

export function Metrics() {
    // Simulate live data updates
    const [data, setData] = useState({
        round: 124,
        nodes: 8,
        accuracy: 94,
        privacy: 4,
        blocks: 1542
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setData(prev => ({
                round: prev.round + (Math.random() > 0.8 ? 1 : 0), // Occasional round increment
                nodes: prev.nodes,
                accuracy: Math.min(99.9, prev.accuracy + (Math.random() * 0.1 - 0.03)), // Fluctuate up
                privacy: prev.privacy,
                blocks: prev.blocks + 1 // Constantly increasing
            }));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="metrics" className="py-20 relative z-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    <Counter value={data.nodes} label="Active Nodes" icon={Server} />
                    <Counter value={data.round} label="Training Round" icon={Activity} />
                    <Counter value={data.accuracy} label="Global Accuracy" icon={Database} suffix="%" />
                    <Counter value={data.privacy} label="Privacy Budget (ε)" icon={Shield} />
                    <Counter value={data.blocks} label="Blocks Mined" icon={Box} />
                </div>
            </div>
        </section>
    );
}
