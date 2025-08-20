const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Public routes
router.post('/login', userController.login);
router.post('/signup', userController.signup);

router.use(authMiddleware); // Apply auth middleware to all routes below

router.patch('/update', userController.updateUser);
router.delete('/delete', userController.deleteUser);
router.get('/profile', userController.getUserProfile);
module.exports = router;