import { Database } from 'sqlite3';

export interface Match {
    id: number;
    date: string;
    team1: string;
    team2: string;
    venue: string;
    series: string;
}

export class ScheduleModel {
    private db: Database;

    constructor(database: Database) {
        this.db = database;
    }

    public async getAllMatches(): Promise<Match[]> {
        return new Promise((resolve, reject) => {
            this.db.all('SELECT * FROM matches', [], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    public async getMatchById(id: number): Promise<Match | null> {
        return new Promise((resolve, reject) => {
            this.db.get('SELECT * FROM matches WHERE id = ?', [id], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row || null);
                }
            });
        });
    }

    public async addMatch(match: Match): Promise<void> {
        return new Promise((resolve, reject) => {
            const { date, team1, team2, venue, series } = match;
            this.db.run('INSERT INTO matches (date, team1, team2, venue, series) VALUES (?, ?, ?, ?, ?)', [date, team1, team2, venue, series], function (err) {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        });
    }
}