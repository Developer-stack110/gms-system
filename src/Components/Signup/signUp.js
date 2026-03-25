import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './signUp.css';
import axios from 'axios';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SignUp = () => {
  const [loaderImage, setLoaderImage] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [inputField, setInputField] = useState({
    gymName: '',
    email: '',
    userName: '',
    password: '',
    profilePic:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkz70XxIxqb7ZBdeO2TQbR0d3p_U9nOmmMpw&s',
  });

  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleOnchange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const uploadImage = async (event) => {
    setLoaderImage(true);
    const files = event.target.files;
    if (!files || files.length === 0) {
      toast.error('Please select an image.');
      setLoaderImage(false);
      return;
    }

    const data = new FormData();
    data.append('file', files[0]);
    data.append('upload_preset', 'gym-management');

    try {
      const response = await axios.post(
        'https://api.cloudinary.com/v1_1/dyfd4v6vg/image/upload',
        data
      );
      setInputField({ ...inputField, profilePic: response.data.url });
      toast.success('Image uploaded successfully!');
    } catch (err) {
      toast.error('Image upload failed.');
    } finally {
      setLoaderImage(false);
    }
  };

  const handleRegister = async () => {
    if (!inputField.email || !inputField.gymName || !inputField.userName || !inputField.password) {
      toast.error('Please fill all required fields.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:3000/auth/register',
        inputField
      );
      toast.success(response.data.message || 'Registered successfully!');
  
      // Navigate to /login after a short delay
      setTimeout(() => {
        navigate('/login');
      }, 2000); // Wait 2 seconds to show the toast
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Registration failed';
      toast.error(errorMessage);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{
        backgroundImage: 'url("https://img.freepik.com/premium-photo/workout-gym-fitness-equipments-background-with-copy-space-text_916191-122291.jpg")', // Replace this URL with your image URL
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div
        className={`w-full max-w-md p-8 bg-black bg-opacity-60  border border-white border-opacity-20 backdrop-blur-lg rounded-xl shadow-xl transition-all duration-1000 ease-in-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h2 className="text-white text-3xl font-bold text-center mb-6">Register</h2>

        <input
          type="email"
          value={inputField.email}
          onChange={(e) => handleOnchange(e, 'email')}
          className="w-full mb-4 p-3 rounded-md bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
          placeholder="Enter Email"
        />

        <input
          type="text"
          value={inputField.gymName}
          onChange={(e) => handleOnchange(e, 'gymName')}
          className="w-full mb-4 p-3 rounded-md bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
          placeholder="Enter Gym Name"
        />

        <input
          type="text"
          value={inputField.userName}
          onChange={(e) => handleOnchange(e, 'userName')}
          className="w-full mb-4 p-3 rounded-md bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
          placeholder="Enter Username"
        />

        <div className="relative mb-4">
          <input
            type={showPassword ? 'text' : 'password'}
            value={inputField.password}
            onChange={(e) => handleOnchange(e, 'password')}
            className="w-full p-3 pr-10 rounded-md bg-transparent border border-white text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter Password"
          />
          <span
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-xl"
            role="button"
            aria-label="Toggle password visibility"
          >
            {showPassword ? '🐵' : '🙈'}
          </span>
        </div>

        <input
          type="file"
          onChange={(e) => uploadImage(e)}
          className="w-full mb-4 text-white file:bg-white file:text-black file:border-none file:rounded-md file:px-4 file:py-2"
        />

        {loaderImage && (
          <Stack sx={{ width: '100%', color: 'grey.500' }} spacing={2}>
            <LinearProgress color="secondary" />
          </Stack>
        )}

        <img
          src={inputField.profilePic}
          alt="Profile"
          className="mb-4 h-[100px] w-[150px] mx-auto rounded-md object-cover"
        />

        <button
          className="w-full p-3 bg-white text-black font-semibold rounded-md hover:bg-opacity-80 transition"
          onClick={handleRegister}
        >
          Register
        </button>

        <p
          onClick={() => navigate('/login')}
          className="mt-4 text-center text-white underline cursor-pointer hover:text-gray-300 transition"
        >
          Already have an account? Login
        </p>

        <ToastContainer />
      </div>
    </div>
  );
};

export default SignUp;
