import techAbout from "../assets/tech-about.jpg";
import {
  FaGraduationCap,
  FaCode,
  FaCertificate,
  FaRocket,
  FaCheckCircle,
  FaDownload,
  FaTerminal,
  FaLaptopCode,
} from "react-icons/fa";
import { SiReact, SiNodedotjs, SiMongodb, SiExpress } from "react-icons/si";

function About() {
  const highlights = [
    {
      icon: <FaGraduationCap className="text-cyan-400 text-xl" />,
      title: "MCA Candidate",
      subtitle: "GL Bajaj Institute (2025 - 2027)",
      desc: "Deepening computer science concepts, software architecture, and database management systems.",
    },
    {
      icon: <FaCode className="text-blue-400 text-xl" />,
      title: "Full Stack MERN",
      subtitle: "Production-ready Web Apps",
      desc: "Architecting scalable end-to-end applications with React, Node.js, Express, and MongoDB.",
    },
    {
      icon: <FaCertificate className="text-emerald-400 text-xl" />,
      title: "5+ Certifications",
      subtitle: "Verified Industry Credentials",
      desc: "Certified in JavaScript (ES6+), React.js, MERN, Microsoft Azure Cloud, and IBM SkillsBuild.",
    },
    {
      icon: <FaRocket className="text-purple-400 text-xl" />,
      title: "Impact & Problem Solving",
      subtitle: "Real-world Engineering",
      desc: "Dedicated to solving real-world challenges through clean, maintainable, and high-performance code.",
    },
  ];

  const competencies = [
    "Single Page Applications (React.js, Vite, Hooks)",
    "RESTful API Design & Integration (Node.js, Express.js)",
    "Database Modeling & Optimization (MongoDB, MySQL)",
    "Authentication & Security (JWT, Protected Routes)",
    "Modern UI/UX Engineering (Tailwind CSS, Glassmorphism)",
    "Version Control & Collaborative Workflows (Git & GitHub)",
  ];

  return (
    <section id="about" className="py-24 relative bg-[#090d16] text-slate-100 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1 rounded-full inline-flex items-center gap-1.5">
            <FaLaptopCode />
            Engineering & Vision
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            About <span className="text-gradient">Chandan Ram</span>
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Master of Computer Applications (MCA) scholar & Full Stack MERN Developer crafting modern digital systems.
          </p>
        </div>

        {/* Main Grid: Tech Showcase + Narrative */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Techy Image Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-md">
              
              {/* Outer Neon Glow */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-cyan-500/30 via-blue-600/20 to-purple-600/30 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-all duration-500"></div>

              {/* Tech Showcase Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 glass-panel shadow-2xl group-hover:border-cyan-500/40 transition-all duration-500">
                
                {/* Tech Workstation Image */}
                <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                  <img
                    src={techAbout}
                    alt="Futuristic Tech Developer Workstation"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle vignette gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-black/30"></div>

                  {/* Floating Badges */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-cyan-300 flex items-center gap-1.5 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    GL Bajaj MCA 🎓
                  </div>

                  <div className="absolute top-4 right-4 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shadow-lg">
                    <SiReact className="text-cyan-400 text-sm" />
                    <span>MERN Stack</span>
                  </div>

                  {/* Interactive Terminal Bar Overlay at bottom of image */}
                  <div className="absolute bottom-3 inset-x-3 p-3 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-cyan-500/30 shadow-xl">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mb-1.5">
                      <div className="flex items-center gap-1.5 text-cyan-400">
                        <FaTerminal size={10} />
                        <span>developer_profile.sh</span>
                      </div>
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                        Active
                      </span>
                    </div>
                    <p className="text-slate-200 font-mono text-xs truncate">
                      <span className="text-cyan-400">&gt;</span> const dev = new MERNStackEngineer(&quot;Chandan Ram&quot;);
                    </p>
                  </div>
                </div>

                {/* Tech Pills under the image */}
                <div className="p-4 bg-slate-950/60 border-t border-white/5 flex items-center justify-around text-center text-xs">
                  <div>
                    <p className="font-bold text-cyan-400 text-sm">GL Bajaj</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">MCA 2025-27</p>
                  </div>
                  <div className="h-6 w-px bg-slate-800"></div>
                  <div>
                    <p className="font-bold text-emerald-400 text-sm">MERN Stack</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Core Focus</p>
                  </div>
                  <div className="h-6 w-px bg-slate-800"></div>
                  <div>
                    <p className="font-bold text-purple-400 text-sm">5+ Badges</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Certified</p>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: Bio Narrative & Competencies (IDE Style Card) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
              
              {/* Window Controls Top Bar */}
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                  <FaCode className="text-cyan-400" />
                  <span>chandan-ram-profile.jsx</span>
                </div>
                <span className="text-xs font-mono text-cyan-400 font-semibold">UTF-8</span>
              </div>

              {/* Narrative Content */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span>⚡</span> Architecting Modern Web Experiences
              </h3>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  Hello! I'm <strong className="text-white font-semibold">Chandan Ram</strong>, currently pursuing my{" "}
                  <span className="text-cyan-400 font-semibold">Master of Computer Applications (MCA)</span> at{" "}
                  <span className="text-white font-medium">GL Bajaj Institute of Technology & Management</span>, Greater Noida (Graduation Year: 2027).
                </p>
                <p>
                  My engineering focus revolves around the modern{" "}
                  <span className="text-white font-semibold">MERN Stack (MongoDB, Express.js, React.js, Node.js)</span>,
                  along with contemporary tooling like <span className="text-cyan-400 font-medium">Tailwind CSS</span> and RESTful architecture.
                  I specialize in turning complex logic into smooth, responsive, and aesthetically pleasing applications.
                </p>
                <p className="text-slate-400 text-sm">
                  With verified certifications from IBM SkillsBuild, Sahosoft, and Microsoft Azure Cloud, I continuously refine my skillset to build scalable web products that solve real problems.
                </p>
              </div>

              {/* Core Competencies Checklist */}
              <div className="mt-6 pt-6 border-t border-slate-800">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  Core Technical Capabilities:
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {competencies.map((comp, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                      <FaCheckCircle className="text-cyan-400 text-xs flex-shrink-0" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/letest-resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all"
                >
                  <FaDownload />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-600 transition-all"
                >
                  Get In Touch →
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* 4 Feature Highlight Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/5 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center mb-4 shadow-sm">
                  {item.icon}
                </div>
                <h4 className="font-bold text-base text-white">{item.title}</h4>
                <p className="text-xs font-semibold text-cyan-400 mt-0.5">{item.subtitle}</p>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
