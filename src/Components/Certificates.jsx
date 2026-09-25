import { useState, useEffect } from "react";
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaTimes,
  FaDownload,
  FaAward,
  FaBuilding,
  FaReact,
  FaJs,
  FaLayerGroup,
  FaCloud,
  FaBrain,
} from "react-icons/fa";

function Certificates() {
  const [activeModalCert, setActiveModalCert] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveModalCert(null);
      }
    };

    if (activeModalCert) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [activeModalCert]);

  const certificates = [
    {
      title: "React.js Specialization",
      issuer: "Sahosoft Technologies, Greater Noida",
      year: "2025 - 2026",
      badge: "Frontend Specialist",
      file: "/certificates/sahosoft_reactjs.pdf",
      description:
        "Advanced React architecture, custom hooks, state management, SPA routing, performance optimization, and modern UI practices.",
      color: "from-cyan-600 to-teal-500",
      accent: "text-cyan-400",
      icon: <FaReact className="text-cyan-400 text-2xl" />,
    },
    {
      title: "Modern JavaScript (ES6+)",
      issuer: "Sahosoft Technologies, Greater Noida",
      year: "2025 - 2026",
      badge: "Core Language",
      file: "/certificates/sahosoft_js.pdf",
      description:
        "Asynchronous programming, closures, ES6+ features, promises, async/await, functional patterns, and modern DOM engine mechanics.",
      color: "from-amber-600 to-yellow-500",
      accent: "text-yellow-400",
      icon: <FaJs className="text-yellow-400 text-2xl" />,
    },
    {
      title: "MERN Stack Web Development",
      issuer: "GL Bajaj Institute of Technology & Management",
      year: "2026",
      badge: "Full Stack",
      file: "/certificates/fullstack.pdf",
      description:
        "End-to-end full stack architecture covering MongoDB, Express.js, React.js, Node.js, and API security.",
      color: "from-blue-600 to-cyan-500",
      accent: "text-blue-400",
      icon: <FaLayerGroup className="text-blue-400 text-2xl" />,
    },
    {
      title: "Microsoft Azure Cloud",
      issuer: "GL Bajaj Institute of Technology & Management",
      year: "2026",
      badge: "Cloud Computing",
      file: "/certificates/azure.pdf",
      description:
        "Core cloud concepts, Azure compute & networking services, security, privacy, and compliance.",
      color: "from-sky-600 to-blue-500",
      accent: "text-sky-400",
      icon: <FaCloud className="text-sky-400 text-2xl" />,
    },
    {
      title: "IBM SkillsBuild Certification",
      issuer: "IBM SkillsBuild",
      year: "2026",
      badge: "AI & Innovation",
      file: "/certificates/ibm.pdf",
      description:
        "Hands-on professional program focused on emerging tech, AI problem-solving, and web application development.",
      color: "from-indigo-600 to-purple-500",
      accent: "text-indigo-400",
      icon: <FaBrain className="text-indigo-400 text-2xl" />,
    },
    {
      title: "Cloud Computing Fundamentals",
      issuer: "GL Bajaj Institute of Technology & Management",
      year: "2026",
      badge: "Cloud Architecture",
      file: "/certificates/cloud.pdf",
      description:
        "Virtualization, distributed systems, deployment pipelines, cloud economics, and high availability.",
      color: "from-purple-600 to-pink-500",
      accent: "text-purple-400",
      icon: <FaCertificate className="text-purple-400 text-2xl" />,
    },
  ];

  return (
    <section
      id="certificates"
      className="py-24 relative bg-[#0b0f19] text-slate-100"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1 rounded-full">
            Verified Credentials
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            Licenses & <span className="text-gradient">Certifications</span>
          </h2>

          <p className="mt-3 text-slate-400 text-base">
            Formal training and specialized certifications validating my
            technical competence.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg group relative overflow-hidden"
            >
              {/* Subtle top gradient accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color} opacity-70 group-hover:opacity-100 transition-opacity`}
              ></div>

              <div>
                {/* Top Row */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800/90 text-cyan-300 border border-slate-700 flex items-center gap-1.5">
                    {cert.badge}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-400">
                      {cert.year}
                    </span>

                    <div className="p-1.5 rounded-lg bg-slate-800/60 border border-white/5">
                      {cert.icon}
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <div className="flex items-center gap-2 text-xs text-slate-300 mt-2 font-medium">
                  <FaBuilding className="text-slate-400 flex-shrink-0" />
                  <span>{cert.issuer}</span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => setActiveModalCert(cert)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500 hover:text-white transition-all cursor-pointer shadow-sm hover:shadow-cyan-500/25"
                >
                  <FaAward />
                  View Certificate
                </button>

                <a
                  href={cert.file}
                  download
                  className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
                  title="Download Certificate PDF"
                  aria-label={`Download ${cert.title} PDF`}
                >
                  <FaDownload size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Modal Viewer */}
      {activeModalCert && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActiveModalCert(null)}
        >
          <div
            className="bg-[#0f172a] border border-white/20 rounded-3xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-2xl zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/70">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-800 border border-white/10 hidden sm:block">
                  {activeModalCert.icon}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    <FaAward className="text-cyan-400 flex-shrink-0" />
                    <span>{activeModalCert.title}</span>
                  </h3>

                  <p className="text-xs text-slate-400">
                    Issued by {activeModalCert.issuer} •{" "}
                    {activeModalCert.year}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href={activeModalCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                >
                  <FaExternalLinkAlt size={11} />
                  <span className="hidden sm:inline">New Tab</span>
                </a>

                <a
                  href={activeModalCert.file}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-600 hover:bg-cyan-500 text-white transition shadow-sm"
                >
                  <FaDownload size={11} />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <button
                  onClick={() => setActiveModalCert(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
                  aria-label="Close modal"
                >
                  <FaTimes size={18} />
                </button>
              </div>
            </div>

            {/* Modal PDF Viewer Body */}
            <div className="flex-1 bg-slate-950 p-2 overflow-hidden relative">
              <object
                data={activeModalCert.file}
                type="application/pdf"
                className="w-full h-full rounded-xl border border-slate-800"
              >
                <iframe
                  src={activeModalCert.file}
                  title={activeModalCert.title}
                  className="w-full h-full rounded-xl border border-slate-800"
                >
                  <div className="flex flex-col items-center justify-center h-full text-center p-6 text-slate-300">
                    <p className="mb-4 text-sm">
                      Your browser does not support inline PDF preview.
                    </p>

                    <a
                      href={activeModalCert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-2"
                    >
                      <FaExternalLinkAlt />
                      Open Certificate in New Tab
                    </a>
                  </div>
                </iframe>
              </object>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;