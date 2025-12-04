"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Users, Trophy, Heart, Settings, Gamepad2, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
    { name: "Home", href: "/", icon: Home, color: "text-blue-500" },
    { name: "Games", href: "/games", icon: Gamepad2, color: "text-purple-500" },
    { name: "Challenges", href: "/challenges", icon: Target, color: "text-red-500" },
    { name: "Profile", href: "/profile", icon: User, color: "text-green-500" },
    { name: "Friends", href: "/friends", icon: Users, color: "text-orange-500" },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy, color: "text-yellow-500" },
    { name: "Settings", href: "/settings", icon: Settings, color: "text-gray-500" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex fixed left-0 top-0 h-screen w-20 md:w-64 bg-white border-r-2 border-gray-100 z-50 flex-col">
            <div className="p-6 flex items-center justify-center md:justify-start gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
                    G
                </div>
                <span className="hidden md:block font-extrabold text-2xl tracking-tight text-primary">
                    GGFN
                </span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <div
                                className={cn(
                                    "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 group relative",
                                    isActive
                                        ? "bg-primary/10 text-primary font-bold"
                                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                <item.icon
                                    className={cn(
                                        "w-6 h-6 transition-transform group-hover:scale-110",
                                        isActive ? "fill-current" : item.color
                                    )}
                                />
                                <span className="hidden md:block">{item.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute left-0 w-1 h-8 bg-primary rounded-r-full"
                                    />
                                )}
                            </div>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <div className="bg-secondary/30 rounded-2xl p-4 text-center hidden md:block">
                    <p className="text-xs font-bold text-gray-600 mb-2">Daily Streak</p>
                    <div className="flex items-center justify-center gap-2 text-orange-500 font-black text-xl">
                        🔥 5 Days
                    </div>
                </div>
            </div>
        </aside>
    );
}
