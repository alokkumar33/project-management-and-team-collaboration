import express from 'express';
import { verifyToken, adminOnly } from '../utils/verifyUser.js';
import { createTask, getTasks, getTaskById, updateTask } from '../controller/task.controller.js';



const router = express.Router();

router.post("/create", verifyToken, adminOnly, createTask);

router.get("/", verifyToken, getTasks);

router.get("/:id", verifyToken, getTaskById);

router.put("/:id", verifyToken, updateTask);

export default router;