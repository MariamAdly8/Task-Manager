const Task=require('../models/taskModel');

exports.getAllTasks= async (req,res)=>{
    try{
        const userId = req.user._id;
        const tasks=await Task.find({ userId: userId });
        res.json({
            message: `Found ${tasks.length} tasks(s)`,
            tasks: tasks
        })
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createTask=async(req,res)=>{
    try {
        const {title,description}=req.body;
        const userId = req.user._id;
        const task=new Task({
            title,
            description,
            userId
        });
        const newTask = await task.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getTaskById = async (req, res) => {
    try {
        const userId = req.user._id;
        const taskId = req.params.id;

        const task = await Task.findOne({ _id: taskId, userId });

        if (!task) {
            return res.status(404).json({ message: 'Task not found or not authorized' });
        }

        res.json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const { title, description, completed } = req.body;
        const userId = req.user._id;
        const taskId = req.params.id;

        const updates = {};
        if (title !== undefined) updates.title = title;
        if (description !== undefined) updates.description = description;
        if (completed !== undefined) updates.completed = completed;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: 'No valid fields to update' });
        }

        const task = await Task.findOneAndUpdate(
            { _id: taskId, userId },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ message: 'Task not found or not authorized' });
        }

        res.json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const userId = req.user._id;
        const taskId = req.params.id;

        const task = await Task.findOneAndDelete({ _id: taskId, userId });

        if (!task) {
            return res.status(404).json({ message: 'Task not found or not authorized' });
        }

        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
