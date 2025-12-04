"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Music, Bell, Crown, Trash2, LogOut } from "lucide-react";
import { authAPI, sessionStorage } from "@/lib/api-client";

export default function SettingsPage() {
    const router = useRouter();
    const [musicVolume, setMusicVolume] = useState(80);
    const [sfxEnabled, setSfxEnabled] = useState(true);

    const handleLogout = async () => {
        const token = sessionStorage.getAccessToken();
        if (token) {
            try {
                await authAPI.logout(token);
            } catch (error) {
                console.error('Logout error:', error);
            }
        }
        sessionStorage.clearSession();
        router.push("/login");
    };

    return (
        <div className="space-y-8 pb-20 max-w-2xl mx-auto">
            <h1 className="text-4xl font-black text-gray-800 mb-8">Settings ⚙️</h1>

            {/* Audio Settings */}
            <Card>
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <Volume2 className="text-primary" /> Audio & Sound
                </h2>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <label className="font-bold text-gray-700 flex items-center gap-2">
                                <Music className="w-4 h-4" /> Music Volume
                            </label>
                            <span className="font-bold text-primary">{musicVolume}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={musicVolume}
                            onChange={(e) => setMusicVolume(Number(e.target.value))}
                            className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="font-bold text-gray-700 flex items-center gap-2">
                            <Bell className="w-4 h-4" /> Sound Effects
                        </label>
                        <button
                            onClick={() => setSfxEnabled(!sfxEnabled)}
                            className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ${sfxEnabled ? "bg-green-500" : "bg-gray-300"
                                }`}
                        >
                            <div
                                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${sfxEnabled ? "translate-x-6" : "translate-x-0"
                                    }`}
                            />
                        </button>
                    </div>
                </div>
            </Card>

            {/* Membership */}
            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-md">
                        <Crown className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-xl font-black text-gray-800 mb-2">GGFN Premium</h2>
                        <p className="text-gray-600 mb-4 text-sm">
                            Unlock exclusive games, badges, and unlimited XP with a premium membership!
                        </p>
                        <Button variant="accent" className="w-full sm:w-auto">
                            Upgrade Now (Coming Soon)
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Account Actions */}
            <Card>
                <h2 className="text-xl font-bold text-gray-800 mb-6">Account</h2>
                <div className="space-y-4">
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600"
                        onClick={handleLogout}
                    >
                        <LogOut className="w-4 h-4 mr-2" /> Log Out
                    </Button>

                    <div className="pt-4 border-t border-gray-100">
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-gray-400 hover:text-red-500 hover:bg-red-50 opacity-50 cursor-not-allowed"
                            disabled
                        >
                            <Trash2 className="w-4 h-4 mr-2" /> Delete Account
                        </Button>
                        <p className="text-xs text-gray-400 mt-2 ml-4">
                            Account deletion is disabled in this prototype.
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
