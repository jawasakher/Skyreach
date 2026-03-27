
import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "framer-motion"

const servicesData = [
  {
    title: 'SEO Optimization',
    description: 'Boost visibility and rank higher on search engines.',
    icon: assets.ads_icon,
    color: 'bg-sky-100 text-sky-600'
  },
  {
    title: 'Performance Marketing',
    description: 'Turn ad spend into measurable growth and ROI.',
    icon: assets.social_icon,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    title:'Branding & Identity',
    description:'Craft a brand that leaves a lasting impression.',
    icon: assets.content_icon,
    color: 'bg-pink-100 text-pink-600'
  },
  {
    title: 'Web Design & Development',
    description: 'Design websites that convert visitors into customers.',
    icon: assets.marketing_icon,
    color: 'bg-green-100 text-green-600'
  },
] 

const Services = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.2 }}
      id='services'
      className='relative flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white'
    >

      {/* Background Decoration */}
      <img src={assets.bgImage2} alt="" className='absolute -top-28 -left-20 -z-10 dark:hidden opacity-30'/>

      {/* Section Title */}
      <div className="text-center mt-12">
        <Title 
          title='Our Expertise' 
          desc='We accelerate business growth with data-driven marketing, strategic branding, and high-converting digital experiences.' 
        />
      </div>

      {/* Services Cards */}
      <motion.div
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 w-full'
      >
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            className={`flex flex-col items-center text-center p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2 bg-white dark:bg-gray-800`}
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.6, delay: index*0.2 }}
          >
            <div className={`p-4 rounded-full mb-4 ${service.color}`}>
              <img src={service.icon} alt={service.title} className='w-10 h-10'/>
            </div>
            <h4 className='font-semibold text-lg mb-2'>{service.title}</h4>
            <p className='text-gray-500 dark:text-gray-300 text-sm'>{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Services