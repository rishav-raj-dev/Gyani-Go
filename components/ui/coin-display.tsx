"use client";

import { motion } from "framer-motion";
import { currentUser } from "@/lib/data";

export function CoinDisplay({ className }: { className?: string }) {
    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`bg-white/90 backdrop-blur-sm border-2 border-yellow-400 rounded-full px-4 py-2 shadow-lg flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform ${className}`}
        >
            <motion.div
                animate={{ rotateY: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="text-2xl"
            >
                🪙
            </motion.div>
            <span className="font-black text-yellow-600 text-lg">{currentUser.coins}</span>
        </motion.div>
    );
}
