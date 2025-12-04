"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { gameModes } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import Link from "next/link";

export default function GamesPage() {
    return (
        <div className="space-y-8 pb-20">
            <div className="text-center mb-8 md:mb-12">
                <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-2 md:mb-4">Select Game Mode 🎮</h1>
                <p className="text-lg md:text-xl text-gray-500">How do you want to play today?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {gameModes.map((mode, index) => (
                    <motion.div
                        key={mode.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Link href={mode.status === "Play Now" ? "/games/theme-selection" : "#"}>
                            <Card className={`h-full flex flex-col group relative overflow-hidden ${mode.status !== "Play Now" ? "opacity-75 grayscale" : "hover:border-primary/50"}`}>
                                <div className="flex items-center gap-6 p-4">
                                    <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center text-6xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                                        {mode.image}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-black text-gray-800 mb-2">{mode.title}</h3>
                                        <p className="text-gray-500 mb-4 text-sm">{mode.description}</p>
                                        <div className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${mode.status === "Play Now" ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"}`}>
                                            {mode.status}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
