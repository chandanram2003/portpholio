import profile from "../assets/profile.jpg";
import {
  FaGraduationCap,
  FaCode,
  FaCertificate,
  FaRocket,
  FaCheckCircle,
  FaDownload,
} from "react-icons/fa";

function About() {
  const highlights = [
    {
      icon: <FaGraduationCap className="text-cyan-400 text-xl" />,
      title: "MCA Candidate",
      subtitle: "GL Bajaj Institute (2025 - 2027)",
      desc: "Deepening computer applications, software engineering, and database systems.",
    },
    {
      icon: <FaCode className="text-blue-400 text-xl" />,
      title: "Full Stack MERN",
      subtitle: "Production-ready Web Apps",
      desc: "Building end-to-end architectures with React, Node.js, Express, and MongoDB.",
    },
    {
      icon: <FaCertificate className="text-emerald-400 text-xl" />,
      title: "5+ Certifications",
      subtitle: "Verified Credentials",
      desc: "Certified in JavaScript, React, MERN, Azure Cloud & IBM SkillsBuild.",
    },
    {
      icon: <FaRocket className="text-purple-400 text-xl" />,
      title: "Impact & Problem Solving",
      subtitle: "Real-world Solutions",
      desc: "Passionate about creating accessible, user-centric tools that solve everyday challenges.",
    },
  ];

  const competencies = [
    "Single Page Applications (React.js, Vite)",
    "RESTful API Design & Integration (Express, Node)",
    "NoSQL & SQL Data Modeling (MongoDB, MySQL)",
    "Secure JWT Authentication & Authorization",
    "Modern Styling (Tailwind CSS, Material UI)",
    "Version Control & Agile Workflow (Git & GitHub)",
  ];

  return (
    <section id="about" className="py-24 relative bg-[#090d16] text-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1 rounded-full">
            Get To Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            About <span className="text-gradient">Chandan Ram</span>
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            MCA student, passionate web architect, and relentless learner building modern software.
          </p>
        </div>

        {/* Main Grid: Story + Highlights */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Compact Rounded Profile Showcase */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="relative group flex flex-col items-center w-full max-w-xs">
              
              {/* Soft ambient glow behind circle */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500/20 via-blue-600/20 to-purple-600/20 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-all duration-500"></div>

              {/* Compact Rounded Profile Avatar */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1.5 bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 shadow-xl shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#0b0f19] bg-slate-900">
                  <img
                    src={profile}
                    alt="Chandan Ram"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Online Status Dot */}
                <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-slate-900/90 border border-slate-700 text-[10px] font-semibold text-emerald-400 flex items-center gap-1 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Online</span>
                </div>
              </div>

              {/* Compact Details & Badges */}
              <div className="mt-4 text-center">
                <div className="flex items-center justify-center gap-1.5">
                  <h3 className="font-bold text-lg text-white">Chandan Ram</h3>
                  <span
                    className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-cyan-500 text-white text-[9px] font-bold"
                    title="Verified Developer"
                  >
                    ✓
                  </span>
                </div>
                <p className="text-xs font-semibold text-cyan-400 mt-0.5">
                  MCA Student & MERN Developer
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  GL Bajaj Institute, Greater Noida
                </p>

                {/* Quick Action Badges */}
                <div className="mt-3 flex items-center justify-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                    Full Stack
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                    Batch 2027
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Bio Narrative & Competencies */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>👋</span> Hello World!
              </h3>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I'm <strong className="text-white font-semibold">Chandan Ram</strong>, currently pursuing my{" "}
                  <span className="text-cyan-400 font-semibold">Master of Computer Applications (MCA)</span> at{" "}
                  <span className="text-white font-medium">GL Bajaj Institute of Technology & Management</span>, Greater Noida (Class of 2027).
                </p>
                <p>
                  My journey in tech is driven by an obsession with transforming abstract ideas into robust, scalable,
                  and beautifully crafted digital products. My core expertise centers around the{" "}
                  <span className="text-white font-semibold">MERN Stack (MongoDB, Express.js, React.js, Node.js)</span>,
                  alongside modern CSS frameworks like <span className="text-cyan-400 font-medium">Tailwind CSS</span>.
                </p>
                <p className="text-slate-400">
                  Whether developing secure medicine tracking platforms with JWT authentication or creating AI-assisted concept generators,
                  I prioritize writing clean, maintainable code and building seamless, accessible user interfaces.
                </p>
              </div>

              {/* Core Competencies Checklist */}
              <div className="mt-6 pt-6 border-t border-slate-800">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-4">
                  Core Engineering Capabilities:
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {competencies.map((comp, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                      <FaCheckCircle className="text-cyan-400 text-sm flex-shrink-0" />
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-md shadow-cyan-500/20 hover:-translate-y-0.5 transition-all"
                >
                  <FaDownload />
                  Download Complete Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 transition-all"
                >
                  Reach Out Directly
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Feature Highlight Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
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
