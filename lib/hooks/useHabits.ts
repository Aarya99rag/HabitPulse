"use client";

import { useState, useEffect } from "react";
import { habitsAPI } from "../api";
import type { HabitWithStatus, CreateHabitRequest } from "../types";

// Helper function to ensure habit has status fields
function ensureHabitStatus(habit: Partial<HabitWithStatus>): HabitWithStatus {
    return {
        id: habit.id || "",
        userId: habit.userId || "",
        name: habit.name || "",
        frequency: habit.frequency || "daily",
        category: habit.category || null,
        createdAt: habit.createdAt || new Date().toISOString(),
        completed: habit.completed ?? false,
        progress: habit.progress ?? 0,
        streak: habit.streak ?? 0,
    };
}

export function useHabits() {
    const [habits, setHabits] = useState<HabitWithStatus[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchHabits();
    }, []);

    async function fetchHabits() {
        try {
            setLoading(true);
            setError(null);
            const response = await habitsAPI.list();
            const habitsData = response.data.habits || [];
            setHabits(habitsData.map(ensureHabitStatus));
        } catch (err: any) {
            setError(err.response?.data?.error || "Failed to load habits");
        } finally {
            setLoading(false);
        }
    }

    async function createHabit(data: CreateHabitRequest) {
        try {
            setError(null);
            const response = await habitsAPI.create(data);
            const newHabit = ensureHabitStatus(response.data.habit);
            setHabits((prev) => [newHabit, ...prev]);
            return newHabit;
        } catch (err: any) {
            const errorMessage =
                err.response?.data?.error || "Failed to create habit";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    async function checkIn(habitId: string) {
        try {
            setError(null);
            await habitsAPI.checkIn(habitId);
            // Optionally refresh habits to update streaks
            await fetchHabits();
        } catch (err: any) {
            const errorMessage = err.response?.data?.error || "Check-in failed";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    async function editHabit(habitId: string, data: CreateHabitRequest) {
        try {
            setError(null);
            const response = await habitsAPI.edithab(habitId, data);
            const updatedHabit = ensureHabitStatus(response.data.habit);

            setHabits((prev) =>
                prev.map((h) => (h.id === habitId ? updatedHabit : h))
            );

            return updatedHabit;
        } catch (err: any) {
            const errorMessage =
                err.response?.data?.error || "Failed to update habit";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    async function deleteHabit(habitId: string) {
        try {
            setError(null);
            await habitsAPI.deletehab(habitId);
            setHabits((prev) => prev.filter((h) => h.id !== habitId));
        } catch (err: any) {
            const errorMessage = err.response?.data?.error || "Failed to delete habit";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    return {
        habits,
        loading,
        error,
        fetchHabits,
        createHabit,
        checkIn,
        editHabit,
        deleteHabit,
    };
}
