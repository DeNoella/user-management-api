import { Router, Request, Response } from "express"
import { users } from "../models/users";
import { validateUserCreation } from "../middleware/validation";
import { v4 as uuidv4 } from 'uuid';

export const createUser = (req: Request, res: Response) => {
    const { fullname, email, phoneNumber, age, physicalAddress } = req.body;

    const newUser = {
        id: uuidv4(),
        fullname,
        email,
        phoneNumber,
        age,
        physicalAddress,
    };

    users.push(newUser);
    return res.status(201).json(newUser);
};