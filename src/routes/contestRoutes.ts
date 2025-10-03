import { Router } from 'express';
import ContestController from '../controllers/contestController';

const router = Router();
const contestController = new ContestController();

export default function setContestRoutes(app: Router) {
    app.post('/contests', contestController.createContest.bind(contestController));
    app.get('/contests/:id', contestController.getContestDetails.bind(contestController));
}