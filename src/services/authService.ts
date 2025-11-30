import type { User } from '../types/user';

const USERS_STORAGE_KEY = 'borsabot_users';
const AUTH_STORAGE_KEY = 'borsabot_auth';

export class AuthService {
    // Get all users from localStorage
    static getUsers(): User[] {
        const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
        if (!usersJson) {
            // Create default admin user if no users exist
            const defaultUser: User = {
                id: '1',
                username: 'admin',
                password: 'admin123', // Default password
                createdAt: new Date().toISOString(),
            };
            this.saveUsers([defaultUser]);
            return [defaultUser];
        }
        return JSON.parse(usersJson);
    }

    // Save users to localStorage
    static saveUsers(users: User[]): void {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }

    // Add a new user
    static addUser(username: string, password: string): User {
        const users = this.getUsers();
        const newUser: User = {
            id: Date.now().toString(),
            username,
            password,
            createdAt: new Date().toISOString(),
        };
        users.push(newUser);
        this.saveUsers(users);
        return newUser;
    }

    // Update user password
    static updateUserPassword(userId: string, newPassword: string): boolean {
        const users = this.getUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex === -1) return false;

        users[userIndex].password = newPassword;
        this.saveUsers(users);
        return true;
    }

    // Delete user
    static deleteUser(userId: string): boolean {
        const users = this.getUsers();
        const filteredUsers = users.filter(u => u.id !== userId);
        if (filteredUsers.length === users.length) return false;

        this.saveUsers(filteredUsers);
        return true;
    }

    // Login
    static login(username: string, password: string): User | null {
        const users = this.getUsers();
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ userId: user.id }));
            return user;
        }
        return null;
    }

    // Logout
    static logout(): void {
        localStorage.removeItem(AUTH_STORAGE_KEY);
    }

    // Check if user is authenticated
    static isAuthenticated(): boolean {
        return localStorage.getItem(AUTH_STORAGE_KEY) !== null;
    }

    // Get current user
    static getCurrentUser(): User | null {
        const authJson = localStorage.getItem(AUTH_STORAGE_KEY);
        if (!authJson) return null;

        const { userId } = JSON.parse(authJson);
        const users = this.getUsers();
        return users.find(u => u.id === userId) || null;
    }
}
