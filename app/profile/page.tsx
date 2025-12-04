"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { currentUser } from "@/lib/data";
import { Trophy, Star, Flame, Shield, Swords, TrendingUp } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="space-y-8 pb-20">
            {/* Profile Header */}
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-none">
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                    <div className="relative">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-yellow-200 rounded-full border-8 border-white shadow-xl flex items-center justify-center text-5xl md:text-6xl overflow-hidden">
                            <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix")} />
                        </div>
                        <div className="absolute -bottom-2 -right-2 md:-bottom-3 md:-right-3 bg-yellow-400 text-white text-xs md:text-sm font-black px-2 py-0.5 md:px-3 md:py-1 rounded-full border-4 border-white shadow-sm">
                            Lvl 5
                        </div>
                    </div>
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-2">{currentUser.username}</h1>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-3">
                            <span className="bg-white px-3 py-1 rounded-full text-xs md:text-sm font-bold text-gray-600 shadow-sm flex items-center gap-2">
                                <Shield className="w-3 h-3 md:w-4 md:h-4 text-primary" /> {currentUser.league} League
                            </span>
                            <span className="bg-white px-3 py-1 rounded-full text-xs md:text-sm font-bold text-gray-600 shadow-sm flex items-center gap-2">
                                <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-500" /> {Object.values(currentUser.ratings).reduce((a, b) => a + b, 0)} Rating
                            </span>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Stats Grid - Ratings Breakdown */}
            <h2 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
                <Star className="text-yellow-500" /> Skill Ratings
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="flex flex-col items-center justify-center p-4 bg-blue-50 border-blue-100">
                    <div className="text-3xl mb-2">🚀</div>
                    <p className="text-2xl font-black text-gray-800">{currentUser.ratings.space}</p>
                    <p className="text-[10px] font-bold text-blue-400 uppercase">Space</p>
                </Card>
                <Card className="flex flex-col items-center justify-center p-4 bg-green-50 border-green-100">
                    <div className="text-3xl mb-2">🦁</div>
                    <p className="text-2xl font-black text-gray-800">{currentUser.ratings.animals}</p>
                    <p className="text-[10px] font-bold text-green-400 uppercase">Animals</p>
                </Card>
                <Card className="flex flex-col items-center justify-center p-4 bg-purple-50 border-purple-100">
                    <div className="text-3xl mb-2">🧪</div>
                    <p className="text-2xl font-black text-gray-800">{currentUser.ratings.science}</p>
                    <p className="text-[10px] font-bold text-purple-400 uppercase">Science</p>
                </Card>
                <Card className="flex flex-col items-center justify-center p-4 bg-orange-50 border-orange-100">
                    <div className="text-3xl mb-2">⚽</div>
                    <p className="text-2xl font-black text-gray-800">{currentUser.ratings.sports}</p>
                    <p className="text-[10px] font-bold text-orange-400 uppercase">Sports</p>
                </Card>
            </div>

            {/* Badges & Trophies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
                        <Star className="text-yellow-500 fill-yellow-500" /> Badges Collection
                    </h2>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                        {currentUser.badges.map((badge, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="flex flex-col items-center text-center gap-2"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full flex items-center justify-center text-3xl shadow-sm border-2 border-yellow-300">
                                    🏅
                                </div>
                                <span className="text-xs font-bold text-gray-600 leading-tight">{badge}</span>
                            </motion.div>
                        ))}
                        {/* Locked Badge Placeholders */}
                        {[1, 2, 3].map((i) => (
                            <div key={`locked-${i}`} className="flex flex-col items-center text-center gap-2 opacity-50 grayscale">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl border-2 border-dashed border-gray-300">
                                    🔒
                                </div>
                                <span className="text-xs font-bold text-gray-400">Locked</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
                        <Trophy className="text-primary fill-primary" /> Trophy Case
                    </h2>
                    <div className="space-y-4">
                        {currentUser.trophies.map((trophy, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                <div className="text-4xl">🏆</div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{trophy}</h3>
                                    <p className="text-xs text-gray-500">Awarded for excellence in tournaments.</p>
                                </div>
                            </div>
                        ))}
                        {currentUser.trophies.length === 0 && (
                            <div className="text-center py-8 text-gray-400 font-medium">
                                No trophies yet. Keep playing to earn them!
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
