
import { motion, useAnimation, useInView } from "framer-motion"
import { useRef } from "react"
import { FaSearch, FaChartLine, FaBullhorn, FaPalette } from "react-icons/fa"

const services = [
  { icon: <FaSearch className="w-6 h-6" />, title: "SEO Optimization" },
  { icon: <FaChartLine className="w-6 h-6" />, title: "Data Analytics" },
  { icon: <FaBullhorn className="w-6 h-6" />, title: "Digital Ads" },
  { icon: <FaPalette className="w-6 h-6" />, title: "Branding" },
]

const Hero = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const controls = useAnimation()

  if (inView) controls.start("visible")

  return (
    <div
      ref={ref}
      id='hero'
      className='relative flex flex-col items-center text-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 w-full overflow-hidden text-gray-700 dark:text-white'
    >

      {/* Hero Image with Parallax */}
      <motion.div
        initial={{ opacity:0, scale:0.95 }}
        animate={controls}
        variants={{ visible: { opacity: 1, scale: 1 } }}
        transition={{ duration: 0.8 }}
        className='relative w-full flex justify-center -mt-20 sm:-mt-24 md:-mt-28 lg:-mt-32 overflow-hidden rounded-2xl shadow-xl'
        style={{ perspective: 1000 }}
      >
        <motion.img
          src="https://images.pexels.com/photos/3184299/pexels-photo-3184299.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Professional Digital Marketing Team"
          className='w-full max-w-6xl h-[420px] sm:h-[540px] md:h-[620px] object-cover'
          whileInView={{ y: [0, -30] }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </motion.div>

      {/* Trusted Badge */}
      <motion.div
        initial={{ opacity:0, y:20 }}
        animate={controls}
        variants={{ visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full shadow-sm'
      >
        <p className='text-xs font-medium'>Trusted by 10+ leading companies</p>
      </motion.div>

           {/* Main Title */}
      <motion.h1
        initial={{ opacity:0, y:40 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ duration: 0.6, delay:1 }}
        viewport={{ once: true }}
        className='text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-bold xl:leading-[95px] max-w-5xl'
      >
        Reach Higher{" "}
        <span className='text-sky-400'>
          Grow
        </span>{" "}
        Faster.
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity:0, y:30 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ duration: 0.5, delay:1.2 }}
        viewport={{ once: true }}
        className='text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-[80%] sm:max-w-lg'
      >
        We help businesses scale with data-driven marketing strategies, expert digital campaigns, and high‑converting experiences.
      </motion.p>
       

     

     

      {/* CTA Buttons */}
      <motion.div
        className='flex flex-col sm:flex-row gap-4 mt-6'
        initial={{ opacity:0, y:20 }}
        animate={controls}
        variants={{ visible: { opacity:1, y:0 } }}
        transition={{ duration: 0.6, delay:1.2 }}
      >
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className='px-6 py-3 bg-sky-400 text-white rounded-full shadow-md hover:bg-sky-500 transition'
        >
          View GitHub
        </a>
        <a
          href="https://example.com"
          target="_blank"
          rel="noopener noreferrer"
          className='px-6 py-3 bg-sky-100 text-sky-800 rounded-full shadow-md hover:bg-sky-200 transition'
        >
          Live Demo
        </a>
      </motion.div>

    </div>
  )
}

export default Hero