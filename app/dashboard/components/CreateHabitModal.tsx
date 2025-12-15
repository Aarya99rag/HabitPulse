"use client";

import { useEffect, useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import ErrorMessage from "@/components/ui/ErrorMessage";
import type { CreateHabitRequest, Habit } from "@/lib/types";

interface CreateHabitModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData?: Habit | null;
    onSubmit: (data: CreateHabitRequest) => Promise<void>;
    mode: "create" | "edit";
}

export default function CreateHabitModal({
    isOpen,
    onClose,
    initialData,
    onSubmit,
    mode,
}: CreateHabitModalProps) {
    const [formData, setFormData] = useState<CreateHabitRequest>({
        name: "",
        frequency: "daily",
        category: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            setError("Habit name is required");
            return;
        }

        try {
            setLoading(true);
            setError("");
            await onSubmit({
                name: formData.name.trim(),
                frequency: formData.frequency,
                category: formData.category?.trim() || undefined,
            });
            // Reset form and close modal
            setFormData({ name: "", frequency: "daily", category: "" });
            onClose();
        } catch (err: any) {
            setError(err.message || "Failed to create habit");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name,
                frequency: initialData.frequency,
                category: initialData.category || "",
            });
        }
    }, [initialData]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative glass-card-dark rounded-2xl p-8 max-w-md w-full animate-scale-up">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold gradient-text">
                        {mode === "edit" ? "Edit Habit" : "Create New Habit"}
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-gray-400 cursor-pointer hover:text-white transition-colors"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <ErrorMessage
                            message={error}
                            onDismiss={() => setError("")}
                        />
                    )}

                    <Input
                        label="Habit Name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Morning Exercise"
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">
                            Frequency
                        </label>
                        <select
                            name="frequency"
                            value={formData.frequency}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200"
                        >
                            <option value="daily" className="text-black">
                                Daily
                            </option>
                            <option value="weekly" className="text-black">
                                Weekly
                            </option>
                        </select>
                    </div>

                    <Input
                        label="Category (Optional)"
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g., Health, Productivity"
                    />

                    <div className="flex gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            className="flex-1"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-1 btn-gradient-primary "
                            loading={loading}
                            disabled={loading}
                        >
                            {loading
                                ? mode === "edit"
                                    ? "Updating..."
                                    : "Creating..."
                                : mode === "edit"
                                ? "Update Habit"
                                : "Create Habit"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
