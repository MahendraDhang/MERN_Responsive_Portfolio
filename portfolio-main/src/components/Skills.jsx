
import React from "react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend & Database",
    skills: ["Node.js", "Express.js", "MongoDB", "SQL", "REST APIs"],
  },
  {
    title: "Programming & DSA",
    skills: ["C++", "Data Structures", "Algorithms", "Python (Learning)"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Generative AI"],
  },
  {
    title: "Productivity & Office Tools",
    skills: ["MS Word", "MS Excel", "MS PowerPoint"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 bg-[#080808] text-white">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-3">
            What I Work With
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-gray-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Technologies and tools I use while building web applications
            and improving my development skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 border-t-2 border-t-white/30 bg-white/[0.03] p-6 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-white/[0.06] border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/30 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
