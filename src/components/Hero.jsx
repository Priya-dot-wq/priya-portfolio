import { motion } from 'framer-motion'
import { FiDownload } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import profileImage from '../assets/profile.jpg'   

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4">
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-12 items-center max-w-6xl w-full"
      >
        {/* Left Side - Text */}
        <motion.div variants={item} className="space-y-6">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold gradient-text"
            whileHover={{ scale: 1.05 }}
          >
            Priyadharshini R
          </motion.h1>

          <motion.p className="text-xl text-gray-300">
            Computer Science Student | AI Enthusiast | Full Stack Developer
          </motion.p>

          <motion.p className="text-gray-400 leading-relaxed">
            Passionate about transforming knowledge into practical solutions. Experienced in building AI-powered chatbots and web applications. Currently pursuing BE in Computer Science with a focus on innovative problem-solving.
          </motion.p>

          <motion.div className="flex gap-4 flex-wrap pt-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              <FiDownload /> Contact Me
            </motion.a>

            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="px-8 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 transition flex items-center gap-2"
            >
              <FaGithub /> GitHub
            </motion.a>

            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="px-8 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 transition flex items-center gap-2"
            >
              <FaLinkedin /> LinkedIn
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div 
          variants={item}
          className="flex flex-col items-center gap-4"
        >
          <motion.div
            className="relative w-full max-w-sm"
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-3xl blur-2xl opacity-75"></div>
            
            <motion.div
              className="relative bg-black rounded-3xl p-2 card-hover glow-blue"
              whileHover={{ y: -10 }}
            >
              <img
                src={profileImage}   // ✅ Using imported image
                alt="Profile"
                className="w-full h-96 object-cover rounded-2xl"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
