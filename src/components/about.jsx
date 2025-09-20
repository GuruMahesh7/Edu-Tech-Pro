import React from "react";

export default function About() {
  return (
    <div className="bg-[#f5f1d8] min-h-screen">
      {/* Hero Section */}
      <section className="text-center py-16 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          About Us
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          At <span className="font-semibold">Mentorify</span>, we believe every
          student deserves the right guidance to make informed career and
          college decisions. Our mission is to empower students with clarity,
          confidence, and the skills to excel in their future.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Career Counselling"
            className="rounded-xl shadow-lg w-full md:w-4/5"
          />
        </div>
        {/* Text */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4">
            Mentorify is a trusted platform for career counseling and college
            guidance. With expert mentors, modern tools, and personalized
            sessions, we help students explore the right opportunities and
            achieve their dreams.
          </p>
          <p className="text-gray-600">
            From school students to postgraduates, we’ve guided{" "}
            <span className="font-semibold text-[#b59f3b]">1000+ learners</span>{" "}
            towards their career goals through counseling sessions, workshops,
            and seminars.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-800 text-white py-16 mt-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-300">
              To empower students by providing expert career counseling and
              resources, ensuring they make confident and informed decisions
              about their future.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-300">
              To become the most trusted career guidance platform in India,
              helping millions of students discover their potential and achieve
              success in the right career path.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <h3 className="text-3xl font-bold text-[#b59f3b]">1000+</h3>
          <p className="text-gray-700 mt-2">Students Guided</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-[#b59f3b]">200+</h3>
          <p className="text-gray-700 mt-2">Career Selections</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-[#b59f3b]">500+</h3>
          <p className="text-gray-700 mt-2">Happy Individuals</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-[#b59f3b]">200+</h3>
          <p className="text-gray-700 mt-2">Workshops & Seminars</p>
        </div>
      </section>
    </div>
  );
}
