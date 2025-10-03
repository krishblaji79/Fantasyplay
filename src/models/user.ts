export interface User {
    id: number;
    username: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

import { Database } from 'sqlite3';
import { open } from 'sqlite';

export class UserModel {
    private db: Database;

    constructor(db: Database) {
        this.db = db;
    }

    async createUser(user: User): Promise<void> {
        await this.db.run('INSERT INTO users (username, email, password, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)', 
            user.username, user.email, user.password, user.createdAt.toISOString(), user.updatedAt.toISOString());
    }

    async getUserById(id: number): Promise<User | null> {
        return await this.db.get('SELECT * FROM users WHERE id = ?', id);
    }

    async updateUser(user: User): Promise<void> {
        await this.db.run('UPDATE users SET username = ?, email = ?, password = ?, updatedAt = ? WHERE id = ?', 
            user.username, user.email, user.password, user.updatedAt.toISOString(), user.id);
    }

    async deleteUser(id: number): Promise<void> {
        await this.db.run('DELETE FROM users WHERE id = ?', id);
    }

    async getAllUsers(): Promise<User[]> {
        return await this.db.all('SELECT * FROM users');
    }
}