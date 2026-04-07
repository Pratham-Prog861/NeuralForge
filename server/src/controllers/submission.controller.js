import Submission from '../models/Submission.js';
import Assignment from '../models/Assignment.js';
import { publishToEvaluationQueue } from '../queue/producer.js';

export const submitAssignment = async (req, res) => {
    try {
        const { assignmentId, answer } = req.body;

        if (!assignmentId || !answer) {
            return res.status(400).json({ error: "Assignment ID and answer are required" });
        }

        // Validate assignment exists
        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) {
            return res.status(404).json({ error: "Assignment not found" });
        }

        // Create submission with status 'pending'
        const submission = new Submission({
            assignmentId,
            answer,
            status: 'pending'
        });
        await submission.save();

        // Push to queue
        const queuePayload = {
            submissionId: submission._id,
            question: assignment.question,
            answer: submission.answer
        };

        try {
            await publishToEvaluationQueue(queuePayload);
        } catch (publishErr) {
            console.error("Failed to enqueue submission:", publishErr);
            // Even if queue fails, we saved the pending submission, but we might want to mark it failed.
            submission.status = 'failed';
            await submission.save();
            return res.status(500).json({ error: "Failed to process submission due to queue error" });
        }

        return res.status(201).json({
            message: "Submission received and queued for evaluation",
            submission
        });

    } catch (error) {
        console.error("Error submitting assignment:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getSubmissionById = async (req, res) => {
    try {
        const submission = await Submission.findById(req.params.id).populate('assignmentId', 'title question');
        if (!submission) {
            return res.status(404).json({ error: "Submission not found" });
        }
        return res.status(200).json(submission);
    } catch (error) {
        console.error("Error fetching submission:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getSubmissionsForAssignment = async (req, res) => {
    try {
        const submissions = await Submission.find({ assignmentId: req.params.assignmentId }).sort({ createdAt: -1 });
        return res.status(200).json(submissions);
    } catch (error) {
        console.error("Error fetching submissions:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};
