import React, { useState } from 'react';
import Loader from '../Loader/loader';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const ForgotPassword = () => {
  const [emailSubmit, setEmailSubmit] = useState(false);
  const [otpValidate, setOtpValidate] = useState(false);
  const [loader, setLoader] = useState(false);
  const [contentVal, setContentValue] = useState("Submit Your Email");
  const [inputField, setInputField] = useState({ email: "", otp: "", newPassword: "" });

  const handleSubmit = () => {
    if (!emailSubmit) {
      sendOtp();
    } else if (emailSubmit && !otpValidate) {
      verifyOTP();
    } else {
      changePassword();
    }
  };

  const changePassword = async () => {
    setLoader(true);
    try {
      const response = await axios.post('http://localhost:3000/auth/reset-password', {
        email: inputField.email,
        newPassword: inputField.newPassword
      });
      toast.success(response.data.message);
    } catch (err) {
      toast.error("Some technical issue while resetting password");
      console.error(err);
    } finally {
      setLoader(false);
    }
  };

  const verifyOTP = async () => {
    setLoader(true);
    try {
      const response = await axios.post('http://localhost:4000/auth/reset-password/checkOtp', {
        email: inputField.email,
        otp: inputField.otp
      });
      setOtpValidate(true);
      setContentValue("Submit Your New Password");
      toast.success(response.data.message);
    } catch (err) {
      toast.error("Invalid OTP");
      console.error(err);
    } finally {
      setLoader(false);
    }
  };

  const sendOtp = async () => {
    setLoader(true);
    try {
      const response = await axios.post('http://localhost:4000/auth/reset-password/sendOtp', {
        email: inputField.email
      });
      setEmailSubmit(true);
      setContentValue("Submit Your OTP");
      toast.success(response.data.message);
    } catch (err) {
      toast.error("Some technical issue while sending OTP");
      console.error(err);
    } finally {
      setLoader(false);
    }
  };

  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };

  return (
    <div className='h-[50vh] w-full'>
      <div className='w-full mb-4'>
        <div className='mb-4'>
          <label className='block mb-2 font-medium'>Enter your Email</label>
          <input
            type='email'
            value={inputField.email}
            onChange={(event) => handleOnChange(event, "email")}
            className='w-full h-[45px] p-2 rounded-lg border-2 border-slate-400'
            placeholder='Enter Email'
          />
        </div>

        {emailSubmit && (
          <div className='mb-5'>
            <label className='block mb-2 font-medium'>Enter Your OTP</label>
            <input
              type='text'
              value={inputField.otp}
              onChange={(event) => handleOnChange(event, "otp")}
              className='w-full h-[45px] p-2 rounded-lg border-2 border-slate-400'
              placeholder='Enter OTP'
            />
          </div>
        )}

        {otpValidate && (
          <div className='mb-5'>
            <label className='block mb-2 font-medium'>Enter Your New Password</label>
            <input
              type='password'
              value={inputField.newPassword}
              onChange={(event) => handleOnChange(event, "newPassword")}
              className='w-full h-[45px] p-2 rounded-lg border-2 border-slate-400'
              placeholder='Enter new password'
            />
          </div>
        )}

        <div
          className='bg-slate-800 text-white w-full p-3 rounded-lg text-center font-semibold cursor-pointer border-2 hover:bg-white hover:text-black transition-all'
          onClick={handleSubmit}
        >
          {contentVal}
        </div>

        {loader && <Loader />}
        <ToastContainer />
      </div>
    </div>
  );
};

export default ForgotPassword;