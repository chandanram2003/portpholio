import { useState } from "react";
import { projectsData, projectCategories } from "../Data/Project";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaCheckCircle,
  FaLaptopCode,
} from "react-icons/fa";

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-24 relative bg-[#090d16] text-slate-100"
    >
      {/* Background glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1 rounded-full">
            Featured Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            Portfolio <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Engineered full-stack applications solving practical problems with
            clean code and modern architecture.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {projectCategories.map((cat) => (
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

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300 shadow-xl"
            >
              <div>
                {/* Card Top Banner with Gradient */}
                <div
                  className={`h-36 bg-gradient-to-r ${project.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}
                >
                  <div className="absolute -right-8 -bottom-8 opacity-15 text-white">
                    <FaLaptopCode size={130} />
                  </div>

                  <div className="flex items-center justify-between relative z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/40 backdrop-blur-md text-white border border-white/20">
                      {project.badge}
                    </span>
                    <span className="text-xs font-medium text-white/80 bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-md">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white relative z-10 drop-shadow-sm">
                    {project.title}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-5">
                    {project.desc}
                  </p>

                  {/* Highlights List */}
                  <div className="mb-6 space-y-2">
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                      Key Highlights:
                    </p>
                    {project.features.map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <FaCheckCircle className="text-cyan-400 text-xs mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800">
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800/80 text-cyan-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 transition-all duration-200"
                >
                  <FaGithub className="text-base" />
                  Codebase
                </a>

                <a
                  href="https://medicine-reminder-frontend-rho.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all duration-200"
                >
                  <FaExternalLinkAlt className="text-xs" />
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub link invitation */}
        <div className="mt-14 text-center">
          <a
            href="https://github.com/chandanram2003"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl glass-panel text-slate-300 hover:text-white border border-white/10 hover:border-cyan-500/40 text-sm font-medium transition-all group"
          >
            <FaCode className="text-cyan-400 group-hover:rotate-12 transition-transform" />
            <span>
              Check out more repositories and experiments on my GitHub
            </span>
            <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
