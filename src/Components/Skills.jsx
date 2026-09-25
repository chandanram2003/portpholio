import { useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaAward,
} from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiC,
  SiMysql,
  SiBootstrap,
  SiMui,
} from "react-icons/si";

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const skills = [
    // Frontend
    { name: "React.js", category: "Frontend", level: "Advanced", icon: <FaReact className="text-cyan-400 text-3xl" />, hasCert: true },
    { name: "JavaScript (ES6+)", category: "Frontend", level: "Advanced", icon: <FaJs className="text-yellow-400 text-3xl" />, hasCert: true },
    { name: "Tailwind CSS", category: "Frontend", level: "Advanced", icon: <SiTailwindcss className="text-sky-400 text-3xl" /> },
    { name: "HTML5", category: "Frontend", level: "Experienced", icon: <FaHtml5 className="text-orange-500 text-3xl" /> },
    { name: "CSS3", category: "Frontend", level: "Experienced", icon: <FaCss3Alt className="text-blue-500 text-3xl" /> },
    { name: "Material UI", category: "Frontend", level: "Intermediate", icon: <SiMui className="text-blue-400 text-3xl" /> },
    { name: "Bootstrap", category: "Frontend", level: "Intermediate", icon: <SiBootstrap className="text-purple-400 text-3xl" /> },

    // Backend & Database
    { name: "Node.js", category: "Backend & DB", level: "Proficient", icon: <FaNodeJs className="text-emerald-500 text-3xl" /> },
    { name: "Express.js", category: "Backend & DB", level: "Proficient", icon: <SiExpress className="text-slate-200 text-3xl" /> },
    { name: "MongoDB", category: "Backend & DB", level: "Proficient", icon: <SiMongodb className="text-emerald-400 text-3xl" /> },
    { name: "MySQL", category: "Backend & DB", level: "Intermediate", icon: <SiMysql className="text-blue-500 text-3xl" /> },

    // Languages & Tools
    { name: "Java", category: "Languages & Tools", level: "Intermediate", icon: <FaJava className="text-red-400 text-3xl" /> },
    { name: "C Language", category: "Languages & Tools", level: "Intermediate", icon: <SiC className="text-indigo-400 text-3xl" /> },
    { name: "Git", category: "Languages & Tools", level: "Proficient", icon: <FaGitAlt className="text-orange-500 text-3xl" /> },
    { name: "GitHub", category: "Languages & Tools", level: "Proficient", icon: <FaGithub className="text-white text-3xl" /> },
  ];

  const categories = ["All", "Frontend", "Backend & DB", "Languages & Tools"];

  const filteredSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative bg-[#0b0f19] text-slate-100">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1 rounded-full">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Modern tools, languages, and frameworks I leverage to engineer robust digital experiences.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                  : "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col items-center justify-center text-center group border border-white/5"
            >
              {/* Icon Container with subtle glow on hover */}
              <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-white/10 flex items-center justify-center mb-3 shadow-inner group-hover:scale-110 group-hover:border-cyan-500/40 transition-all duration-300">
                {skill.icon}
              </div>

              {/* Skill Name */}
              <h3 className="text-sm font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                {skill.name}
              </h3>

              {/* Tag / Category */}
              <span className="text-[11px] font-medium text-slate-400 mt-1">
                {skill.category}
              </span>

              {skill.hasCert && (
                <a
                  href="#certificates"
                  className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-300 bg-cyan-950/70 border border-cyan-500/30 px-2 py-0.5 rounded-full hover:bg-cyan-500/20 hover:border-cyan-400 transition"
                  title="View Certificate"
                >
                  <FaAward className="text-cyan-400" /> View Cert
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Architecture summary banner */}
        <div className="mt-14 glass-panel rounded-2xl p-6 border border-cyan-500/20 bg-gradient-to-r from-cyan-950/30 via-slate-900/60 to-indigo-950/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="font-bold text-white text-base">Looking for custom full-stack solutions?</h4>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Proficient in architecting RESTful APIs, responsive React interfaces, and scalable MongoDB databases.
            </p>
          </div>
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500 hover:text-white transition-all whitespace-nowrap"
          >
            Explore Projects →
          </a>
        </div>

      </div>
    </section>
  );
}

export default Skills;