import React from "react";
import { MapPin, Mail, Phone } from "lucide-react"; // icons
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#3e3e3e] text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left - Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-[#d1b95c] mb-4">
            Quick Links
          </h2>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-[#d1b95c] transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#d1b95c] transition">
                Our Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#d1b95c] transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#d1b95c] transition">
                Gallery
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#d1b95c] transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Center - Logo & Socials */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center space-x-2 mb-4">
            <div className="bg-[#d1b95c] text-black font-bold text-2xl w-12 h-12 flex items-center justify-center rounded-full">
              M
            </div>
            <h1 className="text-2xl font-bold text-[#d1b95c]">Mentorify</h1>
          </div>
          <p className="text-sm text-gray-400 mb-6">
            We Give Direction to Your Career
          </p>

          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-[#d1b95c] hover:text-black transition"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-[#d1b95c] hover:text-black transition"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-[#d1b95c] hover:text-black transition"
            >
              <FaYoutube size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-[#d1b95c] hover:text-black transition"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-700 rounded-full hover:bg-[#d1b95c] hover:text-black transition"
            >
              <FaTwitter size={18} />
            </a>
          </div>
        </div>

        {/* Right - Contact Info */}
        <div>
          <h2 className="text-lg font-semibold text-[#d1b95c] mb-4">
            Contact Us
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-2">
              <MapPin className="w-5 h-5 text-[#d1b95c] mt-0.5" />
              <span>
                2nd Floor, Purvancal Incubation Council, Gorakhpur University
                Road, Paidleganj, Uttar Pradesh 273009
              </span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-[#d1b95c]" />
              <a
                href="mailto:info@mentorify.com"
                className="hover:text-[#d1b95c]"
              >
                info@mentorify.com
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-[#d1b95c]" />
              <a href="tel:+916394506912" className="hover:text-[#d1b95c]">
                +91 6394506912
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-600 mt-10 pt-4 text-center text-sm text-gray-400">
        <p>© 2022 Mentorify Technologies Private Limited</p>
        <p className="mt-1">CIN U80903UP2022PTC164441</p>
      </div>
    </footer>
  );
}
