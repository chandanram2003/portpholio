import { useState } from "react";
import { FaCertificate, FaExternalLinkAlt, FaTimes, FaDownload, FaAward, FaBuilding } from "react-icons/fa";

function Certificates() {
  const [activeModalCert, setActiveModalCert] = useState(null);

  const certificates = [
    {
      title: "MERN Stack Web Development",
      issuer: "GL Bajaj Institute of Technology & Management",
      year: "2026",
      badge: "Full Stack",
      file: "/certificates/fullstack.pdf",
      description: "End-to-end full stack architecture covering MongoDB, Express.js, React.js, Node.js, and API security.",
      color: "from-blue-600 to-cyan-500",
    },
    {
      title: "Microsoft Azure Cloud",
      issuer: "GL Bajaj Institute of Technology & Management",
      year: "2026",
      badge: "Cloud Computing",
      file: "/certificates/azure.pdf",
      description: "Core cloud concepts, Azure compute & networking services, security, privacy, and compliance.",
      color: "from-sky-600 to-blue-500",
    },
    {
      title: "IBM SkillsBuild Certification",
      issuer: "IBM SkillsBuild",
      year: "2026",
      badge: "AI & Innovation",
      file: "/certificates/ibm.pdf",
      description: "Hands-on professional program focused on emerging tech, AI problem-solving, and web application development.",
      color: "from-indigo-600 to-purple-500",
    },
    {
      title: "React.js Specialization",
      issuer: "Sahosoft Technologies, Greater Noida",
      year: "2025 - 2026",
      badge: "Frontend",
      file: "/certificates/sahosoft_react.pdf",
      description: "Advanced React components, custom hooks, state management, SPA architecture, and modern UI practices.",
      color: "from-cyan-600 to-teal-500",
    },
    {
      title: "Modern JavaScript (ES6+)",
      issuer: "Sahosoft Technologies, Greater Noida",
      year: "2025 - 2026",
      badge: "Core Language",
      file: "/certificates/sohosoft_js.pdf",
      description: "Asynchronous programming, closures, ES6+ features, functional programming concepts, and DOM engine mechanics.",
      color: "from-amber-600 to-yellow-500",
    },
    {
      title: "Cloud Computing Fundamentals",
      issuer: "GL Bajaj Institute of Technology & Management",
      year: "2026",
      badge: "Cloud Architecture",
      file: "/certificates/azure.pdf",
      description: "Virtualization, distributed systems, deployment pipelines, cloud economics, and high availability.",
      color: "from-purple-600 to-pink-500",
    },
  ];

  return (
    <section id="certificates" className="py-24 relative bg-[#0b0f19] text-slate-100">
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
            Formal training and specialized certifications validating my technical competence.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg group"
            >
              <div>
                {/* Top Row: Badge & Year */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800/90 text-cyan-300 border border-slate-700">
                    {cert.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {cert.year}
                  </span>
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
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500 hover:text-white transition-all cursor-pointer"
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f172a] border border-white/20 rounded-3xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/70">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FaAward className="text-cyan-400" />
                  {activeModalCert.title}
                </h3>
                <p className="text-xs text-slate-400">
                  Issued by {activeModalCert.issuer} • {activeModalCert.year}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={activeModalCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                >
                  <FaExternalLinkAlt size={11} />
                  New Tab
                </a>
                <a
                  href={activeModalCert.file}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-600 hover:bg-cyan-500 text-white transition"
                >
                  <FaDownload size={11} />
                  Download
                </a>
                <button
                  onClick={() => setActiveModalCert(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                  aria-label="Close modal"
                >
                  <FaTimes size={18} />
                </button>
              </div>
            </div>

            {/* Modal PDF Viewer Body */}
            <div className="flex-1 bg-slate-950 p-2 overflow-hidden">
              <iframe
                src={activeModalCert.file}
                title={activeModalCert.title}
                className="w-full h-full rounded-xl border border-slate-800"
              />
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;