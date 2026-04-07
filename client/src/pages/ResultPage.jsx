import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../services/api";
import {
  Loader2,
  CheckCircle,
  XCircle,
  ArrowLeft,
  ScanSearch,
  Terminal,
} from "lucide-react";

export default function ResultPage() {
  const { submissionId } = useParams();
  const [submission, setSubmission] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let intervalId;

    const fetchResult = async () => {
      try {
        const data = await api.getSubmissionById(submissionId);
        setSubmission(data);

        // Stop polling if completed or failed
        if (data.status !== "pending") {
          clearInterval(intervalId);
        }
      } catch (err) {
        setError(err.message);
        clearInterval(intervalId);
      }
    };

    fetchResult();
    intervalId = setInterval(fetchResult, 3000); // Poll every 3 seconds

    return () => clearInterval(intervalId);
  }, [submissionId]);

  if (error)
    return <div className="text-center mt-4 text-error card">{error}</div>;
  if (!submission)
    return (
      <div className="text-center mt-4">
        <Loader2
          className="animate-spin"
          size={40}
          style={{ color: "var(--accent)" }}
        />
      </div>
    );

  const isPending = submission.status === "pending";
  const isFailed = submission.status === "failed";

  // Score coloring
  let scoreColor = "var(--text-primary)";
  let scoreGlow = "transparent";
  if (submission.score >= 80) {
    scoreColor = "var(--success)";
    scoreGlow = "rgba(16, 185, 129, 0.4)";
  } else if (submission.score < 50) {
    scoreColor = "var(--error)";
    scoreGlow = "rgba(239, 68, 68, 0.4)";
  } else {
    scoreColor = "#f59e0b"; // amber/orange
    scoreGlow = "rgba(245, 158, 11, 0.4)";
  }

  return (
    <div
      className="card animate-in"
      style={{
        maxWidth: "680px",
        margin: "0 auto",
        textAlign: "center",
        padding: "4rem 3rem",
      }}
    >
      {isPending ? (
        <div style={{ padding: "3rem 0" }} className="animate-in">
          <div
            style={{
              position: "relative",
              width: "80px",
              height: "80px",
              margin: "0 auto 2.5rem",
            }}
          >
            <ScanSearch
              size={80}
              style={{
                color: "var(--accent-cyan)",
                filter: "drop-shadow(0 0 15px rgba(6, 182, 212, 0.5))",
              }}
            />
            {/* Scanning line animation */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "var(--accent-cyan)",
                boxShadow:
                  "0 0 10px var(--accent-cyan), 0 0 20px var(--accent-cyan)",
                animation: "scanning 2s linear infinite",
              }}
            ></div>
          </div>
          <h2 className="font-heading" style={{ fontSize: "2rem" }}>
            Evaluating Parameters
          </h2>
          <p
            className="text-muted mt-4"
            style={{ fontSize: "1.1rem", maxWidth: "400px", margin: "0 auto" }}
          >
            The AI engine is synthesizing your sequence. Matrix processing
            usually requires 3-5 seconds.
          </p>
        </div>
      ) : isFailed ? (
        <div className="animate-in">
          <XCircle
            size={72}
            style={{
              margin: "0 auto",
              color: "var(--error)",
              marginBottom: "1.5rem",
              filter: "drop-shadow(0 0 20px rgba(239, 68, 68, 0.6))",
            }}
          />
          <h2>Evaluation Matrix Failed</h2>
          <p className="text-muted mt-4" style={{ fontSize: "1.1rem" }}>
            An anomaly occurred during evaluation. Please re-initiate
            transmission.
          </p>
        </div>
      ) : (
        <div className="animate-in">
          <CheckCircle
            size={64}
            style={{
              margin: "0 auto",
              color: scoreColor,
              marginBottom: "1.5rem",
              filter: `drop-shadow(0 0 20px ${scoreGlow})`,
            }}
          />

          <div
            style={{
              margin: "3rem 0",
              background: "rgba(0, 0, 0, 0.6)",
              padding: "3rem",
              borderRadius: "24px",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: `inset 0 0 40px ${scoreGlow}`,
              position: "relative",
            }}
            className="animate-in delay-1"
          >
            <div
              className="font-heading"
              style={{
                fontSize: "1.1rem",
                color: "var(--text-secondary)",
                marginBottom: "1rem",
                textTransform: "uppercase",
                letterSpacing: "4px",
                fontWeight: "700",
              }}
            >
              System Rating Matrix
            </div>
            <div
              style={{
                fontSize: "7rem",
                fontWeight: "800",
                color: scoreColor,
                lineHeight: "1",
                fontFamily: "var(--font-heading)",
                textShadow: `0 0 40px ${scoreGlow}`,
              }}
            >
              {submission.score}
            </div>
            <div
              style={{
                fontSize: "1.5rem",
                color: "rgba(255,255,255,0.3)",
                marginTop: "0.5rem",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
              }}
            >
              / 100
            </div>
          </div>

          <div
            className="animate-in delay-2"
            style={{
              textAlign: "left",
              background: "rgba(15, 15, 15, 0.8)",
              padding: "2rem",
              borderRadius: "16px",
              borderLeft: `4px solid ${scoreColor}`,
              borderTop: "1px solid rgba(255,255,255,0.05)",
              borderRight: "1px solid rgba(255,255,255,0.05)",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <h4
              style={{
                marginBottom: "1.25rem",
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "1rem",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              <Terminal size={16} style={{ color: scoreColor }} /> AI Diagnostic
              Feedback
            </h4>
            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.8",
                color: "#f1f5f9",
                whiteSpace: "pre-line",
              }}
            >
              {submission.feedback}
            </p>
          </div>
        </div>
      )}

      {submission.assignmentId && (
        <div style={{ marginTop: "3rem" }} className="animate-in delay-3">
          <Link
            to={`/submit/${submission.assignmentId._id}`}
            className="btn btn-ghost"
            style={{
              padding: "1rem 2rem",
              borderRadius: "30px",
            }}
          >
            <ArrowLeft size={18} /> Re-Initialize Protocol
          </Link>
        </div>
      )}
    </div>
  );
}
