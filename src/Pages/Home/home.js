import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  // Helper to handle all navigation
  const goTo = (path) => {
    console.log(`Navigating to: ${path}`);
    navigate(path);
  };

  return (
    <div className="h-screen w-full flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center border-b-2 border-slate-950 bg-slate-950 text-white p-5 shadow-md">
        <div className="font-semibold text-xl">
          Fitness Tracking System
        </div>
        <nav className="flex gap-4">
          <button
            type="button"
            onClick={() => goTo('/aboutus')}
            className="bg-white text-slate-950 font-medium px-4 py-2 rounded hover:bg-slate-200 transition active:scale-95"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => goTo('/signup')}
            className="bg-white text-slate-950 font-medium px-4 py-2 rounded hover:bg-slate-200 transition active:scale-95"
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => goTo('/login')}
            className="bg-white text-slate-950 font-medium px-4 py-2 rounded hover:bg-slate-200 transition active:scale-95"
          >
            Login
          </button>
        </nav>
      </header>

      {/* Background Section */}
      <main
        className="flex-1 bg-center bg-cover relative"
        style={{
          backgroundImage: 'url("https://wallpaperaccess.com/full/1087580.jpg")',
        }}
      >
        {/* Optional: Add an overlay so the image doesn't look empty */}
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
           <h1 className="text-white text-4xl font-bold italic">REACH YOUR POTENTIAL</h1>
        </div>
      </main>
    </div>
  );
};

export default Home;