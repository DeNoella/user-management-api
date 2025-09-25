import { Router, Request, Response } from "express"
import { users } from "../models/users";
import { validateUserCreation } from "../middleware/validation";
import { v4 as uuidv4 } from 'uuid';

export const updateUser = (req: Request, res: Response) => {
    const userId = req.params.id;
    const { fullname, email, phoneNumber, age, physicalAddress } = req.body;

    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }

    const updatedUser = {
        id: userId,
        fullname: fullname || users[userIndex].fullname,
        email: email || users[userIndex].email,
        phoneNumber: phoneNumber || users[userIndex].phoneNumber,
        age: age || users[userIndex].age,
        physicalAddress: physicalAddress || users[userIndex].physicalAddress,
    };

    users[userIndex] = updatedUser;
    return res.status(200).json({
        message: 'User updated successfully',
        data: updatedUser
    });
};