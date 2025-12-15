"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import SignupForm from "@/components/auth/SignupForm";
import Card from "@/components/ui/Card";

function AuthContent() {
    const searchParams = useSearchParams();
    const [mode, setMode] = useState<"login" | "signup">("login");

    useEffect(() => {
        const modeParam = searchParams.get("mode");
        setMode(modeParam === "signup" ? "signup" : "login");
    }, [searchParams]);

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/loginBack.jpg')" }}
            />

            <div className="absolute inset-0 bg-black/30" />

            <div className="w-full max-w-md relative z-10">
                {/* Toggle buttons */}
                <div className="flex gap-2 mb-4 p-1 bg-black/60 rounded-lg backdrop-blur-sm border border-white/10">
                    <button
                        onClick={() => setMode("login")}
                        className={`flex-1 cursor-pointer py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                            mode === "login"
                                ? " text-white shadow-lg bg-white/10"
                                : "text-gray-400 hover:text-white"
                        }`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setMode("signup")}
                        className={`flex-1 cursor-pointer py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                            mode === "signup"
                                ? "bg-white/10 text-white shadow-lg"
                                : "text-gray-400 hover:text-white"
                        }`}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Forms container with sliding animation */}
                <Card className="p-8 overflow-hidden">
                    <div className="relative">
                        <div
                            className="flex gap-6 transition-transform duration-500 ease-in-out"
                            style={{
                                transform:
                                    mode === "login"
                                        ? "translateX(0%)"
                                        : "translateX(-105%)",
                            }}
                        >
                            {/* Login Form */}
                            <div className="w-full my-auto flex-shrink-0 px-5">
                                <LoginForm />
                            </div>

                            {/* Signup Form */}
                            <div className="w-full flex-shrink-0 px-5 pl-2">
                                <SignupForm />
                            </div>
                        </div>
                    </div>

                    {/* Helper text */}
                    <p className="text-center text-gray-400 mt-6">
                        {mode === "login" ? (
                            <>
                                Don't have an account?{" "}
                                <button
                                    onClick={() => setMode("signup")}
                                    className="text-blue-500 cursor-pointer hover:text-primary-400 font-medium transition-colors"
                                >
                                    Sign up
                                </button>
                            </>
                        ) : (
                            <>
                                Already have an account?{" "}
                                <button
                                    onClick={() => setMode("login")}
                                    className="text-blue-500 cursor-pointer hover:text-primary-400 font-medium transition-colors"
                                >
                                    Login
                                </button>
                            </>
                        )}
                    </p>
                </Card>
            </div>
        </div>
    );
}

export default function AuthPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-white">Loading...</div></div>}>
            <AuthContent />
        </Suspense>
    );
}
