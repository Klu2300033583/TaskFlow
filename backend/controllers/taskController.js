
const mongoose = require("mongoose");
const Task = require("../models/Task");

// Handle validation and server errors
const handleError = (error, res, message) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    console.error(message, error);

    return res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again."
    });
};


// Create a new task
exports.createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            priority,
            dueDate,
            status
        } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description: description || "",
            status: status || "Pending",
            priority: priority || "Medium",
            dueDate: dueDate || null,
            user: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
        return handleError(error, res, "Task creation error:");
    }
};


// Get all tasks belonging to the logged-in user
exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {
        return handleError(error, res, "Fetch tasks error:");
    }
};


// Update an existing task
exports.updateTask = async (req, res) => {
    try {
        const taskId = req.params.id;

        if (!mongoose.isValidObjectId(taskId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        // Only allow these fields to be updated
        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        if (updates.title !== undefined) {
            if (
                typeof updates.title !== "string" ||
                !updates.title.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Task title cannot be empty"
                });
            }

            updates.title = updates.title.trim();
        }

        if (updates.description !== undefined) {
            if (typeof updates.description !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Description must be text"
                });
            }

            updates.description = updates.description.trim();
        }

        if (updates.dueDate === "") {
            updates.dueDate = null;
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: taskId,
                user: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        return handleError(error, res, "Task update error:");
    }
};


// Delete an existing task
exports.deleteTask = async (req, res) => {
    try {
        const taskId = req.params.id;

        if (!mongoose.isValidObjectId(taskId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOneAndDelete({
            _id: taskId,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        return handleError(error, res, "Task deletion error:");
    }
};
