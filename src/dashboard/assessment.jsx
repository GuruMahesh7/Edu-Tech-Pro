import React, { useState } from "react";
import {
  FaUserTie,
  FaBrain,
  FaCompass,
  FaTasks,
  FaChartLine,
  FaHome,
  FaBook,
  FaBookmark,
  FaComments,
} from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
import { MdPsychology, MdOutlineAssignmentTurnedIn } from "react-icons/md";
import { FiPlay } from "react-icons/fi";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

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
    path: "/test",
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
  const navigate = useNavigate();

  // Open modal or redirect if coupon already exists
  const handleStartTest = (test) => {
    const existingCoupon = Cookies.get("coupon");

    if (existingCoupon) {
      // If coupon already exists → skip modal and go to test
      navigate(test.path);
    } else {
      // Otherwise → open coupon modal
      setSelectedTest(test);
      setIsModalOpen(true);
      setCoupon("");
      setError("");
    }
  };

  // Validate coupon with backend
const handleValidateCoupon = async () => {
  try {
    const userId = localStorage.getItem("userId"); // or however you store it

    const response = await fetch(
      "http://localhost:5000/api/coupons/validate-coupon",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: coupon, userId }), // 👈 send userId too
      }
    );

    const data = await response.json();

    if (response.ok && data.valid) {
      // Cookie expiry → set in days, not minutes
      const expiryDate = new Date(new Date().getTime() + 20 * 1000);
      Cookies.set("coupon", coupon, { expires: expiryDate }); 

      setIsModalOpen(false);
      navigate(selectedTest.path);
    } else {
      setError(data.message || "❌ Invalid or expired coupon. Try again.");
      navigate('/invalid-token');
    }
  } catch (err) {
    setError("⚠️ Server error. Please try again later.",err);
  }
};


  return (
    <div className="flex w-screen">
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
        </nav>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen w-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Your Assessments
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700"
                onClick={() => handleStartTest(assessment)}
              >
                Start Test
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0  bg-blend-darken   bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96 relative">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Enter Coupon Code for {selectedTest?.name}
            </h2>
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Enter your coupon"
              className="w-full border px-3 py-2 rounded-lg mb-3"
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
                className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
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
