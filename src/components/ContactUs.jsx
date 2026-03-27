import React, { useState } from 'react';
import assets from '../assets/assets';
import Title from './Title';
import { motion } from 'motion/react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <motion.div
      id="contact-us"
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      className="flex flex-col items-center gap-10 px-4 sm:px-12 lg:px-24 xl:px-40 pt-24 text-gray-700 dark:text-white"
    >
      <Title 
        title="Reach Out to Us" 
        desc="Connect with us to boost your reach, attract more customers, and increase your sales." 
        center
      />

      <motion.form
        initial={{ opacity: 0, y:30 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ duration: 0.6, delay:0.3 }}
        viewport={{ once: true }}
        onSubmit={handleSubmit} 
        className="grid sm:grid-cols-2 gap-5 max-w-2xl w-full"
      >
        {/* Name */}
        <div>
          <label className="mb-2 text-sm font-medium block">Your Name</label>
          <div className="flex items-center gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus-within:ring-2 focus-within:ring-sky-400 transition">
            <img src={assets.person_icon} alt="" className="w-5 h-5"/>
            <input 
              type="text" 
              name="name" 
              placeholder="Enter your name" 
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full text-sm bg-transparent outline-none text-gray-700 dark:text-gray-200"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 text-sm font-medium block">Your Email</label>
          <div className="flex items-center gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus-within:ring-2 focus-within:ring-sky-400 transition">
            <img src={assets.mail_icon} alt="" className="w-5 h-5"/>
            <input 
              type="email" 
              name="email" 
              placeholder="Enter your email" 
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full text-sm bg-transparent outline-none text-gray-700 dark:text-gray-200"
            />
          </div>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label className="mb-2 text-sm font-medium block">Your Message</label>
          <textarea
            name="message"
            placeholder="Enter your message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full p-3 text-sm border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 resize-none focus:ring-2 focus:ring-sky-400 transition text-gray-700 dark:text-gray-200"
          />
        </div>

        {/* Submit Button */}
        <div className="sm:col-span-2 flex justify-center">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-sky-400 hover:bg-sky-500 text-white font-medium px-8 py-3 rounded-full shadow-lg transition-all duration-300"
          >
            Send Message
          </motion.button>
        </div>
      </motion.form>
    </motion.div>
  );
};

export default ContactUs;