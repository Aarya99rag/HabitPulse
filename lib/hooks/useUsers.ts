"use client";

import { useCallback, useState } from "react";
import { socialAPI } from "../api";
import type { User } from "../types";

export function useUsers() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [followingIds, setFollowingIds] = useState<Set<string>>(new Set());

    const searchUsers = useCallback(
        async (query: string) => {
            if (!query.trim()) {
                setUsers([]);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const response = await socialAPI.searchUsers(query);
                setUsers(response.data.users || []);
            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Search failed");
                }
            } finally {
                setLoading(false);
            }
        },
        [] 
    );

    async function followUser(userId: string) {
        try {
            setError(null);
            // Optimistic update
            setFollowingIds((prev) => new Set(prev).add(userId));
            await socialAPI.follow(userId);
        } catch (err: any) {
            // Revert on error
            setFollowingIds((prev) => {
                const newSet = new Set(prev);
                newSet.delete(userId);
                return newSet;
            });
            const errorMessage = err.response?.data?.error || "Follow failed";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    async function unfollowUser(userId: string) {
        try {
            setError(null);
            // Optimistic update
            setFollowingIds((prev) => {
                const newSet = new Set(prev);
                newSet.delete(userId);
                return newSet;
            });
            await socialAPI.unfollow(userId);
        } catch (err: any) {
            // Revert on error
            setFollowingIds((prev) => new Set(prev).add(userId));
            const errorMessage = err.response?.data?.error || "Unfollow failed";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    function isFollowing(userId: string) {
        return followingIds.has(userId);
    }

    return {
        users,
        loading,
        error,
        searchUsers,
        followUser,
        unfollowUser,
        isFollowing,
    };
}
