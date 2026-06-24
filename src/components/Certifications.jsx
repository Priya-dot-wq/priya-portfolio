import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'

export default function Certifications() {
  const [certificates] = useState([
    {
      id: 1,
      title: "National Level Hackathon Participation Certificate",
      issuer: "Shridevi Institution, Tumkur",
      date: "October 2024",
      image: null
    },
    {
      id: 2,
      title: "Project Presentation – Second Prize",
      issuer: "Velammal Institute, Chennai",
      date: "2024",
      image: null
    },
    {
      id: 3,
      title: "Paper Presentation on Blockchain Technology",
      issuer: "Sri Sai Ranganathan Engineering College",
      date: "2024",
      image: null
    },
    {
      id: 4,
      title: "JAVA FULL STACK Internship",
      issuer: "CADIBAL Academy",
      date: "1 Month Certified",
      image: null
    }
  ])

  const [fullscreenImage, setFullscreenImage] = useState(null)

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="certifications" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold gradient-text mb-12 text-center"
        >
          Certifications
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              variants={item}
              className="glass-effect p-6 rounded-2xl card-hover"
            >
              {/* Certificate Image Area */}
              <div className="mb-4">
                {cert.image && (
                  <div className="relative">
                    <img 
                      src={cert.image} 
                      alt={cert.title}
                      onClick={() => setFullscreenImage(cert.image)}
                      className="w-full h-40 object-cover rounded-lg mb-3 cursor-pointer hover:opacity-80 transition"
                    />
                  </div>
                )}
              </div>

              {/* Certificate Info */}
              <div>
                <h3 className="text-lg font-bold text-blue-400 mb-2">
                  {cert.title}
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-300">
                    <span className="text-gray-400">Issuer:</span> {cert.issuer}
                  </p>
                  <p className="text-gray-300">
                    <span className="text-gray-400">Date:</span> {cert.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Fullscreen Image Preview Modal */}
        <AnimatePresence>
          {fullscreenImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFullscreenImage(null)}
              className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[90vh] w-[90vw] h-[90vh]"
              >
                <img
                  src={fullscreenImage}
                  alt="Certificate Preview"
                  className="w-full h-full object-contain"
                />
                <button
                  onClick={() => setFullscreenImage(null)}
                  className="absolute top-4 right-4 p-3 bg-red-600/80 text-white rounded-full hover:bg-red-700 transition text-2xl"
                >
                  <FiX />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
