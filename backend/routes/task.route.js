import express from 'express';
import { verifyToken, adminOnly } from '../utils/verifyUser.js';
import { createTask } from '../controller/task.controller.js';

const router = express.Router();

router.post("/create", verifyToken, adminOnly, createTask);


export default router;