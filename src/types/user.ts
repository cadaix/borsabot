export interface User {
    id: string;
    username: string;
    password: string; // In production, this should be hashed
    createdAt: string;
}

export interface AuthState {
    isAuthenticated: boolean;
    currentUser: User | null;
}
