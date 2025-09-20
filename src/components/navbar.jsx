import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const token = Cookies.get("jwt_token");

  return (
    <nav className="bg-[#2d2d2d] text-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-[#d1b95c] text-black font-bold text-xl w-10 h-10 flex items-center justify-center rounded-full">
            M
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#d1b95c]">Mentorify</h1>
            <p className="text-xs text-[#d1b95c]">
              We Give Direction to Your Career
            </p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex space-x-6 bg-[#4a4a4a] rounded-md px-6 py-2">
          <Link
            to="/"
            className="text-[#d1b95c] font-medium border-b border-[#d1b95c] pb-1"
          >
            Home
          </Link>
          <Link to="/about" className="hover:text-[#d1b95c]">
            About Us
          </Link>
          <Link to="/services" className="hover:text-[#d1b95c]">
            Our Services
          </Link>
          <Link to="/contact" className="hover:text-[#d1b95c]">
            Contact Us
          </Link>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {!token ? (
            <>
              <button
                className="px-5 py-2 border border-[#d1b95c] text-[#d1b95c] rounded-md hover:bg-[#d1b95c] hover:text-black transition"
                onClick={() => (window.location.href = "/signin")}
              >
                Log-in
              </button>
              <button
                className="px-5 py-2 bg-[#d1b95c] text-black font-medium rounded-md hover:bg-[#c0a94d] transition"
                onClick={() => (window.location.href = "/signup")}
              >
                Sign-up
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-4">
              <button
                className="px-5 py-2 bg-[#d1b95c] text-black font-medium rounded-md hover:bg-[#c0a94d] transition"
                onClick={() => (window.location.href = "/dashboard")}
              >
                Dashboard
              </button>
              <button
                className="px-5 py-2 bg-[#d1b95c] text-black font-medium rounded-md hover:bg-[#c0a94d] transition"
                onClick={() => {
                  Cookies.remove("jwt_token");
                  window.location.href = "/";
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X className="w-7 h-7 text-[#d1b95c]" />
            ) : (
              <Menu className="w-7 h-7 text-[#d1b95c]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4">
          <div className="flex flex-col space-y-3 bg-[#4a4a4a] rounded-md px-6 py-4">
            <Link
              to="/"
              className="text-[#d1b95c] font-medium border-b border-[#d1b95c] pb-1"
            >
              Home
            </Link>
            <Link to="/services" className="hover:text-[#d1b95c]">
              Our Services
            </Link>
            <Link to="/about" className="hover:text-[#d1b95c]">
              About Us
            </Link>
            <Link to="/gallery" className="hover:text-[#d1b95c]">
              Gallery
            </Link>
            <Link to="/blog" className="hover:text-[#d1b95c]">
              Blog
            </Link>
            <Link to="/contact" className="hover:text-[#d1b95c]">
              Contact Us
            </Link>
          </div>

          {/* Mobile Buttons */}
          {!token ? (
            <div className="flex flex-col space-y-3 mt-4">
              <button
                className="px-5 py-2 border border-[#d1b95c] text-[#d1b95c] rounded-md hover:bg-[#d1b95c] hover:text-black transition"
                onClick={() => (window.location.href = "/signin")}
              >
                Log-in
              </button>
              <button
                className="px-5 py-2 bg-[#d1b95c] text-black font-medium rounded-md hover:bg-[#c0a94d] transition"
                onClick={() => (window.location.href = "/signup")}
              >
                Sign-up
              </button>
            </div>
          ) : (
            <div className="flex flex-col space-y-3 mt-4">
              <button
                className="px-5 py-2 bg-[#d1b95c] text-black font-medium rounded-md hover:bg-[#c0a94d] transition"
                onClick={() => (window.location.href = "/dashboard")}
              >
                Dashboard
              </button>
              <button
                className="px-5 py-2 bg-[#d1b95c] text-black font-medium rounded-md hover:bg-[#c0a94d] transition"
                onClick={() => {
                  Cookies.remove("jwt_token");
                  window.location.href = "/";
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
