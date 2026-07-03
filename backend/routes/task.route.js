import express from 'express';
import { verifyToken, adminOnly } from '../utils/verifyUser.js';
import { createTask } from '../controller/task.controller.js';
import { getTasks } from '../controller/task.controller.js';

const router = express.Router();

router.post("/create", verifyToken, adminOnly, createTask);

router.get("/", verifyToken, getTasks);

export default router;