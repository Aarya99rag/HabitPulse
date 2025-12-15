"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/hooks/useAuth";
import Button from "@/components/ui/Button";
import { getAvatarGradient } from "@/lib/avatarColor";

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [showUserMenu, setShowUserMenu] = useState(false);

    const handleLogout = async () => {
        await logout();
        router.push("/");
    };

    // Helper function to check if a link is active
    const isActive = (path: string) => pathname === path;

    // Active classes
    const activeClass = "text-white font-semibold border-b-2 border-white";
    const inactiveClass =
        "text-gray-300 hover:text-white transition-colors font-medium";

    return (
        <nav className="sticky top-0 z-40 bg-bg-secondary/80 backdrop-blur-lg border-b border-white/10">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">
                                H
                            </span>
                        </div>
                        <span className="text-xl font-bold gradient-text">
                            HabitPulse
                        </span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            href="/dashboard"
                            className={
                                isActive("/dashboard")
                                    ? activeClass
                                    : inactiveClass
                            }
                        >
                            Dashboard
                        </Link>
                        <Link
                            href="/feed"
                            className={
                                isActive("/feed") ? activeClass : inactiveClass
                            }
                        >
                            Feed
                        </Link>
                        <Link
                            href="/leaderboard"
                            className={
                                isActive("/leaderboard")
                                    ? activeClass
                                    : inactiveClass
                            }
                        >
                            Leaderboard
                        </Link>
                    </div>

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex cursor-pointer items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
                        >
                            <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center
              bg-gradient-to-br ${getAvatarGradient(user?.username || "user")}`}
                            >
                                <span className="text-sm font-bold text-white">
                                    {(user?.displayName || user?.username)
                                        ?.charAt(0)
                                        .toUpperCase()}
                                </span>
                            </div>

                            <span className="hidden md:block text-white">
                                {user?.displayName || user?.username || "User"}
                            </span>
                            <svg
                                className={`w-4 h-4 text-gray-400 transition-transform ${
                                    showUserMenu ? "rotate-180" : ""
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>

                        {showUserMenu && (
                            <div className="absolute right-0 bg-black mt-2 w-48 border border-[#e2e2e242] rounded-lg overflow-hidden shadow-xl animate-fade-in">
                                <div className="p-3 border-b border-white/10">
                                    <p className="text-sm font-medium text-white">
                                        {user?.displayName || user?.username}
                                    </p>
                                    <p className="text-xs text-gray-400 truncate">
                                        {user?.email}
                                    </p>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="w-full cursor-pointer px-3 py-2 text-left text-sm text-red-400 bg-white/15 hover:bg-white/20 transition-colors flex items-center gap-2"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                        />
                                    </svg>
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden flex gap-4 mt-4 pt-4 border-t border-white/10">
                    <Link
                        href="/dashboard"
                        className={`flex-1 text-center py-2 ${
                            isActive("/dashboard") ? activeClass : inactiveClass
                        }`}
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/feed"
                        className={`flex-1 text-center py-2 ${
                            isActive("/feed") ? activeClass : inactiveClass
                        }`}
                    >
                        Feed
                    </Link>
                    <Link
                        href="/leaderboard"
                        className={
                            isActive("/leaderboard")
                                ? activeClass
                                : inactiveClass
                        }
                    >
                        Leaderboard
                    </Link>
                </div>
            </div>
        </nav>
    );
}
