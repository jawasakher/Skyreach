import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import workData from '../data/workData'

const ProjectDetails = () => {
  const { projectSlug } = useParams()
  const project = workData.find((item) => item.slug === projectSlug)

  if (!project) {
    return (
      <section className='min-h-[70vh] px-4 sm:px-12 lg:px-24 xl:px-40 py-20 flex flex-col items-center justify-center text-center'>
        <h1 className='text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4'>
          Project Not Found
        </h1>
        <p className='text-gray-500 dark:text-gray-300 mb-8 max-w-xl'>
          This case study is not available right now. You can go back and explore the available projects.
        </p>
        <Link
          to='/#our-work'
          className='bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full transition'
        >
          Back to Projects
        </Link>
      </section>
    )
  }

  return (
    <section className='px-4 sm:px-12 lg:px-24 xl:px-40 py-16 sm:py-20'>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='max-w-6xl mx-auto'
      >
        <div className='mb-6'>
          <Link
            to='/#our-work'
            className='inline-flex items-center gap-2 text-sky-600 dark:text-sky-300 hover:underline'
          >
            {'<-'} Back to Projects
          </Link>
        </div>

        <div className='relative overflow-hidden rounded-3xl border border-sky-200 dark:border-sky-800 shadow-xl mb-10'>
          <img
            src={project.heroImage}
            alt={project.title}
            className='w-full h-[280px] sm:h-[420px] object-cover'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-sky-900/75 via-sky-800/20 to-transparent' />

          <div className='absolute left-0 right-0 bottom-0 p-6 sm:p-10 text-white'>
            <p className='text-sm uppercase tracking-[0.22em] text-sky-100 mb-2'>
              Case Study
            </p>
            <h1 className='text-3xl sm:text-5xl font-extrabold leading-tight max-w-4xl'>
              {project.title}
            </h1>
            <p className='mt-4 max-w-3xl text-sky-50/95'>
              {project.description}
            </p>
          </div>
        </div>

        <div className='grid lg:grid-cols-3 gap-6 mb-10'>
          <div className='bg-white dark:bg-slate-900 border border-sky-100 dark:border-sky-800 rounded-2xl p-6'>
            <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Client</p>
            <p className='text-xl font-semibold text-gray-800 dark:text-white'>{project.client}</p>
          </div>
          <div className='bg-white dark:bg-slate-900 border border-sky-100 dark:border-sky-800 rounded-2xl p-6'>
            <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Category</p>
            <p className='text-xl font-semibold text-gray-800 dark:text-white'>{project.category}</p>
          </div>
          <div className='bg-white dark:bg-slate-900 border border-sky-100 dark:border-sky-800 rounded-2xl p-6'>
            <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Duration</p>
            <p className='text-xl font-semibold text-gray-800 dark:text-white'>{project.duration}</p>
          </div>
        </div>

        <div className='grid lg:grid-cols-2 gap-8 mb-10'>
          <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800'>
            <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Challenge</h2>
            <p className='text-gray-600 dark:text-gray-300 leading-7'>{project.challenge}</p>
          </article>

          <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800'>
            <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Strategic Approach</h2>
            <ul className='space-y-3'>
              {project.strategy.map((item, index) => (
                <li key={index} className='flex gap-3 text-gray-600 dark:text-gray-300'>
                  <span className='mt-2 h-2 w-2 rounded-full bg-sky-500' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800 mb-10'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-5'>Execution Timeline</h2>
          <div className='grid sm:grid-cols-2 gap-4'>
            {project.executionTimeline.map((step, index) => (
              <div
                key={index}
                className='rounded-xl border border-sky-200/80 dark:border-sky-700 p-4 bg-sky-50/60 dark:bg-slate-800/60'
              >
                <p className='text-gray-700 dark:text-gray-200'>{step}</p>
              </div>
            ))}
          </div>
        </article>

        <article className='mb-10'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-5'>Impact and Results</h2>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
            {project.results.map((result, index) => (
              <div
                key={index}
                className='rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 p-6 text-white shadow-lg'
              >
                <p className='text-3xl font-extrabold mb-1'>{result.value}</p>
                <p className='text-sm text-sky-100'>{result.label}</p>
              </div>
            ))}
          </div>
        </article>

        <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800 mb-10'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Tool Stack</h2>
          <div className='flex flex-wrap gap-3'>
            {project.tools.map((tool) => (
              <span
                key={tool}
                className='px-4 py-2 rounded-full text-sm font-medium bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-200 border border-sky-200 dark:border-sky-700'
              >
                {tool}
              </span>
            ))}
          </div>
        </article>

        <article className='rounded-2xl p-7 border border-sky-200 dark:border-sky-700 bg-gradient-to-r from-sky-100 to-blue-100 dark:from-sky-900/40 dark:to-blue-900/30'>
          <p className='text-lg sm:text-xl italic text-gray-700 dark:text-gray-100 mb-3'>
            \"{project.testimonial}\"
          </p>
          <p className='text-sm font-semibold text-sky-700 dark:text-sky-200'>
            {project.testimonialAuthor}
          </p>
        </article>
      </motion.div>
    </section>
  )
}

export default ProjectDetails
