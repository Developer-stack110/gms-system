import React, { useState, useEffect, useRef } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import ErrorIcon from '@mui/icons-material/Error';
import ReportIcon from '@mui/icons-material/Report';
import { Link } from 'react-router-dom';


const Dashboard = () => {
  
  const [accordianDashboard, setAccordianDashboard] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (accordianDashboard && !ref.current && !ref.current.contains(event.target)) {
        setAccordianDashboard(true);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [accordianDashboard]);

  const handleOnClickMenu = (value) => {
    sessionStorage.setItem('func', value);
  };

  return (  
    <div className='w-[100vw]'>
     
      <div 
        className='w-full h-screen text-black p-5 relative' 
        style={{
          backgroundImage: "url('https://t4.ftcdn.net/jpg/03/07/68/35/360_F_307683544_gkv26ofAsiZ0Xc1XDi6QeUVmEGVhsoTP.jpg')", // Replace with your transparent image URL
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
     <div className='w-full bg-slate-600 text-white rounded-lg flex items-center p-3 relative'>

{/* Menu Icon - Left */}
<MenuIcon
  sx={{ cursor: "pointer" }}
  onClick={() => {
    setAccordianDashboard(prev => !prev);
    alert("Welcome to the Fitness Tracking System. Monitor Memberships, and manage member progress easily!");
  }}
  className='z-10'
/>

{/* Center Heading */}
<h1 className='absolute left-1/2 transform -translate-x-1/2 text-lg font-bold'>
  Fitness Tracking System
</h1>

{/* User Icon - Right */}
<img
  className='w-8 h-8 rounded-3xl border-2 ml-auto'
  src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4TZ0C9fDQzXLzxHA-vg0erCPwq-96pBq2KA&s'
  alt='User Icon'
/>
</div>


        <div className='mt-5 pt-5 bg-transparent grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full pb-5 overflow-x-auto h-[90%]'>


             {/* Joined Members Card blocks */}
             <Link to={'/member'} onClick={() => handleOnClickMenu("joinedMembers")} className='w-full h-fit border-2 bg-white rounded-lg cursor-pointer'>
            <div className='h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'></div>
            <div className='py-9 px-7 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white'>
              <PeopleAltIcon sx={{ color: "green", fontSize: "50px" }} />
              <p className='text-xl my-3 font-semibold '>Joined Members</p>
            </div>
          </Link>

          {/* Monthly Joined Card */}
             <Link to={'/specific/monthly Joined'} onClick={() => handleOnClickMenu("monthlyJoined")} className='w-full h-fit border-2 bg-white rounded-lg cursor-pointer'>
            <div className='h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'></div>
            <div className='py-9 px-7 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white'>
              <SignalCellularAltIcon sx={{ color: "green", fontSize: "50px" }} />
              <p className='text-xl my-3 font-semibold '>Monthly Joined</p>
            </div>
          </Link>

             {/* Expiring Within 3 Days Card */}
             <Link to={'/specific/expire-with-in-3-days'} onClick={() => handleOnClickMenu("threeDaysExpire")} className='w-full h-fit border-2 bg-white rounded-lg cursor-pointer'>
            <div className='h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'></div>
            <div className='py-9 px-7 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white'>
              <AccessAlarmIcon sx={{ color: "blue", fontSize: "50px" }} />
              <p className='text-xl my-3 font-semibold'>Expiring Within 3 Days</p>
            </div>
          </Link>


          {/* Expiring Within 4-7 Days Card */}
          <Link to={'/specific/expire-with-in-4-7-days'} onClick={() => handleOnClickMenu("fourToSevenDaysExpire")} className='w-full h-fit border-2 bg-white rounded-lg cursor-pointer'>
            <div className='h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'></div>
            <div className='py-9 px-7 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white'>
              <AccessAlarmIcon sx={{ color: "red", fontSize: "50px" }} />
              <p className='text-xl my-3 font-semibold'>Expiring Within 4-7 Days</p>
            </div>
          </Link>

       
          {/* Expired Card */}
          <Link to={'/specific/expired'} onClick={() => handleOnClickMenu("expired")} className='w-full h-fit border-2 bg-white rounded-lg cursor-pointer'>
            <div className='h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'></div>
            <div className='py-9 px-7 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white'>
              <ErrorIcon sx={{ color: "red", fontSize: "50px" }} />
              <p className='text-xl my-3 font-semibold'>Expired</p>
            </div>
          </Link>

       

          {/* Inactive Members Card */}
          <Link to={'/specific/inactive-members'} onClick={() => handleOnClickMenu("inactiveMembers")} className='w-full h-fit border-2 bg-white rounded-lg cursor-pointer'>
            <div className='h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'></div>
            <div className='py-9 px-7 flex-col justify-center items-center w-full text-center rounded-b-lg hover:bg-slate-900 hover:text-white'>
              <ReportIcon sx={{ color: "gray", fontSize: "50px" }} />
              <p className='text-xl my-3 font-semibold'>Inactive Members</p>
            </div>
          </Link>

          <div className='absolute bottom-4  w-[97%] bg-black text-white text-center py-2 rounded-xl'>
          Contact Technical Support: 7574008876
        </div>

        </div>

        {/* Technical Error Message */}
      
      </div>
    </div>
  );
};

export default Dashboard;
