"use client";

import React from "react";
import axios from "axios";
import {
  BarChart3,
  Users,
  Mail,
  CheckCircle,
  XCircle,
  TrendingUp,
  Calendar,
  RefreshCw,
  Eye,
  Clock,
  Home,
} from "lucide-react";
import { useEffect, useState } from "react";

interface DashboardStats {
  total_assessments: number;
  successful_assessments: number;
  failed_assessments: number;
  emails_sent_today: number;
  emails_sent_total: number;
  success_rate: number;
  daily_stats: Array<{
    date: string;
    total: number;
    successful: number;
    emails_sent: number;
  }>;
  weekly_stats: Array<{
    week: string;
    total: number;
    successful: number;
    emails_sent: number;
  }>;
  monthly_stats: Array<{
    month: string;
    total: number;
    successful: number;
    emails_sent: number;
  }>;
}

interface Assessment {
  id: number;
  name: string;
  email: string;
  success: boolean;
  email_sent: boolean;
  created_at: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [timeFilter, setTimeFilter] = useState<"daily" | "weekly" | "monthly">(
    "daily"
  );

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsResponse, assessmentsResponse] = await Promise.all([
        axios.get("http://localhost:8001/dashboard/stats"),
        axios.get("http://localhost:8001/dashboard/assessments"),
      ]);

      setStats(statsResponse.data);
      setAssessments(assessmentsResponse.data.assessments);
      setError("");
    } catch (error) {
      console.error("Dashboard data fetch failed:", error);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();

    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-state">
          <RefreshCw className="spinner-icon" size={32} />
          <h2>Loading Dashboard</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-state">
          <XCircle className="error-icon" size={32} />
          <h2>Error Loading Dashboard</h2>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="retry-button">
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const currentStats =
    timeFilter === "daily"
      ? stats.daily_stats
      : timeFilter === "weekly"
      ? stats.weekly_stats
      : stats.monthly_stats;

  return (
    <div>
      {/* Navigation Header */}
      <div className="nav-header">
        <div className="nav-content">
          <h1 className="nav-title">Assessment Platform</h1>
          <a href="/" className="nav-link">
            <Home size={20} />
            Assessment Form
          </a>
        </div>
      </div>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">
              <BarChart3 size={32} />
              Assessment Dashboard
            </h1>
            <button onClick={fetchDashboardData} className="refresh-button">
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon total">
              <Users size={24} />
            </div>
            <div className="metric-content">
              <h3 className="metric-value">{stats.total_assessments}</h3>
              <p className="metric-label">Total Assessments</p>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon success">
              <CheckCircle size={24} />
            </div>
            <div className="metric-content">
              <h3 className="metric-value">{stats.successful_assessments}</h3>
              <p className="metric-label">Successful</p>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon failed">
              <XCircle size={24} />
            </div>
            <div className="metric-content">
              <h3 className="metric-value">{stats.failed_assessments}</h3>
              <p className="metric-label">Failed</p>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon email">
              <Mail size={24} />
            </div>
            <div className="metric-content">
              <h3 className="metric-value">{stats.emails_sent_today}</h3>
              <p className="metric-label">Emails Sent Today</p>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon rate">
              <TrendingUp size={24} />
            </div>
            <div className="metric-content">
              <h3 className="metric-value">{stats.success_rate}%</h3>
              <p className="metric-label">Success Rate</p>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon total-email">
              <Mail size={24} />
            </div>
            <div className="metric-content">
              <h3 className="metric-value">{stats.emails_sent_total}</h3>
              <p className="metric-label">Total Emails Sent</p>
            </div>
          </div>
        </div>

        {/* Time Filter */}
        <div className="filter-section">
          <div className="filter-header">
            <Calendar size={20} />
            <h2>Time-based Statistics</h2>
          </div>
          <div className="filter-buttons">
            <button
              className={`filter-button ${
                timeFilter === "daily" ? "active" : ""
              }`}
              onClick={() => setTimeFilter("daily")}
            >
              Daily
            </button>
            <button
              className={`filter-button ${
                timeFilter === "weekly" ? "active" : ""
              }`}
              onClick={() => setTimeFilter("weekly")}
            >
              Weekly
            </button>
            <button
              className={`filter-button ${
                timeFilter === "monthly" ? "active" : ""
              }`}
              onClick={() => setTimeFilter("monthly")}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-section">
          <div className="chart-card">
            <h3 className="chart-title">
              {timeFilter === "daily"
                ? "Daily"
                : timeFilter === "weekly"
                ? "Weekly"
                : "Monthly"}{" "}
              Assessment Trends
            </h3>
            <div className="chart-content">
              {currentStats.length > 0 ? (
                <div className="stats-list">
                  {currentStats.slice(0, 10).map((stat, index) => (
                    <div key={index} className="stat-item">
                      <div className="stat-period">
                        {timeFilter === "daily"
                          ? formatDate((stat as any).date)
                          : timeFilter === "weekly"
                          ? `Week ${(stat as any).week.split("-")[1]}`
                          : (stat as any).month}
                      </div>
                      <div className="stat-metrics">
                        <span className="stat-total">{stat.total} total</span>
                        <span className="stat-successful">
                          {stat.successful} successful
                        </span>
                        <span className="stat-emails">
                          {stat.emails_sent} emails
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-data">
                  <BarChart3 size={32} />
                  <p>No data available for the selected period</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Assessments */}
        <div className="recent-assessments">
          <div className="section-header">
            <Eye size={20} />
            <h2>Recent Assessments</h2>
          </div>
          <div className="assessments-table">
            {assessments.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Email Sent</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {assessments.map((assessment) => (
                    <tr key={assessment.id}>
                      <td className="name-cell">{assessment.name}</td>
                      <td className="email-cell">{assessment.email}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            assessment.success ? "success" : "failed"
                          }`}
                        >
                          {assessment.success ? (
                            <>
                              <CheckCircle size={14} />
                              Success
                            </>
                          ) : (
                            <>
                              <XCircle size={14} />
                              Failed
                            </>
                          )}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`email-badge ${
                            assessment.email_sent ? "sent" : "not-sent"
                          }`}
                        >
                          {assessment.email_sent ? (
                            <>
                              <Mail size={14} />
                              Sent
                            </>
                          ) : (
                            <>
                              <Clock size={14} />
                              Pending
                            </>
                          )}
                        </span>
                      </td>
                      <td className="date-cell">
                        {formatDateTime(assessment.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="no-assessments">
                <Users size={32} />
                <p>No assessments found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
