"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { getAvatarGradient } from "@/lib/avatarColor";
import API from "@/lib/api";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

type Leader = {
    id: string;
    username: string;
    displayName?: string;
    maxStreak: number;
    totalCompletions: number;
};

export default function LeaderboardPage() {
    const [leaders, setLeaders] = useState<Leader[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/leaderboard`, {
            credentials: "include",
        })
            .then((res) => res.json())
            .then((data) => {
                setLeaders(data.leaderboard || []);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <LoadingSpinner size="lg" />
            </div>
        );
    }

    const podium = leaders.slice(0, 3);
    const rest = leaders.slice(3);

    return (
        <div className="min-h-screen bg-bg-primary">
            <Navbar />

            <div className="container mx-auto px-6 py-10">
                <h1 className="text-4xl font-bold mb-15 gradient-text text-center">
                    🏆 Leaderboard
                </h1>

                {/* PODIUM */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto mb-10 items-end">
                    {[1, 0, 2].map((pos, i) => {
                        const user = podium[pos];
                        if (!user) return <div key={i} />;

                        return (
                            <div
                                key={user.id}
                                className={`glass-card rounded-xl p-6 text-center ${
                                    pos === 0 ? "scale-120" : ""
                                }`}
                            >
                                <div
                                    className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center
                  bg-gradient-to-br ${getAvatarGradient(user.username)}`}
                                >
                                    <span className="text-2xl font-bold text-white">
                                        {(user.displayName ||
                                            user.username)[0].toUpperCase()}
                                    </span>
                                </div>

                                <p className="text-white font-semibold">
                                    {user.displayName || user.username}
                                </p>
                                <p className="text-sm text-gray-400">
                                    🔥 {user.totalCompletions} Completions
                                </p>

                                <div className="mt-3 text-3xl">
                                    {pos === 0 ? "🥇" : pos === 1 ? "🥈" : "🥉"}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* RANK LIST */}
                <div className="max-w-2xl mx-auto space-y-2">
                    {rest.map((user, index) => (
                        <div
                            key={user.id}
                            className="flex items-center justify-between glass-card p-4 rounded-lg"
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-gray-400 w-6">
                                    {index + 4}
                                </span>

                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center
                  bg-gradient-to-br ${getAvatarGradient(user.username)}`}
                                >
                                    <span className="text-white font-semibold">
                                        {(user.displayName ||
                                            user.username)[0].toUpperCase()}
                                    </span>
                                </div>

                                <span className="text-white">
                                    {user.displayName || user.username}
                                </span>
                            </div>

                            <span className="text-orange-400 font-semibold">
                                🔥 {user.totalCompletions}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
