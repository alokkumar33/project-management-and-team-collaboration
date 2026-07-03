import express from 'express';
import { verifyToken, adminOnly } from '../utils/verifyUser.js';
import { createTask, getTasks, getTaskById } from '../controller/task.controller.js';



const router = express.Router();

router.post("/create", verifyToken, adminOnly, createTask);

router.get("/", verifyToken, getTasks);

router.get("/:id", verifyToken, getTaskById);

export default router;