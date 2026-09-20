import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp, FaCode, FaHeart } from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#070a10] text-slate-400 py-14 border-t border-slate-800/80 relative">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-slate-800/60">
          
          {/* Brand Column */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white mb-2"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs shadow-md">
                <FaCode />
              </div>
              <span>
                Chandan<span className="text-cyan-400">.dev</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm mt-1">
              MERN Stack Developer & MCA Scholar at GL Bajaj Institute of Technology & Management.
            </p>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-medium">
            <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#certificates" className="hover:text-cyan-400 transition-colors">Certificates</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </nav>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/chandanram2003"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <FaGithub size={15} />
            </a>

            <a
              href="https://www.linkedin.com/in/chandan-ram-246935359"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <FaLinkedin size={15} />
            </a>

            <a
              href="mailto:ck660405@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <FaEnvelope size={15} />
            </a>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white flex items-center justify-center shadow-md shadow-cyan-500/20 hover:-translate-y-0.5 transition-all cursor-pointer ml-2"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <FaArrowUp size={13} />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <p>© 2026 Chandan Ram. All rights reserved.</p>
          <p className="flex items-center gap-1.5 justify-center">
            Designed & Built with <FaHeart className="text-rose-500 text-[10px]" /> using React 19 & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;