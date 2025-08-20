const express = require('express');
const app = express();
const userRoutes=require('./routes/userRoute');
const taskRoutes=require('./routes/taskRoute');
const cors = require('cors');


require('dotenv').config();
app.use(cors());

// Middleware
app.use(express.json());

// Use routes
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

module.exports = app;