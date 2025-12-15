"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import HabitList from "./components/HabitList";
import CreateHabitModal from "./components/CreateHabitModal";
import Button from "@/components/ui/Button";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { useAuth } from "@/lib/hooks/useAuth";
import { useHabits } from "@/lib/hooks/useHabits";
import type { CreateHabitRequest } from "@/lib/types";

export default function Dashboard() {
    const router = useRouter();
    const { user, loading: authLoading, isAuthenticated } = useAuth();
    const {
        habits,
        loading: habitsLoading,
        error,
        createHabit,
        checkIn,
    } = useHabits();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [checkInError, setCheckInError] = useState("");

    const handleCheckIn = async (habitId: string) => {
        try {
            setCheckInError("");
            await checkIn(habitId);
        } catch (err: any) {
            setCheckInError(err.message || "Check-in failed");
            throw err;
        }
    };

    const handleCreateHabit = async (data: CreateHabitRequest) => {
        await createHabit(data);
    };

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
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">
                            <span className="gradient-text">Your Habits</span>
                        </h1>
                        <p className="text-gray-400">
                            Welcome back, {user?.displayName || user?.username}!
                            Keep up the great work.
                        </p>
                    </div>

                    <Button
                        variant="primary"
                        size="lg"
                        onClick={() => setIsModalOpen(true)}
                        className="mt-4 md:mt-0"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                        </svg>
                        New Habit
                    </Button>
                </div>

                {/* Error Messages */}
                {error && <ErrorMessage message={error} onDismiss={() => {}} />}
                {checkInError && (
                    <ErrorMessage
                        message={checkInError}
                        onDismiss={() => setCheckInError("")}
                    />
                )}

                {/* Habits List */}
                {habitsLoading ? (
                    <div className="flex justify-center py-20">
                        <LoadingSpinner size="lg" />
                    </div>
                ) : (
                    <HabitList habits={habits} onCheckIn={handleCheckIn} />
                )}

                {/* Create Habit Modal */}
                <CreateHabitModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleCreateHabit}
                    mode="create"
                />
            </div>
        </div>
    );
}
