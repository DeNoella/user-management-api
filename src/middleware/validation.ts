import { Request, Response, NextFunction } from 'express';
import { users } from "../models/users";


// Function to validate email format
const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Middleware to validate user creation
export const validateUserCreation = (req: Request, res: Response, next: NextFunction) => {
    const { id, fullname, email, phoneNumber, age, physicalAddress } = req.body;

    // Validate required fields
    if (!id || !fullname || !email || !phoneNumber || !age || !physicalAddress) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // Validate email format
    if (!validateEmail(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }

    // Check for unique email and phone number
    const emailExists = users.some(user => user.email === email);
    const phoneExists = users.some(user => user.phoneNumber === phoneNumber);

    if (emailExists) {
        return res.status(400).json({ error: 'Email already exists' });
    }
    if (phoneExists) {
        return res.status(400).json({ error: 'Phone number already exists' });
    }

    next(); // Proceed to the next middleware/route handler
};