import { useState, useEffect } from "react";
import profile from "../assets/profile.jpg";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload, FaArrowRight } from "react-icons/fa";
import { SiReact, SiNodedotjs, SiMongodb } from "react-icons/si";

function Hero() {
  const roles = [
    "MERN Stack Developer",
    "MCA Student @ GL Bajaj",
    "Frontend & Backend Engineer",
    "React & Node.js Specialist",
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-radial-glow"
    >
      {/* Ambient background blur spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Bio & Call to Actions */}
          <div className="lg:w-7/12 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Available for Internships & Opportunities
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm{" "}
              <span className="text-gradient">
                Chandan Ram
              </span>
            </h1>

            {/* Dynamic Role */}
            <div className="h-10 mt-3 flex items-center justify-center lg:justify-start">
              <p className="text-xl sm:text-2xl text-slate-300 font-semibold flex items-center gap-2">
                <span className="text-cyan-400">⚡</span>
                <span className="transition-all duration-500 key={currentRoleIndex}">
                  {roles[currentRoleIndex]}
                </span>
              </p>
            </div>

            {/* Description */}
            <p className="mt-5 text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              Passionate Master of Computer Applications (MCA) scholar at{" "}
              <span className="text-slate-200 font-medium">GL Bajaj Institute</span>, specializing in the{" "}
              <span className="text-cyan-400 font-medium">MERN Stack</span>. Dedicated to building responsive,
              performant, and visually engaging web applications with clean, production-grade architecture.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start items-center">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                View Projects
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/letest-resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-800/80 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-600 shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaFileDownload className="text-cyan-400" />
                Download CV
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-400 hover:text-cyan-400 transition-colors"
              >
                Let's Talk →
              </a>
            </div>

            {/* Socials & Location quick bar */}
            <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Greater Noida, India
              </span>

              <div className="flex items-center gap-4 text-lg">
                <a
                  href="https://github.com/chandanram2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/chandan-ram-246935359"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="mailto:ck660405@gmail.com"
                  aria-label="Send an Email"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Showcase with floating tech badges */}
          <div className="lg:w-5/12 flex justify-center relative">
            <div className="relative">
              {/* Outer decorative gradient glow */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 opacity-30 blur-2xl animate-pulse-subtle"></div>

              {/* Profile Image Frame */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-500 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#0b0f19] bg-slate-900">
                  <img
                    src={profile}
                    alt="Chandan Ram"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div className="absolute -top-2 -right-4 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-xl border border-cyan-500/30 animate-float-slow">
                <SiReact className="text-cyan-400 text-xl" />
                <span className="text-xs font-semibold text-slate-200">React.js</span>
              </div>

              <div className="absolute top-1/2 -left-8 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-xl border border-green-500/30 animate-float-reverse">
                <SiNodedotjs className="text-emerald-400 text-xl" />
                <span className="text-xs font-semibold text-slate-200">Node.js</span>
              </div>

              <div className="absolute -bottom-2 right-4 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-xl border border-emerald-500/30 animate-float-slow">
                <SiMongodb className="text-emerald-500 text-xl" />
                <span className="text-xs font-semibold text-slate-200">MongoDB</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;