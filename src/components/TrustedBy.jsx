import { motion } from "framer-motion"
import { FaSearch, FaChartLine, FaBullhorn, FaPalette } from "react-icons/fa"

const trustedServices = [
  { icon: <FaSearch className="w-8 h-8 text-sky-400" />, title: "SEO Optimization" },
  { icon: <FaChartLine className="w-8 h-8 text-purple-500" />, title: "Data Analytics" },
  { icon: <FaBullhorn className="w-8 h-8 text-green-400" />, title: "Digital Ads" },
  { icon: <FaPalette className="w-8 h-8 text-pink-400" />, title: "Branding" },
]

const TrustedBy = () => {
  return (
    <motion.div
      initial={{ opacity:0, y:30 }}
      whileInView={{ opacity: 1, y:0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className='flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-10 text-gray-700 dark:text-white/80'
    >
      {/* Section Title */}
      <motion.h3
        initial={{ opacity:0, y:20 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className='font-semibold text-xl sm:text-2xl'
      >
        Trusted by Leading Companies & Experts
      </motion.h3>

      {/* Services / Partners Icons */}
      <motion.div
        className='grid grid-cols-2 sm:grid-cols-4 gap-10 mt-4'
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
      >
        {trustedServices.map((service, index) => (
          <motion.div
            key={index}
            className='flex flex-col items-center gap-2 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 shadow-lg hover:scale-105 transition-transform'
            variants={{
              hidden: { opacity:0, y:10 },
              visible: { opacity:1, y:0 }
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {service.icon}
            <p className='text-sm font-medium'>{service.title}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default TrustedBy
