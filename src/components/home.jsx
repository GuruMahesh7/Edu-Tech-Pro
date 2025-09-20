import React from "react";
import Footer from "./footer";
import Contact from "./contact";
import Services from "./services";
import About from "./about";
import Cookies from "js-cookie";

export default function Home() {
  const token = Cookies.get("jwt_token");
  
  return (
    <>
      <div className="bg-[#f5f1d8]">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-snug">
              Best Career Counselling & <br /> College Guidance Platform
            </h1>
            <p className="mt-6 text-gray-600 text-lg">
              Helping students discover the right path for their future with
              expert guidance and proven results.
            </p>
            <button
              className="mt-8 px-8 py-3 bg-[#d1b95c] text-black font-medium rounded-md hover:bg-[#c0a94d] transition"
              onClick={() => {
                if (token) {
                  window.location.href = "/sessions";
                } else {
                  window.location.href = "/signup";
                }}}
            >
              Book a Session
            </button>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">
            <img
              src="https://i.pinimg.com/736x/db/e0/84/dbe084c542ce6dc4d5a2c3aeb17945f2.jpg" // replace with your image path
              alt="Mentor"
              className="w-80 md:w-[420px] rounded-lg object-cover z-10"
            />
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#2d2d2d] text-[#d1b95c] py-12">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div>
              <h2 className="text-3xl font-bold">1000+</h2>
              <p className="text-sm mt-2 text-gray-300">
                Students Guided On Career Selection
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">200+</h2>
              <p className="text-sm mt-2 text-gray-300">
                Students Career Selection Aided Successfully
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">500+</h2>
              <p className="text-sm mt-2 text-gray-300">
                Individuals Happy About Being Able To Be Themselves
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">100</h2>
              <p className="text-sm mt-2 text-gray-300">
                Post Graduate Happy With Our Help in Selecting Their Right
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">200</h2>
              <p className="text-sm mt-2 text-gray-300">
                Seminars Organised on Careers
              </p>
            </div>
          </div>
        </section>
      </div>
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
