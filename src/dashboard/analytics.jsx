import React from "react";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);
import { FaHome, FaBook, FaBookmark, FaComments, FaCode } from "react-icons/fa";
import { FiPlay } from "react-icons/fi";
import { NavLink } from "react-router-dom";


export default function Analytics() {
  // Mock Data for Analytics
  const barData = {
    labels: [
      "Stream Finder",
      "Career Finder",
      "Strength Finder",
      "Personality Analysis",
      "Interest Finder",
    ],
    datasets: [
      {
        label: "Scores",
        data: [78, 85, 92, 74, 88],
        backgroundColor: [
          "#6366F1",
          "#10B981",
          "#F59E0B",
          "#EF4444",
          "#3B82F6",
        ],
      },
    ],
  };

  const pieData = {
    labels: ["Completed", "In Progress", "Pending"],
    datasets: [
      {
        label: "Assessments",
        data: [5, 2, 1],
        backgroundColor: ["#10B981", "#F59E0B", "#EF4444"],
      },
    ],
  };

  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Performance Over Time",
        data: [65, 70, 80, 90],
        borderColor: "#6366F1",
        backgroundColor: "#6366F1",
        tension: 0.4,
        fill: false,
      },
    ],
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-77 bg-[#0f172a] text-white flex flex-col">
        <div className="p-6 text-center text-lg font-bold border-b border-gray-700">
          Mentorify
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg ${
                isActive ? "bg-purple-700" : "hover:bg-gray-800"
              }`
            }
          >
            <FaHome /> Home
          </NavLink>

          <NavLink
            to="/assessment"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg ${
                isActive ? "bg-purple-700" : "hover:bg-gray-800"
              }`
            }
          >
            <FaBook /> Assessment
          </NavLink>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg ${
                isActive ? "bg-purple-700" : "hover:bg-gray-800"
              }`
            }
          >
            <FaComments /> Analytics
          </NavLink>

          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg ${
                isActive ? "bg-purple-700" : "hover:bg-gray-800"
              }`
            }
          >
            <FaBookmark /> Report
          </NavLink>

          <NavLink
            to="/sessions"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg ${
                isActive ? "bg-purple-700" : "hover:bg-gray-800"
              }`
            }
          >
            <FiPlay /> 1:1 Sessions
          </NavLink>
        </nav>
      </aside>
      <div className="min-h-screen w-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          Analytics Dashboard
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bar Chart */}
          <div className="bg-white p-6 shadow-md rounded-lg">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Assessment Scores
            </h2>
            <Bar data={barData} />
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-6 shadow-md rounded-lg">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Assessment Status
            </h2>
            <Pie data={pieData} />
          </div>

          {/* Line Chart */}
          <div className="bg-white p-6 shadow-md rounded-lg lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Performance Trend
            </h2>
            <Line data={lineData} />
          </div>
        </div>
      </div>
    </div>
  );
}
