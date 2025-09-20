import React, { useState } from "react";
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
import {
  FaHome,
  FaBook,
  FaTasks,
  FaComments,
  FaCalendarAlt,
  FaUserTie,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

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

export default function Analytics() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/signin");
  };

  // Mock Data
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
    <div className="flex min-h-screen bg-gray-50">
      {/* Fixed Sidebar */}
      <aside className="w-72 bg-white shadow-lg flex flex-col fixed h-screen">
        <div className="p-6 text-center text-xl font-bold border-b border-gray-200">
          EduPortal
        </div>
        <nav className="flex-1 p-4 space-y-4 overflow-y-auto">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaHome /> Dashboard
          </NavLink>
          <NavLink
            to="/assessment"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaBook /> Assessments
          </NavLink>
          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaTasks /> Analytics
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaCalendarAlt /> Report
          </NavLink>
          <NavLink
            to="/sessions"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <FaComments /> 1:1 Sessions
          </NavLink>
        </nav>

        {/* Profile */}
        <div
          className="p-6 border-t border-gray-200 flex items-center gap-3 relative cursor-pointer"
          onMouseEnter={() => setIsProfileOpen(true)}
          onMouseLeave={() => setIsProfileOpen(false)}
        >
          <FaUserTie className="text-2xl text-gray-500" />
          <div>
            <p className="font-semibold">Guru Mahesh</p>
            <p className="text-sm text-gray-400">Student</p>
          </div>

          {/* Profile Hover Popup */}
          {isProfileOpen && (
            <div className="absolute left-full bottom-0 ml-2 w-56 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
              <ul className="flex flex-col py-2">
                <li className="px-4 py-2 hover:bg-gray-100 flex items-center gap-2 cursor-pointer">
                  <FaUserCircle /> Profile
                </li>
                <li
                  onClick={handleLogout}
                  className="px-4 py-2 hover:bg-gray-100 flex items-center gap-2 cursor-pointer text-red-500"
                >
                  <FaSignOutAlt /> Log Out
                </li>
              </ul>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          Analytics Dashboard
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bar Chart */}
          <div className="bg-white p-6 shadow-lg rounded-xl hover:shadow-2xl transition-all">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Assessment Scores
            </h2>
            <Bar data={barData} />
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-6 shadow-lg rounded-xl hover:shadow-2xl transition-all">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Assessment Status
            </h2>
            <Pie data={pieData} />
          </div>

          {/* Line Chart */}
          <div className="bg-white p-6 shadow-lg rounded-xl lg:col-span-2 hover:shadow-2xl transition-all">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Performance Trend
            </h2>
            <Line data={lineData} />
          </div>
        </div>
      </main>
    </div>
  );
}
