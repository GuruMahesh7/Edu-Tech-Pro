import React from "react";
import {
  FaHome,
  FaBook,
  FaBookmark,
  FaComments,
  FaSignOutAlt,
} from "react-icons/fa";
import { FiPlay } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove JWT cookie
    Cookies.remove("jwt_token");

    // Redirect to sign-in page
    navigate("/signin");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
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

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg hover:bg-red-600 mt-4"
          >
            <FaSignOutAlt /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Your Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white shadow rounded-lg border">
            <p className="text-xs font-semibold">Stream finder</p>
          </div>
          <div className="p-4 bg-white shadow rounded-lg border">
            <p className="text-xs font-semibold">Career Finder (p)</p>
          </div>
          <div className="p-4 bg-white shadow rounded-lg border">
            <p className="text-xs font-semibold">Strength Finder</p>
          </div>
          <div className="p-4 bg-white shadow rounded-lg border">
            <p className="text-xs font-semibold">Personality Analysis</p>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <img
            src="https://i.pinimg.com/736x/15/b2/e2/15b2e27ffb437ac1eaadac0418262b08.jpg"
            alt="Illustration"
            className="w-2/3 md:w-1/2"
          />
        </div>
      </main>

      {/* Right Panel */}
      <aside className="w-80 bg-white border-l p-6">
        <div className="flex items-center gap-4 mb-6">
          <img
            src="https://i.pinimg.com/736x/76/f3/f3/76f3f3007969fd3b6db21c744e1ef289.jpg"
            alt="Profile"
            className="w-14 h-14 rounded-full"
          />
          <div>
            <p className="font-semibold">Guru Mahesh</p>
            <p className="text-sm text-gray-500">Aspiring Tech Professional</p>
          </div>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg mb-6 shadow">
          <h3 className="font-bold">Events</h3>
          <p className="text-sm text-gray-600">Challenges, podcasts & more</p>
          <a
            href="#"
            className="text-purple-600 text-sm font-medium mt-2 inline-block"
          >
            View →
          </a>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg shadow">
          <h3 className="font-bold">Ongoing Tracks</h3>
          <div className="mt-3 p-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg text-white">
            <p className="font-semibold">Introduction Sessions</p>
            <p className="text-xs">Learning: Up to Date</p>
            <p className="text-xs">Practice: 20 Left</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
