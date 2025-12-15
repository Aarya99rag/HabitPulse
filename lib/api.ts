import axios from "axios";
import type {
    LoginRequest,
    SignupRequest,
    AuthResponse,
    HabitsResponse,
    CreateHabitRequest,
    CreateHabitResponse,
    CheckInResponse,
    SearchUsersResponse,
    FeedResponse,
} from "./types";

const API = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
});

// Auth API endpoints
export const authAPI = {
    login: (data: LoginRequest) => API.post<AuthResponse>("/auth/login", data),

    signup: (data: SignupRequest) =>
        API.post<AuthResponse>("/auth/signup", data),

    me: () => API.get<AuthResponse>("/auth/me"),

    logout: () => API.post("/auth/logout"),
};

// Habits API endpoints
export const habitsAPI = {
    create: (data: CreateHabitRequest) =>
        API.post<CreateHabitResponse>("/habits", data),

    list: () => API.get<HabitsResponse>("/habits"),

    checkIn: (id: string) => API.post<CheckInResponse>(`/habits/${id}/checkin`),

    edithab: (id: string, data: CreateHabitRequest) =>
        API.put<CreateHabitResponse>(`/habits/${id}/edit`, data),

    deletehab: (id: string) => API.delete(`/habits/${id}/delete`),
};

// Social API endpoints
export const socialAPI = {
    searchUsers: (query: string) =>
        API.get<SearchUsersResponse>("/users/search", { params: { q: query } }),

    follow: (userId: string) => API.post(`/users/${userId}/follow`),

    unfollow: (userId: string) => API.delete(`/users/${userId}/follow`),

    getFeed: () => API.get<FeedResponse>("/users/feed"),
};

export default API;
