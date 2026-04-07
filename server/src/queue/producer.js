import { getChannel } from '../config/rabbitmq.js';

export const publishToEvaluationQueue = async (data) => {
    const channel = getChannel();
    if (!channel) {
        throw new Error("RabbitMQ Channel is not established yet.");
    }

    try {
        const queue = 'evaluation_queue';
        const msgBuffer = Buffer.from(JSON.stringify(data));

        // Persistent messages to survive RabbitMQ restarts
        const success = channel.sendToQueue(queue, msgBuffer, { persistent: true });
        if (success) {
            console.log(`📨 Message published for submission: ${data.submissionId}`);
        } else {
            console.error(`Failed to publish message for: ${data.submissionId}`);
        }
        return success;
    } catch (error) {
        console.error('Error publishing to queue:', error);
        throw error;
    }
};
