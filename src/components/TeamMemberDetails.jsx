import React from 'react'
import { Link, useParams } from 'react-router-dom'
import teamMembersData from '../data/teamMembersData'

const TeamMemberDetails = () => {
  const { memberSlug } = useParams()
  const member = teamMembersData.find((item) => item.slug === memberSlug)

  if (!member) {
    return (
      <section className='min-h-[70vh] px-4 sm:px-12 lg:px-24 xl:px-40 py-20 flex flex-col items-center justify-center text-center'>
        <h1 className='text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4'>
          Team Member Not Found
        </h1>
        <p className='text-gray-500 dark:text-gray-300 mb-8 max-w-xl'>
          The team profile you are looking for is not available right now.
        </p>
        <Link to='/#team' className='bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full transition'>
          Back to Team
        </Link>
      </section>
    )
  }

  return (
    <section className='px-4 sm:px-12 lg:px-24 xl:px-40 py-16 sm:py-20'>
      <div className='max-w-5xl mx-auto'>
        <div className='mb-6'>
          <Link to='/#team' className='inline-flex items-center gap-2 text-sky-600 dark:text-sky-300 hover:underline'>
            {'<-'} Back to Team
          </Link>
        </div>

        <article className='rounded-3xl overflow-hidden border border-sky-200 dark:border-sky-800 shadow-xl bg-white dark:bg-slate-900 mb-10'>
          <div className='bg-gradient-to-r from-cyan-600 to-sky-600 p-8 sm:p-10 text-white'>
            <div className='flex flex-col sm:flex-row items-start sm:items-center gap-6'>
              <img src={member.image} alt={member.name} className='w-24 h-24 rounded-full object-cover border-4 border-white/60' />
              <div>
                <h1 className='text-3xl sm:text-4xl font-extrabold mb-2'>{member.name}</h1>
                <p className='text-cyan-100 text-lg'>{member.title}</p>
              </div>
            </div>
          </div>

          <div className='grid md:grid-cols-3 gap-4 p-6 sm:p-8'>
            <div className='rounded-2xl border border-sky-100 dark:border-sky-800 p-5'>
              <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Department</p>
              <p className='text-lg font-semibold text-gray-800 dark:text-white'>{member.department}</p>
            </div>
            <div className='rounded-2xl border border-sky-100 dark:border-sky-800 p-5'>
              <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Experience</p>
              <p className='text-lg font-semibold text-gray-800 dark:text-white'>{member.experience}</p>
            </div>
            <div className='rounded-2xl border border-sky-100 dark:border-sky-800 p-5'>
              <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Focus</p>
              <p className='text-lg font-semibold text-gray-800 dark:text-white'>{member.focus}</p>
            </div>
          </div>
        </article>

        <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800 mb-8'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Professional Summary</h2>
          <p className='text-gray-600 dark:text-gray-300 leading-7'>{member.bio}</p>
        </article>

        <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800 mb-8'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Core Expertise</h2>
          <div className='flex flex-wrap gap-3'>
            {member.expertise.map((skill) => (
              <span key={skill} className='px-4 py-2 rounded-full text-sm font-medium bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-200 border border-sky-200 dark:border-sky-700'>
                {skill}
              </span>
            ))}
          </div>
        </article>

        <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Notable Achievements</h2>
          <ul className='space-y-3'>
            {member.achievements.map((achievement, index) => (
              <li key={index} className='flex gap-3 text-gray-600 dark:text-gray-300'>
                <span className='mt-2 h-2 w-2 rounded-full bg-sky-500' />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default TeamMemberDetails
