export interface User {
    id: number;
    username: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Schedule {
    id: number;
    matchDate: Date;
    teamA: string;
    teamB: string;
    venue: string;
    series: string;
}

export interface Contest {
    id: number;
    name: string;
    entryFee: number;
    prizePool: number;
    participants: number;
    createdAt: Date;
    updatedAt: Date;
}