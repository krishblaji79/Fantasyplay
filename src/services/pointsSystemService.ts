import { PlayerPerformance } from '../types';
import { Contest } from '../models/contest';

export class PointsSystemService {
    private pointsPerRun: number = 1;
    private pointsPerWicket: number = 25;
    private pointsPerCatch: number = 10;
    private pointsPerStumping: number = 15;

    constructor() {}

    calculatePoints(playerPerformance: PlayerPerformance, contest: Contest): number {
        let totalPoints = 0;

        totalPoints += playerPerformance.runs * this.pointsPerRun;
        totalPoints += playerPerformance.wickets * this.pointsPerWicket;
        totalPoints += playerPerformance.catches * this.pointsPerCatch;
        totalPoints += playerPerformance.stumpings * this.pointsPerStumping;

        return totalPoints;
    }

    calculateContestPoints(playerPerformances: PlayerPerformance[], contest: Contest): { [playerId: string]: number } {
        const contestPoints: { [playerId: string]: number } = {};

        playerPerformances.forEach(performance => {
            const points = this.calculatePoints(performance, contest);
            contestPoints[performance.playerId] = points;
        });

        return contestPoints;
    }
}