"use client";

import { Mascot } from "@/components/mascot";
import { Card } from "@/components/ui/card";

export default function CommunityPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center pb-20">
            <Card className="max-w-2xl w-full text-center p-12 bg-gradient-to-b from-white to-blue-50 border-none">
                <div className="mb-8 flex justify-center">
                    <Mascot className="text-9xl" mood="excited" />
                </div>
                <h1 className="text-4xl font-black text-gray-800 mb-4">Community Coming Soon!</h1>
                <p className="text-xl text-gray-500 mb-8">
                    We're building a safe and fun place for you to chat, share, and make new friends.
                    Stay tuned!
                </p>
                <div className="inline-block bg-primary/10 text-primary font-bold px-6 py-3 rounded-full animate-pulse">
                    🚧 Under Construction 🚧
                </div>
            </Card>
        </div>
    );
}
