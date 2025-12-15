"use client";

import { useHabits } from "@/lib/hooks/useHabits";
import HabitCard from "./HabitCard";
import type { CreateHabitRequest, Habit, HabitWithStatus } from "@/lib/types";
import { useEffect, useState } from "react";
import CreateHabitModal from "./CreateHabitModal";

interface HabitListProps {
    habits: HabitWithStatus[];
    onCheckIn: (habitId: string) => Promise<void>;
}

export default function HabitList({ habits, onCheckIn }: HabitListProps) {
    const [localHabits, setLocalHabits] = useState<HabitWithStatus[]>([]);

    useEffect(() => {
        setLocalHabits(habits);
    }, [habits]);

    const pendingHabits = localHabits.filter(
        (h): h is HabitWithStatus => !!h && !h.completed
    );

    const completedHabits = localHabits.filter(
        (h): h is HabitWithStatus => !!h && h.completed
    );

    const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const { editHabit, deleteHabit } = useHabits();

    const handleDelete = async (habitId: string) => {
        if (!confirm("Are you sure you want to delete this habit?")) return;
        try {
            await deleteHabit(habitId);
            setLocalHabits((prev) => prev.filter((h) => h.id !== habitId));
        } catch (err) {
            console.error(err);
            alert("Failed to delete habit");
        }
    };

    const handleEditSubmit = async (data: CreateHabitRequest) => {
        if (!editingHabit) return;

        const updatedHabit = await editHabit(editingHabit.id, data);

        setLocalHabits((prev) =>
            prev.map((h) =>
                h.id === editingHabit.id
                    ? { ...h, ...updatedHabit }
                    : h
            )
        );

        setIsEditOpen(false);
        setEditingHabit(null);
    };

    const handleEdit = (habit: Habit) => {
        setEditingHabit(habit);
        setIsEditOpen(true);
    };

    if (habits.length === 0) {
        return (
            <div className="text-center py-20">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 opacity-50">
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
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                    </svg>
                </div>
                <h3 className="text-2xl font-semibold mb-2 text-gray-300">
                    No habits yet
                </h3>
                <p className="text-gray-400">
                    Create your first habit to get started on your journey!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-10">
            <div>
                <h2 className="text-xl font-semibold mb-4">Pending Habits</h2>
                {pendingHabits.length === 0 ? (
                    <p className="text-gray-400">No pending habits</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {pendingHabits.map((habit) => (
                            <HabitCard
                                key={habit.id}
                                habit={habit}
                                onCheckIn={onCheckIn}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-4">Completed Habits</h2>
                {completedHabits.length === 0 ? (
                    <p className="text-gray-400">No completed habits yet</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {completedHabits.map((habit) => (
                            <HabitCard
                                key={habit.id}
                                habit={habit}
                                onCheckIn={async () => {}}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            <CreateHabitModal
                isOpen={isEditOpen}
                onClose={() => {
                    setIsEditOpen(false);
                    setEditingHabit(null);
                }}
                initialData={editingHabit}
                onSubmit={handleEditSubmit}
                mode="edit"
            />
        </div>
    );
}
