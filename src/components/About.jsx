import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold gradient-text mb-12 text-center"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-effect p-8 rounded-2xl card-hover"
          >
            <h3 className="text-2xl font-bold text-blue-400 mb-6">Education</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-white">BE Computer Science & Engineering</h4>
                <p className="text-blue-400">SVHEC | 2025-Present</p>
                <p className="text-gray-400">CGPA: 8.5/10 (up to 5th sem)</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-white">HSC</h4>
                <p className="text-blue-400">Annamalayar Mills Girls HR Sec School</p>
                <p className="text-gray-400">Score: 78% | 2023</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-white">SSLC</h4>
                <p className="text-blue-400">Manimekalai Elango HR Sec School</p>
                <p className="text-gray-400">Passed | 2019</p>
              </div>
            </div>
          </motion.div>

          {/* Objective */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-effect p-8 rounded-2xl card-hover"
          >
            <h3 className="text-2xl font-bold text-blue-400 mb-6">Objective</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              To secure a position in a progressive organization where I can transform knowledge into practical results. Enthusiastic learner with strong adaptability, creativity, and problem-solving skills. Committed to personal growth while contributing meaningfully to organizational success.
            </p>
            <div className="mt-8 pt-8 border-t border-blue-500/20">
              <h4 className="text-lg font-semibold text-blue-400 mb-3">Location</h4>
              <p className="text-gray-300">Dindigul, Tamil Nadu, India</p>
              <h4 className="text-lg font-semibold text-blue-400 mt-4 mb-3">Contact</h4>
              <p className="text-gray-300">📧 rajendranpriyadharshini2005@gmail.com</p>
              <p className="text-gray-300">📱 +91 8940988227</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
