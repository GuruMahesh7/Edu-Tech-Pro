import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import {
  FaHome,
  FaBook,
  FaComments,
  FaSignOutAlt,
  FaUserTie,
  FaTasks,
  FaCalendarAlt,
  FaUserCircle,
} from "react-icons/fa";
import { FiCalendar, FiClock, FiVideo, FiCheckCircle } from "react-icons/fi";

export default function Sessions() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/signin");
  };

  const [sessions, setSessions] = useState([
    {
      id: 1,
      mentor: "John Doe",
      topic: "React Basics",
      date: "2025-09-25",
      time: "10:00 AM",
      status: "Upcoming",
    },
    {
      id: 2,
      mentor: "Jane Smith",
      topic: "MongoDB Deep Dive",
      date: "2025-09-18",
      time: "02:00 PM",
      status: "Completed",
    },
    {
      id: 3,
      mentor: "Alex Brown",
      topic: "AWS for Beginners",
      date: "2025-09-28",
      time: "11:00 AM",
      status: "Upcoming",
    },
  ]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg flex flex-col fixed h-screen">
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
            <div className="absolute left-full bottom-[0px] ml-2 w-56 bg-white shadow-lg rounded-lg border border-gray-200 z-[1000]">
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
      <main className="flex-1 p-8 min-h-screen ml-72">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          1:1 Mentorship Sessions
        </h1>

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl p-6 shadow-lg mb-8">
          <h2 className="text-2xl font-semibold mb-2">
            Welcome to Sessions 🎯
          </h2>
          <p className="text-sm">
            Schedule, track, and join your personal mentorship sessions here.
          </p>
        </div>

        {/* Upcoming Sessions */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Upcoming Sessions</h3>
          <div className="space-y-4">
            {sessions.filter((s) => s.status === "Upcoming").length === 0 ? (
              <p className="text-gray-600 text-sm">No upcoming sessions.</p>
            ) : (
              sessions
                .filter((s) => s.status === "Upcoming")
                .map((session) => (
                  <div
                    key={session.id}
                    className="p-4 bg-white rounded-lg shadow flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold">{session.topic}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-2">
                        <FiCalendar /> {session.date} <FiClock /> {session.time}
                      </p>
                    </div>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600 transition">
                      <FiVideo /> Join
                    </button>
                  </div>
                ))
            )}
          </div>
        </section>

        {/* Completed Sessions */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Completed Sessions</h3>
          <div className="space-y-4">
            {sessions.filter((s) => s.status === "Completed").length === 0 ? (
              <p className="text-gray-600 text-sm">No past sessions.</p>
            ) : (
              sessions
                .filter((s) => s.status === "Completed")
                .map((session) => (
                  <div
                    key={session.id}
                    className="p-4 bg-gray-50 rounded-lg shadow flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold">{session.topic}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-2">
                        <FiCalendar /> {session.date} <FiClock /> {session.time}
                      </p>
                    </div>
                    <span className="text-green-600 flex items-center gap-2">
                      <FiCheckCircle /> Completed
                    </span>
                  </div>
                ))
            )}
          </div>
        </section>

        {/* Book a New Session */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4">Book a New Session</h3>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Booking feature coming soon! 🚀");
            }}
          >
            <div>
              <label className="block text-sm font-medium">Session Title</label>
              <input
                type="text"
                placeholder="e.g. Resume Review"
                className="mt-1 w-full p-2 border rounded-md"
                required
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium">Date</label>
                <input
                  type="date"
                  className="mt-1 w-full p-2 border rounded-md"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium">Time</label>
                <input
                  type="time"
                  className="mt-1 w-full p-2 border rounded-md"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 transition"
            >
              Book Session
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
