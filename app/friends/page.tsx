"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { friends, friendRequests } from "@/lib/data";
import { Search, UserPlus, MessageCircle, Swords, Check, X } from "lucide-react";

export default function FriendsPage() {
    const [activeTab, setActiveTab] = useState<"list" | "requests">("list");

    return (
        <div className="space-y-8 pb-20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <h1 className="text-4xl font-black text-gray-800">My Friends 👥</h1>
                <div className="flex bg-gray-100 p-1 rounded-xl">
                    <button
                        onClick={() => setActiveTab("list")}
                        className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === "list" ? "bg-white text-primary shadow-sm" : "text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        All Friends
                    </button>
                    <button
                        onClick={() => setActiveTab("requests")}
                        className={`px-6 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${activeTab === "requests" ? "bg-white text-primary shadow-sm" : "text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        Requests
                        {friendRequests.length > 0 && (
                            <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                                {friendRequests.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <Card className="p-4 flex items-center gap-4 bg-white border-2 border-gray-100" hoverEffect={false}>
                <Search className="text-gray-400" />
                <input
                    type="text"
                    placeholder="Search for friends by username..."
                    className="flex-1 bg-transparent outline-none font-medium text-gray-700 placeholder:text-gray-400"
                />
                <Button size="sm">Search</Button>
            </Card>

            {activeTab === "list" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {friends.map((friend) => (
                        <Card key={friend.id} className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                                        {friend.avatar}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">{friend.username}</h3>
                                        <div className="flex items-center gap-1.5">
                                            <div
                                                className={`w-2 h-2 rounded-full ${friend.status === "Online"
                                                        ? "bg-green-500"
                                                        : friend.status === "In Game"
                                                            ? "bg-yellow-500"
                                                            : "bg-gray-300"
                                                    }`}
                                            />
                                            <span className="text-xs font-bold text-gray-500">{friend.status}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2 mt-2">
                                <Button
                                    className="flex-1"
                                    size="sm"
                                    variant={friend.status === "Online" ? "accent" : "secondary"}
                                    disabled={friend.status !== "Online"}
                                >
                                    <Swords className="w-4 h-4 mr-1" /> Challenge
                                </Button>
                                <Button className="flex-1" size="sm" variant="ghost">
                                    <MessageCircle className="w-4 h-4 mr-1" /> Chat
                                </Button>
                            </div>
                        </Card>
                    ))}

                    {/* Add Friend Card */}
                    <Card className="flex flex-col items-center justify-center border-dashed border-4 border-gray-200 bg-gray-50/50 min-h-[180px] cursor-pointer hover:bg-gray-50 hover:border-primary/50 transition-colors group">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm mb-3 group-hover:text-primary group-hover:scale-110 transition-all">
                            <UserPlus className="w-6 h-6" />
                        </div>
                        <p className="font-bold text-gray-500 group-hover:text-primary">Add New Friend</p>
                    </Card>
                </div>
            ) : (
                <div className="space-y-4 max-w-2xl mx-auto">
                    {friendRequests.map((request) => (
                        <Card key={request.id} className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                                    {request.avatar}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{request.username}</h3>
                                    <p className="text-xs text-gray-500">Wants to be your friend!</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button size="sm" className="bg-green-500 hover:bg-green-600 shadow-none">
                                    <Check className="w-4 h-4" /> Accept
                                </Button>
                                <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50">
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    ))}
                    {friendRequests.length === 0 && (
                        <div className="text-center py-12 text-gray-400 font-medium">
                            No pending friend requests.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
