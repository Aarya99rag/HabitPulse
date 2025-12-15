"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../api";
import type { User, LoginRequest, SignupRequest } from "../types";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    login: (data: LoginRequest) => Promise<void>;
    signup: (data: SignupRequest) => Promise<void>;
    logout: () => Promise<void>;
    error: string | null;
    setError: (error: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const isAuthenticated = !!user;

    // Check authentication status on mount
    useEffect(() => {
        async function hydrateUser() {
            try {
                const res = await authAPI.me(); 
                setUser(res.data.user);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        hydrateUser();
    }, []);

    async function login(data: LoginRequest) {
        try {
            setError(null);
            const response = await authAPI.login(data);
            setUser(response.data.user);
        } catch (err: any) {
            const errorMessage = err.response?.data?.error || "Login failed";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    async function signup(data: SignupRequest) {
        try {
            setError(null);
            const response = await authAPI.signup(data);
            setUser(response.data.user);
        } catch (err: any) {
            const errorMessage = err.response?.data?.error || "Signup failed";
            setError(errorMessage);
            throw new Error(errorMessage);
        }
    }

    async function logout() {
        try {
            await authAPI.logout();
            setUser(null);
            setError(null);
        } catch (err: any) {
            console.error("Logout error:", err);
            // Even if logout fails, clear local state
            setUser(null);
        }
    }

    const value: AuthContextType = {
        user,
        loading,
        isAuthenticated,
        login,
        signup,
        logout,
        error,
        setError,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export function useAuthContext() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuthContext must be used within an AuthProvider");
    }
    return context;
}
