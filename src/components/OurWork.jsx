import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import workData from '../data/workData'

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" }
  })
}

const OurWork = () => {
  const navigate = useNavigate()

  return (
    <section
      id="our-work"
      className='px-4 sm:px-12 lg:px-24 xl:px-40 pt-24 w-full text-center'
    >

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className='max-w-3xl mx-auto mb-12'
      >
        <h2 className='text-4xl sm:text-5xl font-bold mb-4 text-gray-800 dark:text-white'>
          Our Latest Work
        </h2>
        <p className='text-gray-500 dark:text-gray-300 text-base sm:text-lg'>
          We create high-impact marketing strategies that deliver measurable growth and premium brand experiences.
        </p>
      </motion.div>

      {/* WORK CARDS */}
      <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 w-full'>
        {workData.map((work, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onClick={() => navigate(`/our-work/${work.slug}`)}
            whileHover={{
              rotateX: -5,
              rotateY: 5,
              scale: 1.03
            }}
            transition={{ type: "spring", stiffness: 200 }}
            className='group relative rounded-2xl overflow-hidden 
            bg-sky-50 dark:bg-sky-900/40 
            border border-sky-200 dark:border-sky-700 
            shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer'
          >
            {/* IMAGE */}
            <div className='relative h-56 overflow-hidden'>
              <motion.img
                src={work.heroImage}
                alt={work.title}
                className='w-full h-full object-cover'
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.7 }}
              />

              {/* OVERLAY */}
              <div className='absolute inset-0 bg-gradient-to-t 
              from-sky-700/60 via-sky-500/20 to-transparent 
              opacity-0 group-hover:opacity-100 transition duration-500' />

              {/* BUTTON */}
              <div className='absolute inset-0 flex items-center justify-center 
              opacity-0 group-hover:opacity-100 transition duration-500'>
                <motion.button
                  className='bg-white text-sky-600 px-5 py-2 rounded-full font-semibold shadow-lg'
                  whileHover={{ scale: 1.1 }}
                >
                  View Case Study
                </motion.button>
              </div>
            </div>

            {/* CONTENT */}
            <motion.div
              className='p-5 flex flex-col h-[180px]'
              whileHover={{ y: -5 }}
            >
              <h3 className='text-lg font-semibold mb-2 
              text-sky-700 dark:text-sky-300 
              group-hover:text-sky-500 transition'>
                {work.title}
              </h3>

              <p className='text-sm text-gray-600 dark:text-gray-300 flex-1'>
                {work.description}
              </p>

              {/* LINE */}
              <div className='h-[2px] w-0 bg-sky-500 mt-4 
              group-hover:w-full transition-all duration-500' />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default OurWork