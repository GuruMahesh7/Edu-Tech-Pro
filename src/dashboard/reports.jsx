import React from "react";
import { FaDownload, FaFilePdf, FaCheckCircle } from "react-icons/fa";
import { FaHome, FaBook, FaBookmark, FaComments, FaCode } from "react-icons/fa";
import { FiPlay } from "react-icons/fi";
import { NavLink } from "react-router-dom";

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
          Your Reports
        </h1>

        <div className="bg-white shadow-md rounded-lg p-6">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-left">
                <th className="p-3">Report Title</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
                <th className="p-3">Download</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 flex items-center gap-2">
                    <FaFilePdf className="text-red-500" /> {report.title}
                  </td>
                  <td className="p-3">{report.date}</td>
                  <td className="p-3">
                    {report.status === "Completed" ? (
                      <span className="text-green-600 flex items-center gap-1">
                        <FaCheckCircle /> Completed
                      </span>
                    ) : (
                      <span className="text-yellow-600">Pending</span>
                    )}
                  </td>
                  <td className="p-3">
                    {report.status === "Completed" ? (
                      <button className="flex items-center gap-2 bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700">
                        <FaDownload /> Download
                      </button>
                    ) : (
                      <button className="bg-gray-400 text-white px-3 py-1 rounded cursor-not-allowed">
                        Not Ready
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
