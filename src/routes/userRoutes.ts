import { Router } from 'express';
import UserController from '../controllers/userController';

const router = Router();
const userController = new UserController();

export default function setUserRoutes(app) {
    app.use('/api/users', router);
    
    router.get('/:id', userController.getUserProfile.bind(userController));
    router.put('/:id', userController.updateUserProfile.bind(userController));
}