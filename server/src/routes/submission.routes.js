import express from 'express';
import { submitAssignment, getSubmissionById, getSubmissionsForAssignment } from '../controllers/submission.controller.js';

const router = express.Router();

router.post('/', submitAssignment);
router.get('/:id', getSubmissionById);
router.get('/assignment/:assignmentId', getSubmissionsForAssignment);

export default router;
