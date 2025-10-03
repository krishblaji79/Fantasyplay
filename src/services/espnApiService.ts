import axios from 'axios';

const ESPN_API_BASE_URL = 'https://api.espncricinfo.com/v1/';

export class EspnApiService {
    async fetchSchedule(year: number): Promise<any> {
        try {
            const response = await axios.get(`${ESPN_API_BASE_URL}cricket/schedule/${year}`);
            return response.data;
        } catch (error) {
            throw new Error(`Error fetching schedule: ${error.message}`);
        }
    }

    async fetchPlayerData(playerId: string): Promise<any> {
        try {
            const response = await axios.get(`${ESPN_API_BASE_URL}cricket/players/${playerId}`);
            return response.data;
        } catch (error) {
            throw new Error(`Error fetching player data: ${error.message}`);
        }
    }
}