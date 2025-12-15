"use client";

import { useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import FollowButton from "./FollowButton";
import type { User } from "@/lib/types";
import { getAvatarGradient } from "@/lib/avatarColor";

interface UserSearchProps {
    onSearch: (query: string) => Promise<void>;
    users: User[];
    loading: boolean;
    isFollowing: (userId: string) => boolean;
    onFollow: (userId: string) => Promise<void>;
    onUnfollow: (userId: string) => Promise<void>;
}

export default function UserSearch({
    onSearch,
    users,
    loading,
    isFollowing,
    onFollow,
    onUnfollow,
}: UserSearchProps) {
    const [query, setQuery] = useState("");

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.trim()) {
                onSearch(query.trim());
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [query, onSearch]);

    return (
        <Card gradient className="p-6">
            <h2 className="text-2xl font-bold mb-4 gradient-text">
                Find Users
            </h2>

            <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by username..."
                className="mb-4"
            />

            {loading && (
                <div className="flex justify-center py-8">
                    <LoadingSpinner />
                </div>
            )}

            {!loading && query && users.length === 0 && (
                <p className="text-center text-gray-400 py-8">No users found</p>
            )}

            {!loading && !query && (
                <p className="text-center text-gray-400 py-8">
                    Search for users to follow
                </p>
            )}

            {!loading && users.length > 0 && (
                <div className="space-y-3">
                    {users.map((user) => (
                        <div
                            key={user.id}
                            className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center 
              bg-gradient-to-br ${getAvatarGradient(user.username)}`}
                                >
                                    <span className="text-white font-semibold">
                                        {user.username.charAt(0).toUpperCase()}
                                    </span>
                                </div>

                                <div>
                                    <p className="font-medium text-white">
                                        {user.displayName || user.username}
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        @{user.username}
                                    </p>
                                </div>
                            </div>

                            <FollowButton
                                userId={user.id}
                                isFollowing={isFollowing(user.id)}
                                onFollow={onFollow}
                                onUnfollow={onUnfollow}
                            />
                        </div>
                    ))}
                </div>
            )}
        </Card>
    );
}
