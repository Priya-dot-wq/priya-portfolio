import { motion } from 'framer-motion'
import { FaJava, FaPython, FaHtml5, FaCss3, FaJs, FaDatabase, FaAndroid, FaCode } from 'react-icons/fa'

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "Java", level: 80, icon: FaJava },
        { name: "Python", level: 75, icon: FaPython },
      ]
    },
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", level: 90, icon: FaHtml5 },
        { name: "CSS3", level: 85, icon: FaCss3 },
        { name: "JavaScript", level: 80, icon: FaJs },
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", level: 75, icon: FaDatabase },
      ]
    },
    {
      title: "Tools",
      skills: [
        { name: "Android Studio", level: 70, icon: FaAndroid },
        { name: "VS Code", level: 85, icon: FaCode },
      ]
    }
  ]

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
    <section id="skills" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold gradient-text mb-12 text-center"
        >
          Technical Skills
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="glass-effect p-8 rounded-2xl card-hover"
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-6">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, sidx) => {
                  const IconComponent = skill.icon
                  return (
                    <div key={sidx}>
                      <div className="flex items-center gap-3 mb-2">
                        <IconComponent className="text-blue-400 text-xl" />
                        <span className="text-white font-semibold">{skill.name}</span>
                        <span className="text-gray-400 text-sm ml-auto">{skill.level}%</span>
                      </div>
                      <motion.div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-600 to-blue-400"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        ></motion.div>
                      </motion.div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
