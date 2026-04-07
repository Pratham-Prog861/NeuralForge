import { getChannel } from '../config/rabbitmq.js';
import Submission from '../models/Submission.js';
import { evaluateAnswer } from '../services/ai.service.js';

export const startWorker = async () => {
    const channel = getChannel();
    if (!channel) {
        console.error("RabbitMQ Channel not found. Cannot start worker.");
        return;
    }

    const queue = 'evaluation_queue';

    // Only process 1 message at a time
    channel.prefetch(1);

    console.log(`👷 Worker started, listening to queue: ${queue}`);

    channel.consume(queue, async (msg) => {
        if (msg !== null) {
            let data;
            try {
                data = JSON.parse(msg.content.toString());
                console.log(`📥 Received submission to process: ${data.submissionId}`);

                // 1. Evaluate via AI
                const aiResult = await evaluateAnswer(data.question, data.answer);

                // 2. Save result to DB
                await Submission.findByIdAndUpdate(data.submissionId, {
                    score: aiResult.score,
                    feedback: aiResult.feedback,
                    status: 'completed'
                });

                console.log(`✅ Evaluation complete for ${data.submissionId} (Score: ${aiResult.score})`);

                // 3. Ack message
                channel.ack(msg);

            } catch (error) {
                console.error(`❌ Error processing submission ${data?.submissionId}:`, error);

                // If it's an AI error, update status to failed.
                if (data?.submissionId) {
                    await Submission.findByIdAndUpdate(data.submissionId, {
                        status: 'failed',
                        feedback: "AI Evaluation Failed."
                    });
                }

                // We still ACK the message so it doesn't get stuck in a crash-loop since it's an unrecoverable failure.
                // In a production system, we would Nack to a Dead Letter Queue.
                channel.ack(msg);
            }
        }
    });
};
