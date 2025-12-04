"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { challenges } from "@/lib/data";
import { CheckCircle, Circle, Flame, Calendar } from "lucide-react";

export default function ChallengesPage() {
    const dailyChallenges = challenges.filter((c) => c.type === "Daily");
    const streakChallenges = challenges.filter((c) => c.type === "Streak");

    return (
        <div className="space-y-8 pb-20">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-2">Daily Challenges 🎯</h1>
                <p className="text-lg text-gray-500">Complete tasks to earn gold coins!</p>
            </div>

            {/* Daily Challenges */}
            <section>
                <h2 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
                    <Calendar className="text-blue-500" /> Daily Tasks
                </h2>
                <div className="grid gap-4">
                    {dailyChallenges.map((challenge, index) => (
                        <motion.div
                            key={challenge.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="flex items-center justify-between p-4 md:p-6">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-gray-800 text-lg">{challenge.title}</h3>
                                        <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                            +{challenge.reward} 🪙
                                        </span>
                                    </div>
                                    <p className="text-gray-500 text-sm mb-3">{challenge.description}</p>

                                    {/* Progress Bar */}
                                    <div className="w-full max-w-xs bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                        <div
                                            className="bg-primary h-full rounded-full transition-all duration-500"
                                            style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1 font-bold">
                                        {challenge.progress} / {challenge.total}
                                    </p>
                                </div>

                                <div className="ml-4">
                                    {challenge.isCompleted ? (
                                        <Button variant="ghost" className="bg-green-50 text-green-600 border-2 border-green-200 hover:bg-green-100" disabled>
                                            <CheckCircle className="w-5 h-5 mr-2" /> Claimed
                                        </Button>
                                    ) : challenge.progress >= challenge.total ? (
                                        <Button variant="accent" className="animate-pulse">
                                            Claim Reward
                                        </Button>
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-300">
                                            <Circle className="w-6 h-6" />
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Streak Challenges */}
            <section>
                <h2 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
                    <Flame className="text-orange-500" /> Streak Rewards
                </h2>
                <div className="grid gap-4">
                    {streakChallenges.map((challenge, index) => (
                        <motion.div
                            key={challenge.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                        >
                            <Card className="flex items-center justify-between p-4 md:p-6 border-orange-100 bg-orange-50/30">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-gray-800 text-lg">{challenge.title}</h3>
                                        <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                                            +{challenge.reward} 🪙
                                        </span>
                                    </div>
                                    <p className="text-gray-500 text-sm mb-3">{challenge.description}</p>

                                    <div className="w-full max-w-xs bg-gray-200 rounded-full h-2.5 overflow-hidden">
                                        <div
                                            className="bg-orange-500 h-full rounded-full transition-all duration-500"
                                            style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1 font-bold">
                                        {challenge.progress} / {challenge.total} Days
                                    </p>
                                </div>

                                <div className="ml-4">
                                    {challenge.isCompleted ? (
                                        <Button variant="ghost" className="bg-green-50 text-green-600 border-2 border-green-200 hover:bg-green-100" disabled>
                                            <CheckCircle className="w-5 h-5 mr-2" /> Claimed
                                        </Button>
                                    ) : (
                                        <div className="text-2xl opacity-50">🔒</div>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
