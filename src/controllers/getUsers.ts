import { Router, Request, Response } from "express"
import { users } from "../models/users";
import { validateUserCreation } from "../middleware/validation";

export const getUsers = (req: Request, res: Response) =>{
    return res.json({
        count: users.length,
        users
    })};