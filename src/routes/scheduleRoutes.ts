import { Router } from 'express';
import ScheduleController from '../controllers/scheduleController';

const router = Router();
const scheduleController = new ScheduleController();

export default function setScheduleRoutes(app: Router) {
    app.get('/api/schedule', scheduleController.fetchSchedule.bind(scheduleController));
    app.get('/api/schedule/:id', scheduleController.getScheduleById.bind(scheduleController));
}