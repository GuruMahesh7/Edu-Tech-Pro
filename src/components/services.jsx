import React from "react";

export default function Services() {
  const services = [
    {
      title: "Career Counselling",
      description:
        "Personalized career guidance to help students discover their true path and make informed decisions.",
      icon: "🎓",
    },
    {
      title: "College Guidance",
      description:
        "Expert advice on choosing the right college, stream, and specialization based on your goals.",
      icon: "🏫",
    },
    {
      title: "Skill Development",
      description:
        "Workshops & training sessions to strengthen communication, leadership, and technical skills.",
      icon: "💡",
    },
    {
      title: "Mock Interviews",
      description:
        "Practice real-world interviews with experts and get feedback to improve your confidence.",
      icon: "🧑‍💼",
    },
    {
      title: "Resume Building",
      description:
        "Craft professional resumes and LinkedIn profiles to stand out in placements & job hunts.",
      icon: "📄",
    },
    {
      title: "Workshops & Seminars",
      description:
        "Interactive sessions on industry trends, career growth, and self-development.",
      icon: "📢",
    },
  ];

  return (
    <div className="bg-[#f5f1d8] min-h-screen py-12">
      {/* Page Heading */}
      <section className="text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Our Services
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Explore the wide range of services we offer to empower students and
          professionals in making the right career choices.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition duration-300 flex flex-col items-center text-center"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h2 className="text-xl font-semibold text-gray-800">
              {service.title}
            </h2>
            <p className="mt-3 text-gray-600">{service.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
