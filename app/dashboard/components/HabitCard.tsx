"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import type { Habit, HabitWithStatus } from "@/lib/types";
import { Edit, Trash } from "lucide-react";
import { Cell, Pie, PieChart } from "recharts";

interface HabitCardProps {
    habit: HabitWithStatus;
    onCheckIn: (habitId: string) => Promise<void>;
    onEdit: (habit: Habit) => void;
    onDelete: (habitId: string) => void;
}

const MOTIVATION_MESSAGES = [
    "Great job! Keep the streak alive 🔥",
    "One step closer to your goal 💪",
    "Consistency beats motivation 👏",
    "Small wins add up 🚀",
    "You showed up today — that matters ✨",
];

function ProgressBar({ value }: { value: number }) {
    return (
        <div className="mt-1 w-full h-3 rounded-full bg-white/10 overflow-hidden">
            <div
                className="h-full rounded-full transition-all duration-500
                           bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                style={{ width: `${value}%` }}
            />
        </div>
    );
}

export default function HabitCard({
    habit,
    onCheckIn,
    onEdit,
    onDelete,
}: HabitCardProps) {
    const [loading, setLoading] = useState(false);
    const [checked, setChecked] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const handleCheckIn = async () => {
        try {
            setLoading(true);
            await onCheckIn(habit.id);

            const randomMsg =
                MOTIVATION_MESSAGES[
                    Math.floor(Math.random() * MOTIVATION_MESSAGES.length)
                ];
            setMessage(randomMsg);
            setChecked(true);

            setTimeout(() => {
                setChecked(false);
                setMessage(null);
            }, 2500);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card
            hover
            gradient
            className="p-6 transition-all duration-300 relative"
        >
            {checked && message ? (
                <div className="flex flex-col items-center justify-center text-center min-h-[100px] animate-fade-in">
                    <div className="text-3xl mb-2">🎉</div>
                    <p className="text-lg font-semibold text-primary-400">
                        {message}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                        Habit checked in successfully
                    </p>
                </div>
            ) : (
                <>
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-2">
                                {habit.name}
                            </h3>

                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <span className="flex items-center gap-1">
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
                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                    {habit.frequency === "daily"
                                        ? "Daily"
                                        : "Weekly"}
                                </span>

                                {habit.category && (
                                    <span className="flex items-center gap-1">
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
                                                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                                            />
                                        </svg>
                                        {habit.category}
                                    </span>
                                )}
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <span className="text-sm font-medium text-gray-400">
                                    🔥Streak day : {habit.streak}
                                </span>
                                <span className="text-sm font-semibold text-gray-400">
                                    {habit.progress}%
                                </span>
                            </div>

                            <ProgressBar value={habit.progress} />
                        </div>

                        <button
                            onClick={handleCheckIn}
                            disabled={loading}
                            className="text-purple-500 font-semibold cursor-pointer"
                        >
                            Check-in
                        </button>
                    </div>

                    <div className="absolute bottom-2 right-2 flex gap-2">
                        <button
                            onClick={() => onEdit(habit)}
                            title="Edit Habit"
                            className="p-1 cursor-pointer rounded hover:bg-white/10 transition-colors"
                        >
                            <Edit className="w-5 h-5 text-gray-400 hover:text-green-600" />
                        </button>

                        <button
                            onClick={() => onDelete(habit.id)}
                            title="Delete Habit"
                            className="p-1 cursor-pointer rounded hover:bg-white/10 transition-colors"
                        >
                            <Trash className="w-5 h-5 text-gray-400 hover:text-red-600" />
                        </button>
                    </div>
                </>
            )}
        </Card>
    );
}
