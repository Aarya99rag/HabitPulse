"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { useAuth } from "@/lib/hooks/useAuth";

export default function LoginForm() {
    const router = useRouter();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        username: "",
        password: "",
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.username || !formData.password) {
            setError("Please fill in all fields");
            return;
        }

        try {
            setLoading(true);
            setError("");
            await login({
                username: formData.username,
                email: formData.username, // Backend accepts either
                password: formData.password,
            });
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold mb-2 gradient-text">
                    Welcome Back
                </h2>
                <p className="text-gray-400">
                    Sign in to continue your journey
                </p>
            </div>

            {error && (
                <ErrorMessage message={error} onDismiss={() => setError("")} />
            )}

            <Input
                label="Username or Email"
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username or email"
                required
            />

            <Input
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
            />

            <Button
                type="submit"
                variant="primary"
                className="w-full mt-10 bg-gradient-to-r from-pink-500 via-pink-400 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-colors"
                loading={loading}
                disabled={loading}
            >
                {loading ? "Signing in..." : "Sign In"}
            </Button>
        </form>
    );
}
