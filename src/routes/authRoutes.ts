import { Router } from 'express';
import AuthController from '../controllers/authController';

const router = Router();
const authController = new AuthController();

export function setAuthRoutes(app: Router) {
    app.post('/signup', authController.createUser.bind(authController));
    app.post('/login', authController.loginUser.bind(authController));
}