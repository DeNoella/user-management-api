import { Router, Request, Response } from "express"
import { users } from "../models/users";

export const deleteUser = (req: Request, res: Response) => {
    const userId = req.params.id;

    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }

    users.splice(userIndex, 1);
    return res.status(204).json({
        message: 'User deleted successfully'
    });
};