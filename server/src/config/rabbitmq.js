import amqplib from 'amqplib';
import dotenv from 'dotenv';
dotenv.config();

let connection = null;
let channel = null;

const connectRabbitMQ = async () => {
    if (channel) return channel;
    try {
        const amqpUrl = process.env.RABBITMQ_URL || 'amqp://localhost';
        connection = await amqplib.connect(amqpUrl);
        channel = await connection.createChannel();
        console.log('✅ RabbitMQ connected');

        // Assert our evaluation queue
        const queue = 'evaluation_queue';
        await channel.assertQueue(queue, { durable: true });

        return channel;
    } catch (err) {
        console.error('❌ RabbitMQ connection error:', err);
        setTimeout(connectRabbitMQ, 5000); // Retry after 5s
    }
};

const getChannel = () => channel;

export { connectRabbitMQ, getChannel };
