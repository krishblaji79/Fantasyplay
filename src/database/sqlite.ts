import { Database } from 'sqlite3';
import { open } from 'sqlite';

const DATABASE_FILE = './database/fantasy_cricket.db';

export const initializeDatabase = async () => {
    const db = await open({
        filename: DATABASE_FILE,
        driver: Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE
        );
    `);

    await db.exec(`
        CREATE TABLE IF NOT EXISTS schedules (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            match_date TEXT NOT NULL,
            team_a TEXT NOT NULL,
            team_b TEXT NOT NULL,
            venue TEXT NOT NULL
        );
    `);

    await db.exec(`
        CREATE TABLE IF NOT EXISTS contests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            user_id INTEGER NOT NULL,
            schedule_id INTEGER NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (schedule_id) REFERENCES schedules(id)
        );
    `);

    return db;
};

export const executeQuery = async (query: string, params: any[] = []) => {
    const db = await open({
        filename: DATABASE_FILE,
        driver: Database
    });
    return db.all(query, params);
};