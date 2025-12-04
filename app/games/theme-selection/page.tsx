"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { themes } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ThemeSelectionPage() {
    const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

    return (
        <div className="space-y-8 pb-20">
            <Link href="/games">
                <Button variant="ghost" size="sm" className="mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Modes
                </Button>
            </Link>

            <div className="text-center mb-8 md:mb-12">
                <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-2 md:mb-4">Pick a Theme 🎨</h1>
                <p className="text-lg md:text-xl text-gray-500">What do you want to learn about?</p>
            </div>

            {selectedTheme ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md mx-auto text-center"
                >
                    <Card className="p-12 flex flex-col items-center">
                        <div className="text-6xl mb-6 animate-bounce">
                            {themes.find(t => t.id === selectedTheme)?.image}
                        </div>
                        <h2 className="text-2xl font-black text-gray-800 mb-4">Starting Game...</h2>
                        <p className="text-gray-500">Get ready for some fun!</p>
                        <div className="mt-8 w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <motion.div
                                className="h-full bg-primary"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2 }}
                            />
                        </div>
                    </Card>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {themes.map((theme, index) => (
                        <motion.div
                            key={theme.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedTheme(theme.id)}
                        >
                            <Card
                                className={`h-full cursor-pointer hover:ring-4 ring-primary/20 transition-all group overflow-hidden border-none text-white ${theme.color}`}
                                hoverEffect={true}
                            >
                                <div className="flex items-center gap-6 p-2">
                                    <div className="text-6xl group-hover:scale-125 transition-transform duration-300 drop-shadow-md">
                                        {theme.image}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black mb-1">{theme.title}</h3>
                                        <p className="text-white/80 text-sm font-medium">{theme.description}</p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
