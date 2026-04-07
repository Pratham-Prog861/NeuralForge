import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';
import { connectRabbitMQ } from './src/config/rabbitmq.js';

import assignmentRoutes from './src/routes/assignment.routes.js';
import submissionRoutes from './src/routes/submission.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/assignments', assignmentRoutes);
app.use('/api/submissions', submissionRoutes);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

const startServer = async () => {
    try {
        await connectDB();
        await connectRabbitMQ();

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
