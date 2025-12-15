export interface Habit {
    id: string;
    userId: string;
    name: string;
    frequency: "daily" | "weekly";
    category: string | null;
    createdAt: string;
}

export interface HabitWithStatus extends Habit {
    completed: boolean;
    progress: number;
    streak: number;
}

export interface User {
    id: string;
    username: string;
    email: string;
    displayName: string | null;
    createdAt?: string;
}

export interface Completion {
    id: string;
    habitId: string;
    userId: string;
    checkedAt: string;
    periodDate: string;
}

export interface FeedItem {
    id: string;
    habitId: string;
    userId: string;
    checkedAt: string;
    periodDate: string;
    habit: {
        id: string;
        userId: string;
        name: string;
        frequency: "daily" | "weekly";
        category: string | null;
        createdAt: string;
    };
    user: {
        id: string;
        username: string;
        displayName: string | null;
    };
}

export interface Follow {
    id: string;
    followerId: string;
    followingId: string;
    createdAt: string;
}

// API Request/Response types
export interface LoginRequest {
    username?: string;
    email?: string;
    password: string;
}

export interface SignupRequest {
    username: string;
    email: string;
    password: string;
    displayName?: string;
}

export interface OwnerDataRequest {
    user: User;
}

export interface AuthResponse {
    user: User;
}

export interface HabitsResponse {
    habits: HabitWithStatus[];
}

export interface CreateHabitRequest {
    name: string;
    frequency: "daily" | "weekly";
    category?: string;
}

export interface CreateHabitResponse {
    habit: HabitWithStatus;
}

export interface CheckInResponse {
    completion: Completion;
}

export interface SearchUsersResponse {
    users?: User[];
}

export interface FeedResponse {
    feed: FeedItem[];
}


export interface ApiError {
    error: string;
}

export interface ApiResponse<T = any> {
    data?: T;
    error?: string;
}
