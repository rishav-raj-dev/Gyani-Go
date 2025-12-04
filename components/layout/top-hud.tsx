"use client";

import { CoinDisplay } from "@/components/ui/coin-display";
import { Bell } from "lucide-react";

export function TopHUD() {
    return (
        <div className="sticky top-0 z-40 w-full p-4 pointer-events-none">
            <div className="flex justify-end items-center gap-4 max-w-7xl mx-auto">
                {/* Notifications Placeholder */}
                <div className="pointer-events-auto bg-white/80 backdrop-blur-sm p-2.5 rounded-full shadow-sm border border-gray-100 cursor-pointer hover:bg-white transition-colors">
                    <Bell className="w-5 h-5 text-gray-500" />
                </div>

                {/* Coin Display */}
                <div className="pointer-events-auto">
                    <CoinDisplay />
                </div>
            </div>
        </div>
    );
}
