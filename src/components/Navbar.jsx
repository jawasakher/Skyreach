import React, { useState } from "react";
import { Link } from 'react-router-dom';
import assets from '../assets/assets';
import ThemeToggleBtn from './ThemeToggleBtn';
import { motion } from "motion/react";

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className='flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-30 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70 shadow-sm'
    >

      {/* Logo */}
      <Link to='/' className='text-2xl sm:text-3xl font-bold tracking-wide cursor-pointer'>
        <span className='bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]'>
          SkyReach
        </span>
      </Link>

      {/* Desktop Links */}
      <div className='hidden sm:flex items-center gap-8 text-gray-700 dark:text-white text-sm font-medium'>
        <a href="/#hero" className='hover:text-sky-400 transition'>Home</a>
        <a href="/#services" className='hover:text-sky-400 transition'>Services</a>
        <a href="/#our-work" className='hover:text-sky-400 transition'>Our Work</a>
        <a href="/#team" className='hover:text-sky-400 transition'>Our Team</a>
        <a href="/#contact-us" className='hover:text-sky-400 transition'>Contact Us</a>
      </div>

      {/* Right Controls */}
      <div className='flex items-center gap-4 sm:gap-6'>
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />

        {/* Mobile Menu Button */}
        <img 
          src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} 
          alt="Menu"  
          onClick={() => setSidebarOpen(true)} 
          className='w-8 sm:hidden cursor-pointer' 
        />

        <a href="/#contact-us" className='hidden sm:flex items-center gap-2 bg-sky-400 text-white px-6 py-2 rounded-full hover:scale-105 transition-all'>
          Connect <img src={assets.arrow_icon} width={14} alt='Arrow'/>
        </a>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 bottom-0 right-0 w-64 bg-gradient-to-b from-sky-300 via-sky-500 to-cyan-600 dark:from-slate-900 dark:via-sky-950 dark:to-slate-800 text-slate-900 dark:text-sky-100 p-6 flex flex-col gap-6 transform transition-transform duration-300 ease-in-out border-l border-sky-200 dark:border-sky-800 shadow-2xl ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <img 
          src={assets.close_icon} 
          alt="Close menu" 
          className='w-5 self-end cursor-pointer' 
          onClick={() => setSidebarOpen(false)} 
        />

        <a href="/#hero" onClick={() => setSidebarOpen(false)} className='text-lg font-semibold text-slate-900 dark:text-sky-100 hover:text-slate-800 dark:hover:text-white hover:underline'>Home</a>
        <a href="/#services" onClick={() => setSidebarOpen(false)} className='text-lg font-semibold text-slate-900 dark:text-sky-100 hover:text-slate-800 dark:hover:text-white hover:underline'>Services</a>
        <a href="/#our-work" onClick={() => setSidebarOpen(false)} className='text-lg font-semibold text-slate-900 dark:text-sky-100 hover:text-slate-800 dark:hover:text-white hover:underline'>Our Work</a>
        <a href="/#team" onClick={() => setSidebarOpen(false)} className='text-lg font-semibold text-slate-900 dark:text-sky-100 hover:text-slate-800 dark:hover:text-white hover:underline'>Our Team</a>
        <a href="/#contact-us" onClick={() => setSidebarOpen(false)} className='text-lg font-semibold text-slate-900 dark:text-sky-100 hover:text-slate-800 dark:hover:text-white hover:underline'>Contact Us</a>
      </div>

    </motion.div>
  )
}

export default Navbar;