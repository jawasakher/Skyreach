import React from 'react'
import { motion } from 'motion/react'

const Footer = ({ theme }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y:50 }}
      whileInView={{ opacity: 1, y:0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className='bg-slate-50 dark:bg-gray-900 pt-14 mt-24 px-6 sm:px-10 lg:px-24 xl:px-40'
    >

      {/* footer top */}
      <div className='flex justify-between lg:items-center max-lg:flex-col gap-12'>

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x:0 }}
          transition={{ duration: 0.6, delay:0.2}}
          viewport={{ once: true }}
          className='space-y-6 text-sm text-gray-700 dark:text-gray-400'
        >
          
          {/* LOGO */}
          <h2 className='text-2xl sm:text-3xl font-bold tracking-wide'>
            <span className='bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]'>
              SkyReach
            </span>
          </h2>

          <p className='max-w-md leading-relaxed'>
            We build scalable marketing systems that drive growth, elevate brands, 
            and deliver measurable impact across digital channels.
          </p>

          {/* NAV */}
          <ul className='flex flex-wrap gap-6 text-sm'>
            <li><a className='hover:text-sky-400 transition' href="#hero">Home</a></li>
            <li><a className='hover:text-sky-400 transition' href="#services">Services</a></li>
            <li><a className='hover:text-sky-400 transition' href="#our-work">Our Work</a></li>
            <li><a className='hover:text-sky-400 transition' href="#team">Our Team</a></li> {/* زر Our Team */}
            <li><a className='hover:text-sky-400 transition' href="#contact">Contact</a></li>
          </ul>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x:30 }}
          whileInView={{ opacity: 1, x:0 }}
          transition={{ duration: 0.6, delay:0.3 }}
          viewport={{ once: true }}
          className='text-gray-600 dark:text-gray-400 max-w-md w-full'
        >

          <h3 className='font-semibold text-lg'>
            Subscribe to our newsletter
          </h3>

          <p className='text-sm mt-2 mb-6 leading-relaxed'>
            Get insights, growth strategies, and marketing trends delivered weekly.
          </p>

          <div className='flex gap-2 text-sm'>
            <input
              type="email"
              placeholder='Enter your email'
              className='flex-1 p-3 rounded-lg outline-none bg-transparent border border-gray-300 dark:border-gray-600 focus:border-sky-400 transition'
            />

            <button className='bg-sky-400 hover:bg-sky-500 text-white rounded-lg px-6 transition'>
              Subscribe
            </button>
          </div>

        </motion.div>

      </div>

      <hr className='border-gray-300 dark:border-gray-700 my-10'/>

      {/* footer bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4}}
        viewport={{ once: true }}
        className='pb-6 text-sm text-gray-500 flex justify-center sm:justify-between items-center gap-4 flex-wrap'
      >
        <p>© 2026 SkyReach. All rights reserved.</p>

        <div className='flex items-center gap-5'>
          <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" className='w-5 hover:opacity-70 cursor-pointer' alt="Instagram" />
          <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" className='w-5 hover:opacity-70 cursor-pointer' alt="Facebook" />
          <img src="https://cdn-icons-png.flaticon.com/512/145/145807.png" className='w-5 hover:opacity-70 cursor-pointer' alt="LinkedIn" />
          <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" className='w-5 hover:opacity-70 cursor-pointer' alt="Twitter" />
        </div>
      </motion.div>

    </motion.div>
  )
}

export default Footer
