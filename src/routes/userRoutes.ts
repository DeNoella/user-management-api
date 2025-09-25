import { Router, Request, Response } from "express"
import { users } from "../models/users";
import { validateUserCreation } from "../middleware/validation";
import { v4 as uuidv4 } from 'uuid';
import { getUsers } from "../controllers/getUsers";
import { getUserbyId } from "../controllers/getUserbyId";
import { createUser } from "../controllers/createUser";
import { updateUser } from "../controllers/updateUser";
import { deleteUser } from "../controllers/deleteUser";

const id = uuidv4();
console.log(id);
const router = Router()

router.get('/', (req: Request, res: any) => {
    console.log({
        method: req.method,
        url: req.url,
        headers: req.headers,
    });
    res.json({ message: 'Hello World!' });
});

router.get('/api/users', getUsers);

router.get('/api/users/:id', getUserbyId);

router.post('/api/users', validateUserCreation, createUser);

router.put('/api/users/:id', updateUser);

router.delete('/api/users/:id', deleteUser);


export default router