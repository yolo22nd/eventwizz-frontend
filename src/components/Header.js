import React, { useContext, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import e from '../assets/e.png';

function SidebarContent() {
  return (
    <div className="bg-slate-900/95 backdrop-blur-xl text-white w-64 h-screen fixed top-0 left-0 z-[100] border-r border-slate-700 shadow-2xl transition-all duration-300">
      <ul className='mt-20 flex flex-col gap-2'>
        <li className='p-4 hover:bg-slate-800 cursor-pointer transition-colors border-l-4 border-transparent hover:border-cyan-500'>Profile</li>
        <li className='p-4 hover:bg-slate-800 cursor-pointer transition-colors border-l-4 border-transparent hover:border-cyan-500'>Events</li>
        <li className='p-4 hover:bg-slate-800 cursor-pointer transition-colors border-l-4 border-transparent hover:border-cyan-500'>Settings</li>
      </ul>
    </div>
  );
}

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div>
      <MenuOutlinedIcon className="mr-4 cursor-pointer text-cyan-400 hover:text-white transition-colors" onClick={toggleSidebar} />
      {isOpen && <SidebarContent />}
      {isOpen && (
        <CloseOutlinedIcon
          className="mr-4 cursor-pointer z-[101] absolute top-6 left-52 text-white hover:text-red-400 transition-colors"
          onClick={toggleSidebar}
        />
      )}
    </div>
  );
}

const Header = () => {
  const { user, logOutUser } = useContext(AuthContext);
  const [searchInput, setSearchInput] = useState("");

  const handleChange = (e) => {
    e.preventDefault();
    setSearchInput(e.target.value);
  };

  return (
    <AppBar position="fixed" elevation={0} sx={{ background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
      <Toolbar className='min-h-[80px]'>
        <Sidebar />
        
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          <div className='flex items-center gap-3'>
            <img src={e} alt="" className='w-10 h-10 border-2 border-cyan-500 rounded-full shadow-lg shadow-cyan-500/20' />
            <h1 className='text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
              EventWizz
            </h1>
          </div>
        </Box>

        <div className="relative flex items-center bg-slate-800/50 rounded-full border border-slate-600 focus-within:border-cyan-500 focus-within:ring-1 focus-within:ring-cyan-500 transition-all duration-300 px-4 py-2 mr-6 w-96">
          <SearchOutlinedIcon className='text-slate-400 mr-2' fontSize='small' />
          <input
            type="text"
            placeholder="Search events..."
            onChange={handleChange}
            value={searchInput}
            className='bg-transparent border-none outline-none text-sm text-white w-full placeholder-slate-400'
          />
        </div>

        {user ? (
          <Button 
            onClick={logOutUser}
            className="normal-case px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-red-500/30 transition-all transform hover:-translate-y-0.5"
          >
            Logout
          </Button>
        ) : (
          <Button 
            component={RouterLink} 
            to="/login"
            className="normal-case px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
          >
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;