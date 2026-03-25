import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat py-10 px-6 relative"
      style={{
        backgroundImage:
          "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyvszH2Da_LT6p5fwMb3YOMHA0sQSgWzE_Yg&s')",
      }}
    >
      {/* Back to Home Button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-full shadow-md transition duration-300"
        >
          ← Back to Home
        </button>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto bg-gray-900 bg-opacity-70 rounded-2xl shadow-2xl p-10 flex flex-col items-center text-white">
        <h1 className="text-4xl font-bold text-center text-blue-400 mb-8">About Us</h1>

        {/* Image Section */}
        <div className="mb-8">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ58pBynbbGWGZ8xrc8vWtu6ZH_7ZVXf1OQ7w&s"
            alt="Fitness Illustration"
            className="max-w-full h-auto rounded-lg shadow-md"
          />
        </div>

        {/* Mission Section */}
        <section className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-white mb-3">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed">
            At FitTrack Admin, our mission is to provide powerful tools that help fitness businesses and professionals manage, monitor, and elevate their users' health journeys. We bring clarity to data, streamline communication, and empower decision-makers.
          </p>
        </section>

        {/* Features Section */}
        <section className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-white mb-3">Admin Features</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Advanced user management system</li>
            <li>Workout tracking for all users</li>
            <li>Real-time chatbot performance analytics</li>
            <li>Data export and reporting tools</li>
            <li>Custom alerts and health milestone monitoring</li>
          </ul>
        </section>

        {/* Team Section */}
        <section className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-white mb-3">Meet Our Team</h2>
          <p className="text-gray-300 leading-relaxed">
            We're a group of developers, designers, and health experts committed to creating a seamless and intelligent fitness tracking experience. Our combined expertise ensures a perfect balance of functionality and user experience.
          </p>
        </section>

        {/* Contact Section */}
        <section className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-white mb-3">Contact Us</h2>
          <p className="text-gray-300 leading-relaxed">
            For any inquiries or support, feel free to reach out to us at{' '}
            <a
              href="mailto:fitnesstracking3@gmail.com"
              className="text-blue-400 hover:underline"
            >
              fitnesstracking3@gmail.com
            </a>
            .
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center pt-6 border-t border-gray-700">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} FitTrack Admin Panel. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default AboutUs;
