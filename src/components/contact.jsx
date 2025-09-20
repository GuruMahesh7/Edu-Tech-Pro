import React from "react";

export default function Contact() {
  return (
    <div className="bg-[#f5f1d8] min-h-screen">
      {/* Page Heading */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Contact Us
        </h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Have questions? We’d love to hear from you. Fill out the form or reach
          us directly through the details below.
        </p>
      </section>

      {/* Contact Info + Form */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 pb-16">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-gray-800">📍 Address</h2>
            <p className="mt-2 text-gray-600">
              Mentorify HQ, Nanakramguda, Hyderabad, India
            </p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-gray-800">📞 Phone</h2>
            <p className="mt-2 text-gray-600">+91 98765 43210</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-gray-800">📧 Email</h2>
            <p className="mt-2 text-gray-600">support@mentorify.com</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow-md rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Send Us a Message
          </h2>
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#d1b95c] outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#d1b95c] outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Message</label>
              <textarea
                rows="4"
                placeholder="Type your message..."
                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#d1b95c] outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#d1b95c] text-black font-semibold py-3 rounded-md hover:bg-[#c0a94d] transition"
            >
              Submit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
