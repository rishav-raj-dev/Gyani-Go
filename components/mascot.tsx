"use client";

import { motion } from "framer-motion";

export function Mascot({ className, mood = "happy" }: { className?: string; mood?: "happy" | "excited" | "thinking" }) {
    const variants = {
        happy: "😊",
        excited: "🤩",
        thinking: "🤔",
    };

    return (
        <motion.div
            className={`text-6xl ${className}`}
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
            <div className="relative inline-block">
                <span role="img" aria-label="mascot">
                    🤖
                </span>
                <motion.div
                    className="absolute -top-2 -right-2 text-2xl"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                >
                    {variants[mood]}
                </motion.div>
            </div>
        </motion.div>
    );
}
