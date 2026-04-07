import connectDB from './src/config/db.js';
import { connectRabbitMQ } from './src/config/rabbitmq.js';
import { startWorker } from './src/workers/evaluation.worker.js';

const init = async () => {
    console.log("Starting Worker Process...");
    await connectDB();
    await connectRabbitMQ();
    await startWorker();
};

init().catch(err => {
    console.error("Worker process failed to start:", err);
});
