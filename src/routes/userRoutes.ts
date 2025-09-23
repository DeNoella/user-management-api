import { Router, Request, Response } from "express"
import { users } from "../models/users";
import { validateUserCreation } from "../middleware/validation";
const router = Router()

router.get('/', (req: Request, res: any) => {
    console.log({
        method: req.method,
        url: req.url,
        headers: req.headers,
    });
    res.json({ message: 'Hello World!' });
});

router.get('/api/users', (req: Request, res: any) => {
    res.json({ users });
});

router.get('/api/users/:id', (req: Request, res: Response) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        res.json(user);
    } else {
        res.status(404).send('User not found');
    }
});

router.post('/api/users', validateUserCreation, (req: Request, res: Response) => {
    const { id, fullname, email, phoneNumber, age, physicalAddress } = req.body;

    const newUser = {
        id, // Use the provided ID
        fullname,
        email,
        phoneNumber,
        age,
        physicalAddress,
    };

    users.push(newUser); // Add the new user to the array
    res.status(201).json(newUser); // Respond with the created user
});

router.put('/api/users/:id', (req: Request, res: Response) => {
    const userId = parseInt(req.params.id, 10); // Get the ID from the URL
    const { fullname, email, phoneNumber, age, physicalAddress } = req.body;

    // Find the user by ID
    const userIndex = users.findIndex(user => user.id === userId);

    // If user not found, respond with 404
    if (userIndex === -1) {
        res.status(404).json({ error: 'User not found' });
        return;
    }

    // Update the user details
    const updatedUser = {
        id: userId, // Keep the same ID
        fullname: fullname || users[userIndex].fullname,
        email: email || users[userIndex].email,
        phoneNumber: phoneNumber || users[userIndex].phoneNumber,
        age: age || users[userIndex].age,
        physicalAddress: physicalAddress || users[userIndex].physicalAddress,
    };

    users[userIndex] = updatedUser; // Update the user in the array
    res.status(200).json(updatedUser); // Respond with the updated user
});

router.delete('/api/users/:id', (req: Request, res: Response) => {
    const userId = parseInt(req.params.id, 10); // Get the ID from the URL

    // Find the index of the user by ID
    const userIndex = users.findIndex(user => user.id === userId);

    // If user not found, respond with 404
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }

    // Remove the user from the array
    users.splice(userIndex, 1); // Remove the user
    res.status(204).send(); // Respond with 204 No Content
});


export default router