import { Request, Response } from 'express';
import { User } from '../models/user';

export class UserController {
    async getUserProfile(req: Request, res: Response) {
        const userId = req.params.id;
        try {
            const userProfile = await User.findById(userId);
            if (!userProfile) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json(userProfile);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving user profile', error });
        }
    }

    async updateUserProfile(req: Request, res: Response) {
        const userId = req.params.id;
        const updatedData = req.body;
        try {
            const updatedUser = await User.update(userId, updatedData);
            if (!updatedUser) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json(updatedUser);
        } catch (error) {
            res.status(500).json({ message: 'Error updating user profile', error });
        }
    }
}