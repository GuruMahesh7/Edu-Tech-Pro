import React from "react";
import { useNavigate } from "react-router-dom";

const Invalidtoken = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/assessment"); // redirect to Assessment page
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-50">
      <h2 className="text-2xl font-bold text-red-600 mb-4">
        ❌ Invalid token applied
      </h2>
      <p className="text-gray-700 mb-6">
        The token you entered is invalid. Please try again.
      </p>
      <button
        onClick={handleNavigate}
        className="px-6 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition"
      >
        Go to Assessment
      </button>
    </div>
  );
};

export default Invalidtoken;
