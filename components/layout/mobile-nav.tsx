"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Users, Trophy, Gamepad2, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Games", href: "/games", icon: Gamepad2 },
    { name: "Tasks", href: "/challenges", icon: Target },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Rank", href: "/leaderboard", icon: Trophy },
];

export function MobileNav() {
    const pathname = usePathname();

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden pb-safe">
            <nav className="flex justify-around items-center h-16 px-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href} className="w-full">
                            <div className="flex flex-col items-center justify-center gap-1 py-2 relative">
                                <div
                                    className={cn(
                                        "p-1.5 rounded-xl transition-all duration-200",
                                        isActive ? "bg-primary/10 text-primary" : "text-gray-400"
                                    )}
                                >
                                    <item.icon
                                        className={cn(
                                            "w-6 h-6",
                                            isActive && "fill-current"
                                        )}
                                    />
                                </div>
                                <span
                                    className={cn(
                                        "text-[10px] font-bold",
                                        isActive ? "text-primary" : "text-gray-400"
                                    )}
                                >
                                    {item.name}
                                </span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute -top-0.5 w-8 h-1 bg-primary rounded-full"
                                    />
                                )}
                            </div>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
