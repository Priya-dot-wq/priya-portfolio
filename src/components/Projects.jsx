import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

export default function Projects() {
  const projects = [
    {
      title: "Agribot Project",
      description: "AI-powered chatbot developed to assist farmers by providing guidance on crops, irrigation, fertilizers, and agricultural solutions.",
      tech: ["Python", "AI/ML", "Chatbot"],
      achievement: "🏆 Won Second Prize",
      location: "Velammal Institute, Chennai",
      image: "🤖"
    },
    {
      title: "Medical Health Care Assistant",
      description: "An AI-powered chatbot that provides health guidance and emergency first-aid instructions during critical situations.",
      tech: ["Python", "AI/ML", "Healthcare"],
      achievement: "✅ Successfully Implemented",
      location: "Personal Project",
      image: "🏥"
    },
    {
      title: "National Level Hackathon",
      description: "Participated in hackathon and collaborated in team-based problem solving with innovative solutions.",
      tech: ["Full Stack", "Team Work", "Problem Solving"],
      achievement: "🎯 Participated",
      location: "Shridevi Institution, Tumkur (Oct 2024)",
      image: "💻"
    }
  ]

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
    <section id="projects" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold gradient-text mb-12 text-center"
        >
          Projects & Achievements
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="glass-effect p-8 rounded-2xl card-hover hover:glow-blue transition-all group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{project.image}</div>
                <div>
                  <h3 className="text-2xl font-bold text-blue-400 group-hover:text-blue-300 transition">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{project.location}</p>
                </div>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, tidx) => (
                  <span
                    key={tidx}
                    className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-blue-500/20">
                <span className="text-blue-300 font-semibold">
                  {project.achievement}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
