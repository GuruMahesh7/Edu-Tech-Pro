import React, { useState, useEffect } from "react";
import {
  FaUserTie,
  FaBrain,
  FaCompass,
  FaTasks,
  FaChartLine,
  FaHome,
  FaBook,
  FaCalendarAlt,
  FaUserCircle,
  FaSignOutAlt,
  FaComments,
} from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
import { MdPsychology, MdOutlineAssignmentTurnedIn } from "react-icons/md";
import { useNavigate, NavLink } from "react-router-dom";
import Cookies from "js-cookie";

// Assessment data
const assessments = [
  {
    name: "Stream Finder",
    icon: <FaCompass />,
    color: "bg-blue-500",
    path: "/test/",
  },
  {
    name: "Career Finder (p)",
    icon: <FaUserTie />,
    color: "bg-green-500",
    path: "/test/",
  },
  {
    name: "Strength Finder",
    icon: <GiSkills />,
    color: "bg-purple-500",
    path: "/test/",
  },
  {
    name: "Personality Analysis",
    icon: <MdPsychology />,
    color: "bg-pink-500",
    path: "/test/",
  },
  {
    name: "Interest Finder",
    icon: <FaBrain />,
    color: "bg-yellow-500",
    path: "/test/",
  },
  {
    name: "Career Finder (i)",
    icon: <FaChartLine />,
    color: "bg-indigo-500",
    path: "/test/",
  },
  {
    name: "Career Finder (s)",
    icon: <FaTasks />,
    color: "bg-orange-500",
    path: "/test/",
  },
  {
    name: "Attempted Tests",
    icon: <MdOutlineAssignmentTurnedIn />,
    color: "bg-red-500",
    path: "/test/",
  },
];

export default function Assessments() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [coupon, setCoupon] = useState("");
  const [error, setError] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navigate = useNavigate();

  // Handle starting a test
  const handleStartTest = (test) => {
    const existingCoupon = Cookies.get("coupon");
    if (existingCoupon) navigate(test.path);
    else {
      setSelectedTest(test);
      setIsModalOpen(true);
      setCoupon("");
      setError("");
    }
  };

  // Validate coupon with backend
  const handleValidateCoupon = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const response = await fetch(
        "http://localhost:5000/api/coupons/validate-coupon",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: coupon, userId }),
        }
      );
      const data = await response.json();

      if (response.ok && data.valid) {
        Cookies.set("coupon", coupon, {
          expires: new Date(new Date().getTime() + 20 * 1000),
        });
        setIsModalOpen(false);
        navigate(selectedTest.path);
      } else {
        setError(data.message || "❌ Invalid or expired coupon. Try again.");
        navigate("/invalid-token");
      }
    } catch (err) {
      setError("⚠️ Server error. Please try again later.",err);
    }
  };

  // Logout
  const handleLogout = () => {
    Cookies.remove("coupon");
    localStorage.removeItem("userId");
    navigate("/signin");
  };

  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg flex flex-col fixed h-screen z-50">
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
      <main className="flex-1 ml-72 p-6">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl p-6 mb-6 shadow-lg text-center">
          <h2 className="text-3xl font-bold mb-2">Welcome Back, Guru! 🎓</h2>
          <p className="text-sm">
            Choose your assessment and continue your learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {assessments.map((assessment, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full text-white text-2xl mb-4 ${assessment.color}`}
              >
                {assessment.icon}
              </div>
              <h2 className="text-lg font-semibold text-gray-700">
                {assessment.name}
              </h2>
              <button
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
                onClick={() => handleStartTest(assessment)}
              >
                Start Test
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Coupon Modal */}
      {isModalOpen && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center z-50"
          onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}
        >
          <div className="bg-white rounded-xl shadow-lg p-6 w-96 relative">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Enter Coupon Code for {selectedTest?.name}
            </h2>
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Enter your coupon"
              className="w-full border px-3 py-2 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleValidateCoupon}
                className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
