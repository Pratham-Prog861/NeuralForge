import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Sparkles, Terminal } from "lucide-react";
import CreateAssignment from "./pages/CreateAssignment";
import SubmitAssignment from "./pages/SubmitAssignment";
import ResultPage from "./pages/ResultPage";

function App() {
  return (
    <BrowserRouter>
      {/* Dynamic Animated Background Mesh */}
      <div className="background-mesh"></div>

      <nav className="navbar">
        <Link to="/" className="logo">
          <Terminal size={26} className="logo-icon" />
          NeuralForge
        </Link>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link to="/" className="btn btn-ghost">
            <Sparkles size={18} /> Teacher Portal
          </Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<CreateAssignment />} />
          <Route path="/submit/:assignmentId" element={<SubmitAssignment />} />
          <Route path="/result/:submissionId" element={<ResultPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
