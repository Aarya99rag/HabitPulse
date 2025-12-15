"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import FeedItem from "./components/FeedItem";
import UserSearch from "./components/UserSearch";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { useAuth } from "@/lib/hooks/useAuth";
import { useFeed } from "@/lib/hooks/useFeed";
import { useUsers } from "@/lib/hooks/useUsers";

export default function FeedPage() {
    const router = useRouter();
    const { isAuthenticated, loading: authLoading } = useAuth();
    const { feedItems, loading: feedLoading, error: feedError } = useFeed();
    const {
        users,
        loading: usersLoading,
        searchUsers,
        followUser,
        unfollowUser,
        isFollowing,
    } = useUsers();

    if (authLoading) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <LoadingSpinner size="lg" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary lg:mx-10">
            <Navbar />

            <div className="container mx-auto px-6 py-8">
                <h1 className="text-4xl font-bold mb-8">
                    <span className="gradient-text">Social Feed</span>
                </h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Feed */}
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-2xl font-semibold text-white mb-4">
                            Recent Activity
                        </h2>

                        {feedError && <ErrorMessage message={feedError} />}

                        {feedLoading ? (
                            <div className="flex justify-center py-20">
                                <LoadingSpinner size="lg" />
                            </div>
                        ) : feedItems.length === 0 ? (
                            <div className="text-center py-20 glass-card rounded-xl p-8">
                                <div className="w-20 h-20 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-6 opacity-50">
                                    <svg
                                        className="w-10 h-10 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 text-gray-300">
                                    No activity yet
                                </h3>
                                <p className="text-gray-400">
                                    Follow users to see their habit completions
                                    here
                                </p>
                            </div>
                        ) : (
                            <div className="grid lg:grid-cols-2 gap-2">
                                {feedItems.map((item) => (
                                    <FeedItem key={item.id} item={item} />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* User Search Sidebar */}
                    <div className="lg:col-span-1">
                        <UserSearch
                            onSearch={searchUsers}
                            users={users}
                            loading={usersLoading}
                            isFollowing={isFollowing}
                            onFollow={followUser}
                            onUnfollow={unfollowUser}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
