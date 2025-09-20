import React, { useState } from "react";
import {
  FaDownload,
  FaFilePdf,
  FaCheckCircle,
  FaTasks,
  FaCalendarAlt,
  FaUserTie,
  FaUserCircle,
  FaSignOutAlt,
  FaHome,
  FaBook,
  FaComments,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const reports = [
  { title: "Stream Finder Report", date: "2025-09-10", status: "Completed" },
  {
    title: "Career Finder (p) Report",
    date: "2025-09-12",
    status: "Completed",
  },
  { title: "Strength Finder Report", date: "2025-09-15", status: "Pending" },
  {
    title: "Personality Analysis Report",
    date: "2025-09-17",
    status: "Completed",
  },
];

export default function Reports() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/signin");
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

          {/* Hover Popup */}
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
          Your Reports
        </h1>

        <div className="bg-white shadow-lg rounded-xl p-6 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-left">
                <th className="p-4">Report Title</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Download</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 flex items-center gap-2">
                    <FaFilePdf className="text-red-500" /> {report.title}
                  </td>
                  <td className="p-4">{report.date}</td>
                  <td className="p-4">
                    {report.status === "Completed" ? (
                      <span className="text-green-600 flex items-center gap-1">
                        <FaCheckCircle /> Completed
                      </span>
                    ) : (
                      <span className="text-yellow-600">Pending</span>
                    )}
                  </td>
                  <td className="p-4">
                    {report.status === "Completed" ? (
                      <button className="flex items-center gap-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
                        <FaDownload /> Download
                      </button>
                    ) : (
                      <button className="bg-gray-300 text-gray-500 px-3 py-1 rounded cursor-not-allowed">
                        Not Ready
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
