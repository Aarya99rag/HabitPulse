import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary relative overflow-hidden">
            {/* Gradient orbs in background */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-[5%] left-[5%] w-32 h-32 md:w-48 md:h-48 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse" />
                <div
                    className="absolute top-[8%] left-[45%] w-24 h-24 md:w-40 md:h-40 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                />
                <div
                    className="absolute top-[6%] right-[6%] w-32 h-32 md:w-48 md:h-48 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{ animationDelay: "1s" }}
                />
                <div
                    className="absolute top-[40%] left-[8%] w-24 h-24 md:w-36 md:h-36 bg-cyan-500 rounded-full blur-3xl opacity-15 animate-pulse"
                    style={{ animationDelay: "1.5s" }}
                />
                <div
                    className="absolute top-[45%] left-[45%] w-40 h-40 md:w-64 md:h-64 bg-indigo-500 rounded-full blur-3xl opacity-10 animate-pulse"
                    style={{ animationDelay: "2s" }}
                />
                <div
                    className="absolute top-[42%] right-[10%] w-28 h-28 md:w-44 md:h-44 bg-fuchsia-500 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{ animationDelay: "2.5s" }}
                />
                <div
                    className="absolute bottom-[10%] left-[12%] w-32 h-32 md:w-48 md:h-48 bg-rose-500 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{ animationDelay: "3s" }}
                />
                <div
                    className="absolute bottom-[6%] left-[50%] w-24 h-24 md:w-36 md:h-36 bg-emerald-500 rounded-full blur-3xl opacity-15 animate-pulse"
                    style={{ animationDelay: "3.5s" }}
                />
                <div
                    className="absolute bottom-[8%] right-[8%] w-36 h-36 md:w-52 md:h-52 bg-violet-500 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{ animationDelay: "4s" }}
                />
                <div
                    className="absolute top-[18%] left-[20%] w-20 h-20 md:w-32 md:h-32 bg-yellow-400 rounded-full blur-3xl opacity-15 animate-pulse"
                    style={{ animationDelay: "4.5s" }}
                />

                <div
                    className="absolute top-[25%] right-[22%] w-24 h-24 md:w-36 md:h-36 bg-teal-500 rounded-full blur-3xl opacity-15 animate-pulse"
                    style={{ animationDelay: "5s" }}
                />

                <div
                    className="absolute top-[60%] left-[30%] w-20 h-20 md:w-32 md:h-32 bg-sky-500 rounded-full blur-3xl opacity-12 animate-pulse"
                    style={{ animationDelay: "5.5s" }}
                />

                <div
                    className="absolute bottom-[28%] right-[30%] w-24 h-24 md:w-36 md:h-36 bg-orange-500 rounded-full blur-3xl opacity-15 animate-pulse"
                    style={{ animationDelay: "6s" }}
                />

                <div
                    className="absolute bottom-[18%] left-[45%] w-28 h-28 md:w-40 md:h-40 bg-lime-500 rounded-full blur-3xl opacity-12 animate-pulse"
                    style={{ animationDelay: "6.5s" }}
                />
            </div>

            <div className="relative z-10 container mx-auto px-6 py-10">
                {/* Hero Section */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
                        <span className="gradient-text">HabitPulse</span>
                    </h1>
                    <p
                        className="text-2xl md:text-3xl text-gray-300 mb-4 animate-fade-in"
                        style={{ animationDelay: "0.1s" }}
                    >
                        Build Better Habits, Together
                    </p>
                    <p
                        className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in"
                        style={{ animationDelay: "0.2s" }}
                    >
                        Track your daily and weekly habits, share your progress
                        with friends, and stay motivated with a supportive
                        community.
                    </p>

                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-up"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <Link href="/auth?mode=signup">
                            <div className="relative p-[2px] w-48 rounded-xl animate-gradient-border">
                                <div className="rounded-[10px] bg-bg-primary">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="w-full relative z-10"
                                    >
                                        Get Started
                                    </Button>
                                </div>
                            </div>
                        </Link>

                        <Link href="/auth?mode=login">
                            <Button variant="ghost" size="lg" className="w-48">
                                Login
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <Card
                        gradient
                        hover
                        className="p-8 animate-slide-in"
                        style={{ animationDelay: "0.4s" }}
                    >
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg
                                    className="w-8 h-8 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3">
                                Track Habits
                            </h3>
                            <p className="text-gray-400">
                                Build and track daily or weekly habits with easy
                                check-ins and visual progress tracking.
                            </p>
                        </div>
                    </Card>

                    <Card
                        gradient
                        hover
                        className="p-8 animate-slide-in"
                        style={{ animationDelay: "0.5s" }}
                    >
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg
                                    className="w-8 h-8 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3">
                                Social Feed
                            </h3>
                            <p className="text-gray-400">
                                Follow friends, see their progress, and stay
                                motivated together with real-time activity
                                updates.
                            </p>
                        </div>
                    </Card>

                    <Card
                        gradient
                        hover
                        className="p-8 animate-slide-in"
                        style={{ animationDelay: "0.6s" }}
                    >
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg
                                    className="w-8 h-8 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3">
                                Stay Consistent
                            </h3>
                            <p className="text-gray-400">
                                Build streaks, track your consistency, and
                                celebrate milestones as you form lasting habits.
                            </p>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
