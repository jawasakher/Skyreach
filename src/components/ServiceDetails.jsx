import React from 'react'
import { Link, useParams } from 'react-router-dom'
import servicesData from '../data/servicesData'

const ServiceDetails = () => {
  const { serviceSlug } = useParams()
  const service = servicesData.find((item) => item.slug === serviceSlug)

  if (!service) {
    return (
      <section className='min-h-[70vh] px-4 sm:px-12 lg:px-24 xl:px-40 py-20 flex flex-col items-center justify-center text-center'>
        <h1 className='text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4'>
          Service Not Found
        </h1>
        <p className='text-gray-500 dark:text-gray-300 mb-8 max-w-xl'>
          This service details page is not available at the moment.
        </p>
        <Link to='/#services' className='bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full transition'>
          Back to Services
        </Link>
      </section>
    )
  }

  return (
    <section className='px-4 sm:px-12 lg:px-24 xl:px-40 py-16 sm:py-20'>
      <div className='max-w-6xl mx-auto'>
        <div className='mb-6'>
          <Link to='/#services' className='inline-flex items-center gap-2 text-sky-600 dark:text-sky-300 hover:underline'>
            {'<-'} Back to Services
          </Link>
        </div>

        <div className='rounded-3xl border border-sky-200 dark:border-sky-800 overflow-hidden shadow-xl mb-10'>
          <div className='bg-gradient-to-r from-sky-600 to-cyan-600 p-8 sm:p-12 text-white'>
            <p className='text-sm uppercase tracking-[0.2em] text-sky-100 mb-3'>Professional Service</p>
            <h1 className='text-3xl sm:text-5xl font-extrabold leading-tight mb-4'>{service.title}</h1>
            <p className='max-w-3xl text-sky-50'>{service.description}</p>
          </div>

          <div className='grid md:grid-cols-3 gap-4 p-6 sm:p-8 bg-white dark:bg-slate-900'>
            <div className='rounded-2xl border border-sky-100 dark:border-sky-800 p-5'>
              <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Category</p>
              <p className='text-lg font-semibold text-gray-800 dark:text-white'>{service.category}</p>
            </div>
            <div className='rounded-2xl border border-sky-100 dark:border-sky-800 p-5'>
              <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Duration</p>
              <p className='text-lg font-semibold text-gray-800 dark:text-white'>{service.duration}</p>
            </div>
            <div className='rounded-2xl border border-sky-100 dark:border-sky-800 p-5'>
              <p className='text-sm text-gray-500 dark:text-gray-300 mb-1'>Outcome</p>
              <p className='text-lg font-semibold text-gray-800 dark:text-white'>{service.outcome}</p>
            </div>
          </div>
        </div>

        <div className='grid lg:grid-cols-2 gap-8 mb-10'>
          <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800'>
            <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Core Challenge</h2>
            <p className='text-gray-600 dark:text-gray-300 leading-7'>{service.challenge}</p>
          </article>

          <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800'>
            <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Strategic Method</h2>
            <ul className='space-y-3'>
              {service.strategy.map((step, index) => (
                <li key={index} className='flex gap-3 text-gray-600 dark:text-gray-300'>
                  <span className='mt-2 h-2 w-2 rounded-full bg-sky-500' />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <article className='bg-white dark:bg-slate-900 rounded-2xl p-7 border border-sky-100 dark:border-sky-800 mb-10'>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-4'>Key Deliverables</h2>
          <div className='grid sm:grid-cols-2 gap-4'>
            {service.deliverables.map((item, index) => (
              <div key={index} className='rounded-xl border border-sky-200/80 dark:border-sky-700 p-4 bg-sky-50/60 dark:bg-slate-800/60 text-gray-700 dark:text-gray-200'>
                {item}
              </div>
            ))}
          </div>
        </article>

        <article>
          <h2 className='text-2xl font-bold text-gray-800 dark:text-white mb-5'>Expected Impact</h2>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
            {service.results.map((result, index) => (
              <div key={index} className='rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 p-6 text-white shadow-lg'>
                <p className='text-3xl font-extrabold mb-1'>{result.value}</p>
                <p className='text-sm text-sky-100'>{result.label}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

export default ServiceDetails
