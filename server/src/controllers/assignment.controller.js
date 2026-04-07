import Assignment from '../models/Assignment.js';

export const createAssignment = async (req, res) => {
    try {
        const { title, question } = req.body;

        if (!title || !question) {
            return res.status(400).json({ error: "Title and question are required" });
        }

        const assignment = new Assignment({ title, question });
        await assignment.save();

        return res.status(201).json({ message: "Assignment created", assignment });
    } catch (error) {
        console.error("Error creating assignment:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find().sort({ createdAt: -1 });
        return res.status(200).json(assignments);
    } catch (error) {
        console.error("Error fetching assignments:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) {
            return res.status(404).json({ error: "Assignment not found" });
        }
        return res.status(200).json(assignment);
    } catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
};
