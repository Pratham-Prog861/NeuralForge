import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { Send, Loader2, Code2, Network } from "lucide-react";

export default function SubmitAssignment() {
  const { assignmentId } = useParams();
  const navigate = useNavigate();

  const [assignment, setAssignment] = useState(null);
  const [answer, setAnswer] = useState("");
  const [loadingData, setLoadingData] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getAssignmentById(assignmentId)
      .then(setAssignment)
      .catch((err) => setError(err.message))
      .finally(() => setLoadingData(false));
  }, [assignmentId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.submitAssignment({ assignmentId, answer });
      navigate(`/result/${res.submission._id}`);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (loadingData)
    return (
      <div className="text-center mt-4">
        <Loader2
          className="animate-spin"
          size={40}
          style={{ color: "var(--accent-cyan)" }}
        />
      </div>
    );
  if (error && !assignment)
    return (
      <div
        className="text-center mt-4 card"
        style={{ color: "var(--error)", borderLeft: "4px solid var(--error)" }}
      >
        {error}
      </div>
    );

  return (
    <div className="card animate-in">
      <div style={{ marginBottom: "2.5rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1rem",
          }}
        >
          <Network size={20} className="logo-icon" />
          <span
            style={{
              fontSize: "0.85rem",
              background: "rgba(6, 182, 212, 0.15)",
              color: "var(--accent-cyan)",
              padding: "0.25rem 0.75rem",
              borderRadius: "20px",
              textTransform: "uppercase",
              letterSpacing: "2px",
              fontFamily: "var(--font-heading)",
              fontWeight: "600",
              border: "1px solid rgba(6, 182, 212, 0.3)",
            }}
          >
            Active Task Matrix
          </span>
        </div>

        <h2 style={{ marginTop: "0.5rem", fontSize: "2.5rem" }}>
          {assignment.title}
        </h2>
        <div
          className="animate-in delay-1"
          style={{
            background: "rgba(0, 0, 0, 0.4)",
            padding: "2rem",
            borderRadius: "16px",
            borderLeft: "2px solid var(--accent)",
            marginTop: "1.5rem",
            lineHeight: "1.7",
            fontSize: "1.1rem",
            color: "#e2e8f0",
            boxShadow: "inset 0 2px 10px rgba(0,0,0,0.5)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Code2
            size={120}
            style={{
              position: "absolute",
              right: "-20px",
              bottom: "-20px",
              opacity: 0.05,
              color: "var(--accent)",
              pointerEvents: "none",
            }}
          />
          {assignment.question}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="animate-in delay-2">
        <div className="form-group">
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "0.5rem",
            }}
          >
            <span style={{ color: "var(--accent-cyan)" }}>&gt;</span> Input
            Evaluation Response
          </label>
          <textarea
            rows={12}
            placeholder="Initialize response synthesis here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            required
            style={{
              fontSize: "1.05rem",
              lineHeight: "1.6",
              fontFamily: "'JetBrains Mono', monospace, var(--font-body)",
              padding: "1.5rem",
              backgroundImage:
                "linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px)",
              backgroundSize: "100% 32px",
            }}
          />
        </div>

        {error && (
          <div
            style={{
              color: "var(--error)",
              marginBottom: "1.5rem",
              padding: "1rem",
              background: "rgba(239, 68, 68, 0.1)",
              borderRadius: "8px",
              borderLeft: "4px solid var(--error)",
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
          style={{
            width: "100%",
            padding: "1.25rem",
            fontSize: "1.1rem",
            marginTop: "1rem",
          }}
        >
          {submitting ? (
            <>
              <Loader2 className="animate-spin" /> Transmitting sequence...
            </>
          ) : (
            <>
              <Send size={20} /> Transmit for AI Evaluation
            </>
          )}
        </button>
      </form>
    </div>
  );
}
