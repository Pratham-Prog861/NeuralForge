import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
    assignmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assignment',
        required: true
    },
    answer: {
        type: String,
        required: true
    },
    score: {
        type: Number,
        default: null
    },
    feedback: {
        type: String,
        default: null
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending'
    }
}, { timestamps: true });

const Submission = mongoose.model('Submission', submissionSchema);
export default Submission;
