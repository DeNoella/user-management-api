import { Request, Response, NextFunction } from 'express';
import { users } from "../models/users";
import { z } from 'zod';

const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};


export const validateUserCreation = (req: Request, res: Response, next: NextFunction) => {
    const { fullname, email, phoneNumber, age, physicalAddress } = req.body;

    
    if (!fullname || !email || !phoneNumber || !age || !physicalAddress) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    
    if (!validateEmail(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }

    
    const emailExists = users.some(user => user.email === email);
    const phoneExists = users.some(user => user.phoneNumber === phoneNumber);

    if (emailExists) {
        return res.status(400).json({ error: 'Email already exists' });
    }
    if (phoneExists) {
        return res.status(400).json({ error: 'Phone number already exists' });
    }

    next(); 
};