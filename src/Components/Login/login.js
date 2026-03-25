import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Modal from '../Modal/modal';
import ForgotPassword from '../ForgotPassword/forgotPassword';

const Login = () => {
  const [forgotPassword, setForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [loginField, setLoginField] = useState({
    userName: '',
    password: '',
  });

  const navigate = useNavigate();

  // Set the component visibility on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle input change for username and password fields
  const handleInputChange = (e, field) => {
    setLoginField({ ...loginField, [field]: e.target.value });
  };

  // Toggle forgot password modal visibility
  const toggleForgotPassword = () => {
    setForgotPassword((prev) => !prev);
  };

  // Toggle password visibility in input field
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  // Handle the login process
  const handleLogin = async () => {
    try {
      const response = await axios.post(
        'http://localhost:4000/auth/login',
        loginField,
        { withCredentials: true }
      );

      const { gym, token } = response.data;

      // Store user and gym data in localStorage
      localStorage.setItem('gymName', gym.gymName);
      localStorage.setItem('gymPic', gym.profilePic);
      localStorage.setItem('isLogin', true);
      localStorage.setItem('token', token);

      // Show success toast notification
      toast.success('Login successful! Redirecting to dashboard...');
      
      // Navigate to dashboard after a successful login
      setTimeout(() => navigate('/dashboard'), 2000); // Redirect after 2 seconds delay to see the success message
    } catch (err) {
      // Show error toast notification
      const errorMessage = err.response?.data?.error || 'Login failed';
      toast.error(errorMessage);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-10 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('https://getwallpapers.com/wallpaper/full/f/1/6/53497.jpg')",
        backgroundColor: '#1a202c',
      }}
    >
      <div
        className={`w-full max-w-md p-8 bg-black bg-opacity-60 border border-white border-opacity-20 backdrop-blur-md rounded-xl shadow-xl transform transition duration-1000 ease-in-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
      >
        <h2 className="text-center text-3xl font-bold text-white mb-8">Login</h2>

        {/* Username input */}
        <input
          type="text"
          value={loginField.userName}
          onChange={(e) => handleInputChange(e, 'userName')}
          className="w-full mb-6 p-3 rounded-md bg-transparent border border-white placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-white transition-all"
          placeholder="Enter Username"
        />

        {/* Password input */}
        <div className="relative mb-6">
          <input
            type={showPassword ? 'text' : 'password'}
            value={loginField.password}
            onChange={(e) => handleInputChange(e, 'password')}
            className="w-full p-3 pr-10 rounded-md bg-transparent border border-white placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-white transition-all"
            placeholder="Enter Password"
          />
          <span
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-white text-sm"
          >
            {showPassword ? '🐵' : '🙈'}
          </span>
        </div>

        {/* Login button */}
        <div
          onClick={handleLogin}
          className="w-full p-3 bg-white text-black font-semibold rounded-md text-center cursor-pointer hover:bg-opacity-80 transition-all"
        >
          Login
        </div>

        {/* Forgot Password link */}
        <div
          onClick={toggleForgotPassword}
          className="p-3 w-full mt-4 bg-white text-black font-semibold rounded-md text-center cursor-pointer hover:bg-opacity-80 transition-all"
        >
          Forgot Password?
        </div>

        {/* Forgot Password Modal */}
        {forgotPassword && (
          <Modal
            header="Forgot Password"
            handleClose={toggleForgotPassword}
            content={<ForgotPassword />}
          />
        )}

        {/* Sign Up link */}
        <div
          onClick={() => navigate('/signup')}
          className="mt-4 text-center text-white underline cursor-pointer hover:text-gray-300 transition-all"
        >
          Don’t have an account? Sign up
        </div>

        {/* Toast Container for notifications */}
        <ToastContainer />
      </div>
    </div>
  );
};

export default Login;
