import React, { useState } from "react";
import {
  FaHome,
  FaBook,
  FaComments,
  FaTasks,
  FaCalendarAlt,
  FaUserTie,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function DashHome() {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/signin");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg flex flex-col relative">
        <div className="p-6 text-center text-xl font-bold border-b border-gray-200">
          EduPortal
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 p-4 space-y-4">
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

        {/* Profile Section */}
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
            <div className="absolute left-full bottom-[10px] ml-2 w-56 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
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
      <main className="flex-1 p-6">
        {" "}
        {/* Welcome Banner */}{" "}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl p-6 mb-6 shadow-lg">
          {" "}
          <h2 className="text-3xl font-bold mb-2">
            Good Morning, Guru! ☀️
          </h2>{" "}
          <p className="text-sm">
            {" "}
            Here’s a quick overview of your learning progress and upcoming
            tasks.{" "}
          </p>{" "}
        </div>{" "}
        {/* Stats Cards */}{" "}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {" "}
          <div className="p-6 bg-white rounded-lg shadow">
            {" "}
            <h3 className="text-lg font-semibold mb-2">
              Courses Enrolled
            </h3>{" "}
            <p className="text-2xl font-bold text-blue-500">5</p>{" "}
          </div>{" "}
          <div className="p-6 bg-white rounded-lg shadow">
            {" "}
            <h3 className="text-lg font-semibold mb-2">
              Assignments Pending
            </h3>{" "}
            <p className="text-2xl font-bold text-red-500">3</p>{" "}
          </div>{" "}
          <div className="p-6 bg-white rounded-lg shadow">
            {" "}
            <h3 className="text-lg font-semibold mb-2">
              Upcoming Sessions
            </h3>{" "}
            <p className="text-2xl font-bold text-green-500">2</p>{" "}
          </div>{" "}
        </div>{" "}
        {/* Upcoming Sessions */}{" "}
        <h3 className="text-xl font-bold mb-4">Upcoming Sessions 🎯</h3>{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {" "}
          <div className="p-6 bg-white rounded-lg shadow border">
            {" "}
            <p className="text-sm text-gray-600">Topic: AI Basics</p>{" "}
            <p className="text-sm text-gray-600">Date: 25th Sept, 2025</p>{" "}
            <p className="text-sm text-gray-600">Mentor: John Doe</p>{" "}
            <button className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              {" "}
              Join →{" "}
            </button>{" "}
          </div>{" "}
          <div className="p-6 bg-white rounded-lg shadow border">
            {" "}
            <p className="text-sm text-gray-600">Topic: Resume Building</p>{" "}
            <p className="text-sm text-gray-600">Date: 27th Sept, 2025</p>{" "}
            <p className="text-sm text-gray-600">Mentor: Sarah Lee</p>{" "}
            <button className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              {" "}
              Join →{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
        {/* Recent Assignments */}{" "}
        <h3 className="text-xl font-bold mb-4">Recent Assignments 📝</h3>{" "}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {" "}
          <div className="p-6 bg-white rounded-lg shadow border">
            {" "}
            <h4 className="font-semibold">React Project</h4>{" "}
            <p className="text-sm text-gray-500">Due: 22nd Sept</p>{" "}
            <p className="text-sm text-gray-500">Status: Pending</p>{" "}
          </div>{" "}
          <div className="p-6 bg-white rounded-lg shadow border">
            {" "}
            <h4 className="font-semibold">Python Assignment</h4>{" "}
            <p className="text-sm text-gray-500">Due: 20th Sept</p>{" "}
            <p className="text-sm text-gray-500">Status: Completed</p>{" "}
          </div>{" "}
          <div className="p-6 bg-white rounded-lg shadow border">
            {" "}
            <h4 className="font-semibold">Data Structures Quiz</h4>{" "}
            <p className="text-sm text-gray-500">Due: 23rd Sept</p>{" "}
            <p className="text-sm text-gray-500">Status: Pending</p>{" "}
          </div>{" "}
        </div>{" "}
      </main>
    </div>
  );
}
