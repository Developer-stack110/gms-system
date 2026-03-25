import React, { useState, useEffect } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import GroupIcon from '@mui/icons-material/Group';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Drawer, IconButton } from '@mui/material';

const Sidebar = () => {
  const [greeting, setGreeting] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning🌞');
    else if (hour < 18) setGreeting('Good Afternoon☀️');
    else if (hour < 21) setGreeting('Good Evening🌄');
    else setGreeting('Good Night🥱');
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  return (
    <>
      <IconButton onClick={toggleDrawer} color="primary" aria-label="open drawer">
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer}
        PaperProps={{
          sx: {
            backgroundColor: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(10px)',
            width: '320px',
            color: 'white'
          }
        }}
      >
        <div className="h-full p-5 font-extralight">
          <div className="text-center text-3xl mb-4">
            {localStorage.getItem('gymName')}
          </div>

          <div className="flex justify-center my-5">
            <div className="w-[100px] h-[100px] rounded-full overflow-hidden">
              <img
                alt="gym pic"
                className="w-full h-full object-cover"
                src={localStorage.getItem("gymPic")}
              />
            </div>
          </div>

          <div className="text-2xl">{greeting}</div>
          <div className="text-xl mt-1 font-semibold">admin</div>

          <div className="mt-5 py-2 border-t-2 border-gray-200">
            <Link to="/dashboard">
              <div className={`flex items-center gap-2 text-xl font-semibold bg-slate-800 p-3 mt-3 rounded-xl cursor-pointer hover:bg-gradient-to-r hover:from-indigo-500 hover:via-blue-500 ${location.pathname === '/dashboard' ? 'bg-indigo-500' : ''}`}>
                <HomeIcon />
                <span>Dashboard</span>
              </div>
            </Link>

            <Link to="/member">
              <div className={`flex items-center gap-2 text-xl font-semibold bg-slate-800 p-3 mt-3 rounded-xl cursor-pointer hover:bg-gradient-to-r hover:from-indigo-500 hover:via-blue-500 ${location.pathname === '/member' ? 'bg-indigo-500' : ''}`}>
                <GroupIcon />
                <span>Members</span>
              </div>
            </Link>

            <div onClick={handleLogout} className="flex items-center gap-2 text-xl font-semibold bg-slate-800 p-3 mt-3 rounded-xl cursor-pointer hover:bg-gradient-to-r hover:from-indigo-500 hover:via-blue-500">
              <LogoutIcon />
              <span>Logout</span>
            </div>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default Sidebar;
