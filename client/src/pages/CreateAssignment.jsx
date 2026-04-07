import React, { useState } from "react";
import { api } from "../services/api";
import {
  PlusCircle,
  Loader2,
  Link as LinkIcon,
  Copy,
  Sparkles,
  Wand2,
} from "lucide-react";

export default function CreateAssignment() {
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdId, setCreatedId] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.createAssignment({ title, question });
      setCreatedId(res.assignment._id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const shareLink = createdId
    ? `${window.location.origin}/submit/${createdId}`
    : "";

  return (
    <div className="card animate-in">
      <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
        <h2
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            justifyContent: "center",
          }}
        >
          <Wand2 size={32} className="logo-icon" /> Initialize Assignment
        </h2>
        <p
          className="text-muted mt-4"
          style={{
            fontSize: "1.1rem",
            maxWidth: "500px",
            margin: "1rem auto 0",
          }}
        >
          Define the parameters for your student's task. Our AI engine will run
          continuous evaluation on their submissions.
        </p>
      </div>

      {!createdId ? (
        <form onSubmit={handleSubmit} className="animate-in delay-1">
          <div className="form-group">
            <label>Assignment Designation</label>
            <input
              type="text"
              placeholder="e.g. Memory Management in Modern C++"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group" style={{ marginTop: "2rem" }}>
            <label>Evaluation Prompt</label>
            <textarea
              rows={6}
              placeholder="Explain the difference between unique_ptr and shared_ptr and provide real-world usage scenarios..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
            />
          </div>

          {error && (
            <div
              className="text-error"
              style={{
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
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "1rem",
              padding: "1.25rem",
              fontSize: "1.1rem",
            }}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> Synthesizing...
              </>
            ) : (
              <>
                <Sparkles size={20} /> Deploy Assignment Matrix
              </>
            )}
          </button>
        </form>
      ) : (
        <div
          style={{ textAlign: "center", padding: "2rem 0" }}
          className="animate-in"
        >
          <div
            style={{
              color: "var(--accent-cyan)",
              marginBottom: "1.5rem",
              fontSize: "4rem",
              filter: "drop-shadow(0 0 20px rgba(6, 182, 212, 0.4))",
            }}
          >
            ✦
          </div>
          <h3
            className="font-heading"
            style={{ fontSize: "1.8rem", color: "#fff", marginBottom: "1rem" }}
          >
            Deployment Successful
          </h3>
          <p className="text-muted mb-4" style={{ fontSize: "1.1rem" }}>
            The assignment matrix is active and ready for student connection.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              background: "rgba(0,0,0,0.4)",
              padding: "0.5rem 0.5rem 0.5rem 1.5rem",
              borderRadius: "12px",
              border: "1px solid rgba(6, 182, 212, 0.3)",
              boxShadow: "inset 0 2px 10px rgba(0,0,0,0.5)",
              margin: "2rem 0",
            }}
          >
            <LinkIcon size={20} className="text-muted" />
            <input
              type="text"
              readOnly
              value={shareLink}
              style={{
                border: "none",
                background: "transparent",
                padding: 0,
                boxShadow: "none",
                color: "var(--accent-cyan)",
              }}
            />
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: "0.75rem 1.5rem", borderRadius: "8px" }}
              onClick={() => {
                navigator.clipboard.writeText(shareLink);
                alert("Connection URL mapped to clipboard.");
              }}
            >
              <Copy size={18} /> Copy URL
            </button>
          </div>

          <button
            className="btn btn-ghost"
            onClick={() => {
              setCreatedId(null);
              setTitle("");
              setQuestion("");
            }}
            style={{ marginTop: "1rem" }}
          >
            <PlusCircle size={18} /> Intitialize New Matrix
          </button>
        </div>
      )}
    </div>
  );
}
