
import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "motion/react"


const Services = () => {
  const servicesData = [
    {
      title: 'SEO Optimization',
      description: 'Rank higher. Get discovered. Grow organically.',
      icon: assets.ads_icon
    },
    {
      title: 'Performance Marketing',
      description: 'We turn ad spend into measurable growth.',
      icon: assets.social_icon
    },
    {
      title:'Branding & Identity',
      description:'Build a brand people remember.',
      icon: assets.content_icon
    },
    {
      title: 'Web Design & Development',
      description: 'We design websites that convert, not just look good.',
      icon: assets.marketing_icon
    },
  ] 

  return (
    <motion.div
     initial="hidden"
     whileInView="visible"
     transition={{ staggerChildren: 0.2}}
     viewport={{ once: true }}
    id='services' className='relative flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white'>
      
      
      <img src={assets.bgImage2} alt="" className='absolute -top-28 -left-20 -z-1 dark:hidden'/>

      
      <div className="text-center mt-12">
        <Title 
          title='How can we help?' 
          desc='We help businesses grow faster through data-driven marketing, powerful branding, and high-converting' 
        />
      </div>

      
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 w-full justify-center'>
        {servicesData.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>
    </motion.div>
  )
}

export default Services