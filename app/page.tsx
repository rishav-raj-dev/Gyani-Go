import { createClient } from "@/lib/supabase/server";
import { motion } from "framer-motion";
import Link from "next/link";
import { Play, Flame, Trophy, Star, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mascot } from "@/components/mascot";
import { currentUser as mockUser } from "@/lib/data";

import { UserAvatar } from "@/components/user-avatar";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const username = user?.user_metadata?.username || user?.email?.split('@')[0] || mockUser.username;

  return (
    <div className="space-y-6 md:space-y-8 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative">
            <Link href="/profile">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-yellow-200 rounded-full border-4 border-white shadow-md flex items-center justify-center text-3xl md:text-4xl overflow-hidden cursor-pointer hover:scale-105 transition-transform">
                <UserAvatar src={mockUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </Link>
            <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 bg-primary text-white text-[10px] md:text-xs font-bold px-2 py-0.5 md:py-1 rounded-full border-2 border-white">
              Lvl 5
            </div>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-800">Hi, {username}! 👋</h1>
            <p className="text-sm md:text-base text-gray-500 font-medium">Ready to learn something new?</p>
          </div>
        </div>

        <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <Card className="flex-1 md:flex-none px-3 py-2 flex items-center gap-2 bg-orange-50 border-orange-100 min-w-[120px]" hoverEffect={false}>
            <Flame className="text-orange-500 fill-orange-500 w-5 h-5" />
            <div>
              <p className="text-[10px] font-bold text-orange-400 uppercase">Streak</p>
              <p className="text-lg font-black text-orange-600">{mockUser.streak} Days</p>
            </div>
          </Card>
          <Card className="flex-1 md:flex-none px-3 py-2 flex items-center gap-2 bg-yellow-50 border-yellow-100 min-w-[120px]" hoverEffect={false}>
            <Trophy className="text-yellow-500 fill-yellow-500 w-5 h-5" />
            <div>
              <p className="text-[10px] font-bold text-yellow-400 uppercase">Total Rating</p>
              <p className="text-lg font-black text-yellow-600">
                {Object.values(mockUser.ratings).reduce((a, b) => a + b, 0)}
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Hero / Play Section */}
      <div className="py-8 md:py-12">
        <Card className="bg-gradient-to-br from-primary to-blue-400 text-white border-none relative overflow-hidden p-8 md:p-12 flex flex-col items-center text-center">
          <div className="relative z-10">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              Daily Challenge Available!
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 drop-shadow-md">Ready to Play?</h2>
            <p className="text-blue-50 mb-8 max-w-lg mx-auto text-lg md:text-xl">
              Choose your game mode, pick a theme, and start your learning adventure!
            </p>
            <Link href="/games">
              <Button variant="accent" size="lg" className="text-xl px-12 py-8 shadow-xl hover:scale-105 transition-transform">
                <Play className="w-8 h-8 mr-3 fill-current" /> PLAY NOW
              </Button>
            </Link>
          </div>
          <div className="absolute left-0 bottom-0 opacity-20 transform -translate-x-10 translate-y-10">
            <Mascot className="text-9xl" mood="happy" />
          </div>
          <div className="absolute right-0 top-0 opacity-20 transform translate-x-10 -translate-y-10">
            <Mascot className="text-9xl" mood="excited" />
          </div>
        </Card>
      </div>

      {/* Stats & History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="text-primary" /> Recent Activity
          </h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm">
                    🎮
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">Quiz Challenge</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                <span className="text-green-500 font-bold text-sm">+50 XP</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
            <Star className="text-yellow-500" /> Badges Earned
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {mockUser.badges.map((badge, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-yellow-100 rounded-full flex items-center justify-center text-2xl md:text-3xl mb-2 border-2 border-yellow-200">
                  🏅
                </div>
                <p className="text-[10px] md:text-xs font-bold text-gray-700">{badge}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
