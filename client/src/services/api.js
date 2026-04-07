const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
    // Assignments
    createAssignment: async (data) => {
        const res = await fetch(`${API_BASE_URL}/assignments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error("Failed to create assignment");
        return res.json();
    },
    getAssignments: async () => {
        const res = await fetch(`${API_BASE_URL}/assignments`);
        if (!res.ok) throw new Error("Failed to load assignments");
        return res.json();
    },
    getAssignmentById: async (id) => {
        const res = await fetch(`${API_BASE_URL}/assignments/${id}`);
        if (!res.ok) throw new Error("Failed to load assignment");
        return res.json();
    },

    // Submissions
    submitAssignment: async (data) => {
        const res = await fetch(`${API_BASE_URL}/submissions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error("Failed to submit assignment");
        return res.json();
    },
    getSubmissionById: async (id) => {
        const res = await fetch(`${API_BASE_URL}/submissions/${id}`);
        if (!res.ok) throw new Error("Failed to load submission");
        return res.json();
    }
};
