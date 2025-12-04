"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { leaderboard } from "@/lib/data";
import { Trophy, Medal, School, Globe, Users } from "lucide-react";

export default function LeaderboardPage() {
    const [activeTab, setActiveTab] = useState<"global" | "friends" | "school">("global");

    const getRankIcon = (index: number) => {
        switch (index) {
            case 0: return <span className="text-3xl">🥇</span>;
            case 1: return <span className="text-3xl">🥈</span>;
            case 2: return <span className="text-3xl">🥉</span>;
            default: return <span className="font-black text-gray-400 text-xl">#{index + 1}</span>;
        }
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-black text-gray-800 mb-2">Leaderboards 🏆</h1>
                <p className="text-gray-500">See who's leading the pack!</p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-8">
                <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 inline-flex">
                    <button
                        onClick={() => setActiveTab("global")}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === "global" ? "bg-primary text-white shadow-md" : "text-gray-500 hover:bg-gray-50"
                            }`}
                    >
                        <Globe className="w-4 h-4" /> Global
                    </button>
                    <button
                        onClick={() => setActiveTab("friends")}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === "friends" ? "bg-primary text-white shadow-md" : "text-gray-500 hover:bg-gray-50"
                            }`}
                    >
                        <Users className="w-4 h-4" /> Friends
                    </button>
                    <button
                        onClick={() => setActiveTab("school")}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${activeTab === "school" ? "bg-primary text-white shadow-md" : "text-gray-500 hover:bg-gray-50"
                            }`}
                    >
                        <School className="w-4 h-4" /> School
                    </button>
                </div>
            </div>

            {/* Leaderboard List */}
            <div className="max-w-3xl mx-auto space-y-4">
                {activeTab === "school" ? (
                    <Card className="text-center py-12 bg-gray-50 border-dashed">
                        <School className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-600 mb-2">School Leaderboards Coming Soon!</h3>
                        <p className="text-gray-400">Connect with your school to compete with classmates.</p>
                    </Card>
                ) : (
                    leaderboard.map((user, index) => (
                        <Card
                            key={user.id}
                            className={`flex items-center p-4 transition-transform hover:scale-[1.02] ${index < 3 ? "border-l-8 border-l-yellow-400" : ""
                                }`}
                            hoverEffect={false}
                        >
                            <div className="w-16 flex justify-center items-center font-bold">
                                {getRankIcon(index)}
                            </div>

                            <div className="flex items-center gap-4 flex-1">
                                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl border-2 border-white shadow-sm">
                                    {user.avatar}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800 text-lg">{user.username}</h3>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${user.league === "Gold" ? "bg-yellow-100 text-yellow-700" :
                                                user.league === "Silver" ? "bg-gray-100 text-gray-700" :
                                                    "bg-orange-100 text-orange-700"
                                            }`}>
                                            {user.league} League
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="text-right px-4">
                                <p className="text-2xl font-black text-primary">{user.rating}</p>
                                <p className="text-xs font-bold text-gray-400 uppercase">Rating</p>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
