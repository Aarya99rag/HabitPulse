"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { useAuth } from "@/lib/hooks/useAuth";

export default function SignupForm() {
    const router = useRouter();
    const { signup } = useAuth();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        displayName: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError("");
    };

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.username || !formData.email || !formData.password) {
            setError("Please fill in all required fields");
            return;
        }

        if (!validateEmail(formData.email)) {
            setError("Please enter a valid email address");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters long");
            return;
        }

        try {
            setLoading(true);
            setError("");
            await signup({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                displayName: formData.displayName || undefined,
            });
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message || "Signup failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold mb-2 gradient-text">
                    Create Account
                </h2>
                <p className="text-gray-400">
                    Start building better habits today
                </p>
            </div>

            {error && (
                <ErrorMessage message={error} onDismiss={() => setError("")} />
            )}

            <Input
                label="Username"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                required
            />

            <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
            />

            <Input
                label="Display Name (Optional)"
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleChange}
                placeholder="How should we call you?"
            />

            <Input
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password (min. 6 characters)"
                required
            />

            <Button
                type="submit"
                variant="primary"
                className="w-full bg-gradient-to-r from-pink-500 via-pink-400 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-colors"
                loading={loading}
                disabled={loading}
            >
                {loading ? "Creating account..." : "Create Account"}
            </Button>
        </form>
    );
}
