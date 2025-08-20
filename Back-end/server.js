const app = require('./app');
const connectDb = require('./configs/DB');

// Connect to the database
connectDb();

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
