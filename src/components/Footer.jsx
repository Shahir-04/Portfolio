import React from 'react'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleLinkClick = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-transparent text-[#1b1b1b] dark:text-[#ffffff]" data-animate-section>
      <div className="max-w-[1200px] mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <span
              className="text-2xl font-semibold tracking-normal flex items-center gap-1.5"
              data-animate-item
              style={{ fontFamily: 'var(--font-control-cursive)', textTransform: 'none' }}
            >
              Shahir Mansuri
              <span className="w-2 h-2 bg-[#2b7fff] dark:bg-[#38bdf8] rounded-full animate-ping"></span>
            </span>
            <p className="text-xs text-[#1b1b1b]/70 dark:text-[#f5f5f5]/70 max-w-xs leading-relaxed" data-animate-item style={{ fontFamily: 'var(--font-control)' }}>
              Precision Generative AI Developer. Building reliable systems with high scalability and custom integrations.
            </p>
            <div className="flex gap-3.5 pt-2">
              <a
                href="https://github.com/Shahir-04"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#bbbbbb]/30 dark:border-white/10 rounded-lg flex items-center justify-center text-[#1b1b1b]/70 dark:text-[#f5f5f5]/70 hover:text-[#2b7fff] dark:hover:text-[#38bdf8] hover:border-[#2b7fff] dark:hover:border-[#38bdf8] transition-all bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60"
                data-hover-lift
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/shahir-mansuri-7119b3275/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#bbbbbb]/30 dark:border-white/10 rounded-lg flex items-center justify-center text-[#1b1b1b]/70 dark:text-[#f5f5f5]/70 hover:text-[#2b7fff] dark:hover:text-[#38bdf8] hover:border-[#2b7fff] dark:hover:border-[#38bdf8] transition-all bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60"
                data-hover-lift
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:shahirmansuri3100@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#bbbbbb]/30 dark:border-white/10 rounded-lg flex items-center justify-center text-[#1b1b1b]/70 dark:text-[#f5f5f5]/70 hover:text-[#2b7fff] dark:hover:text-[#38bdf8] hover:border-[#2b7fff] dark:hover:border-[#38bdf8] transition-all bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60"
                data-hover-lift
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>



        </div>

        {/* Bottom Block */}
        <div className="border-t border-[#bbbbbb]/20 dark:border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[#1b1b1b]/60 dark:text-[#f5f5f5]/60" style={{ fontFamily: 'var(--font-control)' }}>
            © {currentYear} SHAHIR MANSURI. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  )
}
