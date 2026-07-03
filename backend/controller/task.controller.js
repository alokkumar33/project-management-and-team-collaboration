import { errorHandler } from "../utils/error.js";
import Task from "../models/task.model.js";
import User from "../models/user.model.js";

// Create Task
export const createTask = async (req, res, next) => {
    try {
        const {
            title,
            description,
            priority,
            dueDate,
            assignedTo,
            attachments,
            todoChecklist,
        } = req.body;

        if (!Array.isArray(assignedTo)) {
            return next(
                errorHandler(400, "assignedTo must be an array of user IDs")
            );
        }

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            assignedTo,
            attachments,
            todoChecklist,
            createdBy: req.user.id,
        });

        res.status(201).json({
            message: "Task created successfully",
            task,
        });
    } catch (error) {
        next(error);
    }
};

// Get All Tasks
export const getTasks = async (req, res, next) => {
    try {
        const { status } = req.query;

        let filter = {};

        if (status) {
            filter.status = status;
        }

        // User filter
        const userFilter =
            req.user.role === "admin"
                ? {}
                : { assignedTo: req.user.id };

        // Fetch tasks
        let tasks = await Task.find({
            ...filter,
            ...userFilter,
        })
            .populate("createdBy", "name email profileImageUrl")
            .populate("assignedTo", "name email profileImageUrl");

        // Add completedCount
        tasks = tasks.map((task) => {
            const completedCount = task.todoChecklist.filter(
                (item) => item.completed
            ).length;

            return {
                ...task._doc,
                completedCount,
            };
        });

        // Status summary
        const allTasks = await Task.countDocuments({
            ...userFilter,
        });

        const pendingTasks = await Task.countDocuments({
            ...filter,
            ...userFilter,
            status: "Pending",
        });

        const inProgressTasks = await Task.countDocuments({
            ...filter,
            ...userFilter,
            status: "In Progress",
        });

        const completedTasks = await Task.countDocuments({
            ...filter,
            ...userFilter,
            status: "Completed",
        });

        res.status(200).json({
            tasks,
            statusSummary: {
                all: allTasks,
                pending: pendingTasks,
                inProgress: inProgressTasks,
                completed: completedTasks,
            },
        });
    } catch (error) {
        next(error);
    }
};

export const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate("assignedTo", "name email profileImageUrl");

        if (!task) {
            return next(errorHandler(404, "Task not found"));
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};