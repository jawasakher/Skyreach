import React from 'react'
import { useNavigate } from 'react-router-dom'
import Title from './Title'
import teamMembersData from '../data/teamMembersData'
import { motion } from 'framer-motion'

const Teams = () => {
  const navigate = useNavigate()

  return (
    <motion.div
      id='team'
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className='flex flex-col items-center gap-10 px-4 sm:px-12 lg:px-24 xl:px-40 pt-20 text-gray-800 dark:text-white'
    >
      {/* Section Title */}
      <Title 
        title='Meet the Team'
        desc='A passionate team of digital experts dedicated to elevating your brand.'
      />

      {/* Team Members Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-6xl'>
        {teamMembersData.map((team, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className='flex flex-col items-center text-center p-6 rounded-2xl bg-sky-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300'
            onClick={() => navigate(`/team/${team.slug}`)}
          >
            <img 
              src={team.image} 
              alt={team.name} 
              className='w-20 h-20 rounded-full border-2 border-sky-300 dark:border-purple-500 object-cover mb-4'
            />
            <h3 className='font-semibold text-lg mb-1 hover:text-sky-400 transition-colors duration-300'>
              {team.name}
            </h3>
            <p className='text-gray-600 dark:text-gray-300 text-sm'>{team.title}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default Teams
