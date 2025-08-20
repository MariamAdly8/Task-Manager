const express = require('express');
const router = express.Router();
const taskController=require('../controllers/taskController')
const { authMiddleware } = require('../middleware/authMiddleware');

router.use(authMiddleware); // Apply auth middleware to all routes below

router.get('/',taskController.getAllTasks)
router.get('/:id', taskController.getTaskById)
router.post('/', taskController.createTask);
router.patch('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;