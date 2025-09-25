import { Router, Request, Response } from "express"
import { users } from "../models/users";
import { validateUserCreation } from "../middleware/validation";

export const getUserbyId = (req: Request, res: Response) =>{
    const userId = req.params.id;
    const user = users.find(u => u.id === userId);
    if (user) {
        return res.json(user);
    } else {
        return res.status(404).send('User not found');
    }};