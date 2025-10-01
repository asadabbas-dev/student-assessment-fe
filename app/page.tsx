"use client";

import axios from "axios";
import {
  BarChart3,
  Brain,
  CheckCircle,
  Clock,
  FileCheck,
  Loader2,
  XCircle,
  Settings,
} from "lucide-react";
import { useEffect, useState } from "react";

interface FormData {
  name: string;
  email: string;
  question1: string;
  question2: string;
  question3: string;
}

interface AssessmentResponse {
  summary: string;
  report: string;
  success: boolean;
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    question1: "",
    question2: "",
    question3: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResponse | null>(null);
  const [error, setError] = useState("");
  const [backendStatus, setBackendStatus] = useState<string>("checking");

  const questions = [
    "What motivates you most in your professional life?",
    "How do you prefer to approach problem-solving?",
    "What type of work environment helps you perform best?",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAnswerChange = (questionKey: string, value: string) => {
    setFormData((prev) => ({ ...prev, [questionKey]: value }));
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.question1 ||
      !formData.question2 ||
      !formData.question3
    ) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setBackendStatus("checking"); // Show processing state

    try {
      const response = await axios.post<AssessmentResponse>(
        "http://localhost:8001/submit-assessment",
        formData
      );
      setResult(response.data);
      setBackendStatus("connected"); // Reset to connected after success
    } catch (err: any) {
      setBackendStatus("disconnected"); // Show error state
      if (err.response?.status === 400) {
        setError(
          err.response.data.detail || "Please check your input and try again."
        );
      } else if (err.response?.status >= 500) {
        setError("Server error. Please try again in a moment.");
      } else {
        setError(
          "Failed to submit assessment. Please check your connection and try again."
        );
      }
      console.error("Assessment submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      question1: "",
      question2: "",
      question3: "",
    });
    setResult(null);
    setError("");
  };

  // Check backend connection on component mount
  useEffect(() => {
    const checkBackendConnection = async () => {
      try {
        const response = await axios.get("http://localhost:8001/health");
        setBackendStatus("connected");
        console.log("✅ Backend connected:", response.data);
      } catch (error) {
        setBackendStatus("disconnected");
        console.error("❌ Backend connection failed:", error);
      }
    };

    checkBackendConnection();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <Loader2 className="spinner-icon" size={48} />
          <h2 className="loading-title">Processing Your Assessment</h2>
          <p className="loading-text">
            Our AI is analyzing your responses and generating your personalized
            professional report...
          </p>
          <div className="loading-steps">
            <div className="loading-step">
              <BarChart3 size={16} className="step-icon" />
              Analyzing your responses
            </div>
            <div className="loading-step">
              <Brain size={16} className="step-icon animate-pulse" />
              Generating insights with GPT-4o-mini
            </div>
            <div className="loading-step">
              <FileCheck size={16} className="step-icon" />
              Creating your personalized report
            </div>
          </div>
          <p className="loading-note">This usually takes 10-15 seconds</p>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="container">
        <div className="result-container">
          <div className="success-icon">
            <CheckCircle size={64} className="text-green-500" />
          </div>
          <h1 className="result-title">Assessment Complete!</h1>
          <p className="result-summary">{result.summary}</p>

          <div className="report-container">
            <h2 className="report-title">Your Personalized Report</h2>
            <div className="report-content">{result.report}</div>
          </div>

          <div className="email-notification">
            <p className="email-text">
              Email Sent! A copy of your personalized report has been sent to
              your email address.
            </p>
          </div>

          <button className="secondary-btn" onClick={resetForm}>
            Take Another Assessment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Navigation Header */}
      <div className="nav-header">
        <div className="nav-content">
          <h1 className="nav-title">Assessment Platform</h1>
          <a href="/dashboard" className="nav-link">
            <Settings size={20} />
            Dashboard
          </a>
        </div>
      </div>

      <div className="container">
        <div className="form-container">
          <h1 className="form-title">Professional Assessment</h1>
          <p className="form-subtitle">
            Complete this brief assessment to receive your personalized
            professional report
          </p>

          {/* Backend Status Indicator */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "20px",
              padding: "8px",
              borderRadius: "6px",
              backgroundColor:
                backendStatus === "connected"
                  ? "#d1fae5"
                  : backendStatus === "disconnected"
                  ? "#fee2e2"
                  : "#f3f4f6",
              color:
                backendStatus === "connected"
                  ? "#065f46"
                  : backendStatus === "disconnected"
                  ? "#991b1b"
                  : "#374151",
            }}
          >
            {backendStatus === "connected" && (
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <CheckCircle size={20} />
                Backend Connected - Ready to generate reports!
              </div>
            )}
            {backendStatus === "disconnected" && (
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <XCircle size={20} />
                Backend Disconnected - Please start the backend server
              </div>
            )}
            {backendStatus === "checking" && (
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Clock size={20} />
                Checking backend connection...
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="form-input"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="form-input"
                placeholder="Enter your email address"
                required
              />
            </div>

            {questions.map((question, index) => {
              const questionKey = `question${index + 1}` as keyof FormData;
              return (
                <div key={index} className="question-container">
                  <label className="question-text">
                    {index + 1}. {question} *
                  </label>
                  <textarea
                    value={formData[questionKey] as string}
                    onChange={(e) =>
                      handleAnswerChange(questionKey, e.target.value)
                    }
                    className="form-textarea"
                    placeholder="Please provide a detailed answer..."
                    required
                  />
                </div>
              );
            })}

            {error && (
              <div className="error-message">
                <p>{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    justifyContent: "center",
                  }}
                >
                  <Loader2 size={20} className="spinner-icon" />
                  Processing...
                </div>
              ) : (
                "Submit Assessment"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
