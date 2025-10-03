export interface Contest {
    id: number;
    name: string;
    description: string;
    entryFee: number;
    prizePool: number;
    startDate: Date;
    endDate: Date;
    createdBy: number; // User ID of the contest creator
}

export class ContestModel {
    // Method to create a new contest
    static async createContest(contest: Contest): Promise<Contest> {
        // Implementation for creating a contest in the database
    }

    // Method to get contest details by ID
    static async getContestById(id: number): Promise<Contest | null> {
        // Implementation for fetching contest details from the database
    }

    // Method to get all contests
    static async getAllContests(): Promise<Contest[]> {
        // Implementation for fetching all contests from the database
    }
}