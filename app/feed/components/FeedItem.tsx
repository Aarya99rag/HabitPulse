"use client";

import Card from "@/components/ui/Card";
import { getAvatarGradient } from "@/lib/avatarColor";
import type { FeedItem as FeedItemType } from "@/lib/types";

interface FeedItemProps {
    item: FeedItemType;
}

function getTimeAgo(dateString: string): string {
    const now = new Date();
    const date = new Date(dateString);
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return "just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return `${Math.floor(seconds / 604800)}w ago`;
}

export default function FeedItem({ item }: FeedItemProps) {
    return (
        <Card gradient className="p-6 animate-fade-in">
            <div className="flex items-start gap-4">
                {/* User Avatar */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center 
              bg-gradient-to-br ${getAvatarGradient(item.user.username)}`}>
                    <span className="text-white font-bold text-lg">
                        {item.user.username.charAt(0).toUpperCase()}
                    </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <p className="font-semibold text-white">
                                {item.user.displayName || item.user.username}
                            </p>
                            <p className="text-sm text-gray-400">
                                @{item.user.username}
                            </p>
                        </div>
                        <span className="text-xs text-gray-500 flex-shrink-0">
                            {getTimeAgo(item.checkedAt)}
                        </span>
                    </div>

                    <div className="mt-3 p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center gap-2 mb-1">
                            <svg
                                className="w-5 h-5 text-green-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <span className="text-white font-medium">
                                {item.habit.name}
                            </span>
                        </div>
                        <p className="text-sm text-gray-400">
                            Completed a {item.habit.frequency} habit
                            {item.habit.category &&
                                ` in ${item.habit.category}`}
                        </p>
                    </div>
                </div>
            </div>
        </Card>
    );
}
