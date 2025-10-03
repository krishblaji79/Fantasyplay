import { Request, Response } from 'express';
import Schedule from '../models/schedule';
import espnApiService from '../services/espnApiService';

class ScheduleController {
    async fetchSchedule(req: Request, res: Response) {
        try {
            const scheduleData = await espnApiService.getSchedule();
            await Schedule.insertSchedule(scheduleData);
            res.status(200).json({ message: 'Schedule fetched and stored successfully.' });
        } catch (error) {
            res.status(500).json({ message: 'Error fetching schedule', error });
        }
    }

    async getScheduleById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const schedule = await Schedule.getScheduleById(id);
            if (schedule) {
                res.status(200).json(schedule);
            } else {
                res.status(404).json({ message: 'Schedule not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving schedule', error });
        }
    }
}

export default new ScheduleController();