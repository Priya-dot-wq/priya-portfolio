import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import FloatingBg from './components/FloatingBg'

export default function App() {
  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-gray-900 via-dark-900 to-black">
      <FloatingBg />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-blue-500/20 bg-black/50 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-400">
          <p>© 2024 Priyadharshini R. Built with React & Three.js</p>
        </div>
      </footer>
    </div>
  )
}
