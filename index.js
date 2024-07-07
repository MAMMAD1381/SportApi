const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./src/utils/connectDB');
const errorHandler = require('./src/middlewares/errorHandler');

// routes
const authRoutes = require('./src/routes/authRoutes')
const userRoutes = require('./src/routes/userRoutes')
const categoryRoutes = require('./src/routes/categoryRoutes')
const postRoutes = require('./src/routes/postRoutes')
const commentRoutes = require('./src/routes/commentRoutes')

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// MongoDB connection
connectDB()

app.use('/auth', authRoutes)
app.use('/user', userRoutes)
app.use('/category', categoryRoutes)
app.use('/post', postRoutes)
app.use('/comment', commentRoutes)

// Simple route to check if the server is running
app.get('/', (req, res) => {
    res.send('Server is running');
});

app.use(errorHandler)

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
