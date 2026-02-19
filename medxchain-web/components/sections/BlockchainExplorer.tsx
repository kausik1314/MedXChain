"use client";

import { useState, useEffect } from "react";
import { GlassCard } from "../ui/GlassCard";
import { Box, Link as LinkIcon, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NeonButton } from "../ui/NeonButton";

interface Block {
    id: number;
    hash: string;
    transactions: number;
    miner: string;
}

export function BlockchainExplorer() {
    const [blocks, setBlocks] = useState<Block[]>([
        { id: 1542, hash: "0x8f...2a9d", transactions: 42, miner: "Hostpial A" },
        { id: 1541, hash: "0x3c...8b1e", transactions: 38, miner: "Clinic C" },
        { id: 1540, hash: "0xa1...9f2c", transactions: 51, miner: "Research Lab B" },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            const newBlock = {
                id: blocks[0].id + 1,
                hash: "0x" + Math.random().toString(16).substr(2, 8) + "..." + Math.random().toString(16).substr(2, 4),
                transactions: Math.floor(Math.random() * 60) + 20,
                miner: ["Hospital A", "Research Lab B", "Clinic C", "Uni Node"][Math.floor(Math.random() * 4)]
            };
            setBlocks(prev => [newBlock, ...prev.slice(0, 4)]);
        }, 3500);
        return () => clearInterval(interval);
    }, [blocks]);

    return (
        <section id="blockchain" className="py-20 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Immutable <span className="text-white text-opacity-80">Audit Trail</span></h2>
                    <p className="text-white/60">Every gradient update is cryptographically verified and recorded on-chain.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 items-start">
                    <div className="w-full lg:w-1/3">
                        <GlassCard className="p-8 sticky top-32">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Box className="text-primary" />
                                Latest Activity
                            </h3>
                            <div className="space-y-6 relative ml-4 pl-8 border-l border-white/10">
                                {blocks.map((block, i) => (
                                    <div key={block.id} className="relative">
                                        <span className={`absolute -left-[37px] top-1 w-4 h-4 rounded-full border-2 border-black ${i === 0 ? 'bg-primary animate-pulse' : 'bg-white/20'}`} />
                                        <div className="text-sm font-bold text-white mb-1">Block #{block.id}</div>
                                        <div className="text-xs text-white/50 mb-1">{block.hash}</div>
                                        <div className="text-xs text-primary">{block.transactions} txns • {block.miner}</div>
                                    </div>
                                ))}
                            </div>
                            <NeonButton variant="secondary" className="w-full mt-8 text-sm">
                                View Smart Contract <ExternalLink className="w-4 h-4 ml-2 inline" />
                            </NeonButton>
                        </GlassCard>
                    </div>

                    <div className="w-full lg:w-2/3">
                        <div className="relative h-[600px] flex flex-col justify-end overflow-hidden pb-10">
                            <AnimatePresence>
                                {blocks.map((block, i) => (
                                    <motion.div
                                        key={block.id}
                                        initial={{ opacity: 0, y: -50, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 100 }}
                                        transition={{ type: "spring", stiffness: 100, damping: 15 }}
                                        className="relative mb-2"
                                        style={{ zIndex: 100 - i }}
                                    >
                                        <GlassCard className="flex items-center justify-between p-6 bg-white/5 data-[new=true]:bg-primary/10 border-l-4 border-l-primary" data-new={i === 0}>
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-black/40 rounded-lg flex items-center justify-center font-mono font-bold text-primary border border-white/10">
                                                    BLOCK
                                                </div>
                                                <div>
                                                    <div className="text-lg font-bold">Block #{block.id}</div>
                                                    <div className="font-mono text-xs text-white/40">{block.hash}</div>
                                                </div>
                                            </div>
                                            <div className="text-right hidden sm:block">
                                                <div className="text-sm font-bold text-white">{block.miner}</div>
                                                <div className="text-xs text-green-400">Verified & Added</div>
                                            </div>
                                        </GlassCard>
                                        {/* Connector Chain */}
                                        {i < blocks.length - 1 && (
                                            <div className="absolute left-10 -bottom-4 w-1 h-4 bg-white/20 z-0 mx-auto" style={{ left: '50%' }}></div>
                                        )}
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-transparent to-transparent z-20 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
