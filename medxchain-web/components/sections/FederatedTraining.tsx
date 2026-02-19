"use client";

import { GlassCard } from "../ui/GlassCard";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Activity, Database, Server, Smartphone, Cpu } from "lucide-react";

const DATA = [
    { round: 1, accuracy: 65, loss: 0.8 },
    { round: 2, accuracy: 72, loss: 0.65 },
    { round: 3, accuracy: 78, loss: 0.5 },
    { round: 4, accuracy: 82, loss: 0.42 },
    { round: 5, accuracy: 85, loss: 0.35 },
    { round: 6, accuracy: 88, loss: 0.28 },
    { round: 7, accuracy: 91, loss: 0.22 },
    { round: 8, accuracy: 93, loss: 0.18 },
    { round: 9, accuracy: 94, loss: 0.15 },
    { round: 10, accuracy: 94.5, loss: 0.12 },
];

export function FederatedTraining() {
    return (
        <section id="training" className="py-20 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Federated <span className="text-gradient">Training</span></h2>
                    <p className="text-white/60">Watch as decentralized nodes collaborate to improve the global model.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Client Nodes */}
                    <div className="space-y-6">
                        {[
                            { name: "Hospital A", icon: Database, size: "1.2 TB", status: "Training" },
                            { name: "Research Lab B", icon: Server, size: "850 GB", status: "Uploading Gradients" },
                            { name: "Clinic C", icon: Smartphone, size: "420 GB", status: "Idle" },
                        ].map((client, i) => (
                            <GlassCard key={i} className="flex items-center justify-between p-6 hover:border-primary/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                        <client.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">{client.name}</h3>
                                        <p className="text-xs text-white/50">{client.size} • {client.status}</p>
                                    </div>
                                </div>
                                {client.status === "Training" && (
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="w-2 h-2 rounded-full bg-green-500"
                                    />
                                )}
                                {client.status === "Uploading Gradients" && (
                                    <motion.div
                                        animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                                        transition={{ repeat: Infinity, duration: 1.5 }}
                                        className="text-primary"
                                    >
                                        <Activity className="w-4 h-4" />
                                    </motion.div>
                                )}
                            </GlassCard>
                        ))}
                    </div>

                    {/* Central Optimization (Animation Area) */}
                    <div className="flex items-center justify-center relative min-h-[300px]">
                        {/* Animated Flow Lines */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            {/* Gradients flowing to center */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-64 h-64 rounded-full border border-dashed border-white/10"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute w-48 h-48 rounded-full border border-dashed border-primary/20"
                            />
                        </div>

                        <div className="relative z-10 text-center">
                            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(138,43,226,0.5)] mb-4">
                                <Cpu className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="font-bold text-lg">Global Aggregator</h3>
                            <p className="text-sm text-white/60">Verifying Updates</p>
                        </div>
                    </div>

                    {/* Training Performance Graph */}
                    <GlassCard className="h-full min-h-[300px] flex flex-col">
                        <h3 className="font-bold mb-6 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-primary" />
                            Model Performance
                        </h3>
                        <div className="flex-1 w-full h-full min-h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={DATA}>
                                    <defs>
                                        <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#00CFFF" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#00CFFF" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="round" stroke="#ffffff30" tick={{ fill: '#ffffff60', fontSize: 10 }} />
                                    <YAxis stroke="#ffffff30" tick={{ fill: '#ffffff60', fontSize: 10 }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0B0F1A', border: '1px solid #ffffff20', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="accuracy" stroke="#00CFFF" fillOpacity={1} fill="url(#colorAccuracy)" strokeWidth={2} />
                                    <Area type="monotone" dataKey="loss" stroke="#8A2BE2" fillOpacity={0} strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </section>
    );
}
