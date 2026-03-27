import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import {motion} from 'motion/react'

const OurWork = () => {

    const workData =[
        {
            title: 'E-commerce Growth Campaign',
            description: 'We helped an online store increase its revenue by 3x in just 90 days through targeted ad campaigns,conversion optimization, and data-driven strategy.',
            Image: assets.work_mobile_app
        },
        {
            title: 'SaaS Lead Generation',
            description: 'We built a complete funnel including landing pages, paid ads, and email automation to generate consistent, high-quality leads.',
            Image: assets.work_dashboard_management
        },
        {
            title: 'Brand Identity & Website Launch',
            description: 'we created a full brand identity and modern website for a startup, helping them launch with a strong and memorable presence.',
            Image: assets.work_fitness_app
        },
    ]
  return (
    <motion.div
    initial="hidden"
     whileInView="visible"
     transition={{ staggerChildren: 0.2}}
     viewport={{ once: true }}
    id='our-work' className='flex flex-col items-center gap-7 px-4 sm:px-12
    lg:px-24 xl:px-40 pt-30 text-gray-700
     dark:text-white'>
      <Title title='Our latest work' desc='We turn ideas into powerful marketing that grows your brand.' />

      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl'>
 
      {
       workData.map((work, index)=>(
        <motion.div
        
        initial={{ opacity: 0, y:30 }}
     whileInView={{ opacity: 1, y:0 }}
     transition={{ duration: 0.5, delay:index * 0.2}}
     viewport={{ once: true }}
         key={index} className='hover:scale-102 duration-500
        transition-all cursor-pointer'>
            <img src={work.Image}  className='w-full rounded-xl' alt="" />
            <h3 className='mt-3 mb-2 text-lg font-semibold'>{work.title}</h3>
            <p className='text-sm opacity-60 w-5/6'>{work.description}</p>

        </motion.div>
       ))


      }

      </div>
    </motion.div>
  )
}

export default OurWork
