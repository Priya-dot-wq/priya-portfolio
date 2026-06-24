import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Save to localStorage
    const messages = JSON.parse(localStorage.getItem('messages') || '[]')
    messages.push({ ...formData, timestamp: new Date().toISOString() })
    localStorage.setItem('messages', JSON.stringify(messages))
    
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold gradient-text mb-12 text-center"
        >
          Get In Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div 
              className="glass-effect p-6 rounded-2xl flex items-start gap-4 card-hover"
              whileHover={{ x: 10 }}
            >
              <FiMail className="text-2xl text-blue-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                <a href="mailto:rajendranpriyadharshini2005@gmail.com" className="text-gray-300 hover:text-blue-400 transition">
                  rajendranpriyadharshini2005@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div 
              className="glass-effect p-6 rounded-2xl flex items-start gap-4 card-hover"
              whileHover={{ x: 10 }}
            >
              <FiPhone className="text-2xl text-blue-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>
                <a href="tel:+918940988227" className="text-gray-300 hover:text-blue-400 transition">
                  +91 8940988227
                </a>
              </div>
            </motion.div>

            <motion.div 
              className="glass-effect p-6 rounded-2xl flex items-start gap-4 card-hover"
              whileHover={{ x: 10 }}
            >
              <FiMapPin className="text-2xl text-blue-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Location</h3>
                <p className="text-gray-300">Dindigul, Tamil Nadu, India</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <div className="pt-4">
              <h3 className="text-xl font-semibold text-white mb-4">Connect</h3>
              <div className="flex gap-4">
                <motion.a
                  href="https://github.com/Priya-dot-Wq"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-4 glass-effect rounded-full text-2xl text-blue-400 hover:text-blue-300 transition"
                >
                  <FaGithub />
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/priyadharshini-rajendran2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-4 glass-effect rounded-full text-2xl text-blue-400 hover:text-blue-300 transition"
                >
                  <FaLinkedin />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-effect p-8 rounded-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Name</label>
                <motion.input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 bg-white/5 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Email</label>
                <motion.input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 bg-white/5 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
                  placeholder="Your Email"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Message</label>
                <motion.textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  whileFocus={{ scale: 1.02 }}
                  rows="5"
                  className="w-full px-4 py-3 bg-white/5 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition resize-none"
                  placeholder="Your Message"
                ></motion.textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-500 transition"
              >
                Send Message
              </motion.button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-600/20 border border-green-500/30 rounded-lg text-green-300 text-center"
                >
                  ✓ Message sent successfully!
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
