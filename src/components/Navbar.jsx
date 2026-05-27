import React, { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react'

export default function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ]

  const handleLinkClick = (id) => {
    setIsOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      {/* Centered floating pill / notch */}
      <div className={`pointer-events-auto ${scrolled ? 'navbar-pill' : 'navbar-top'}`}>
        <div className={`flex items-center gap-6 ${!scrolled ? 'max-w-[1200px] mx-auto w-full justify-between' : ''}`}>
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleLinkClick('home') }}
            className="navbar-logo"
          >
            Shahir Mansuri
            <span style={{ width: '6px', height: '6px', background: '#2b7fff', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.id) }}
                className={`btn-text-link ${activeSection === link.id ? 'active' : ''}`}
                data-hover-lift
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[#bbbbbb]/30 hover:border-[#2b7fff] dark:hover:border-[#38bdf8] text-[var(--color-text-primary)] hover:text-[#2b7fff] dark:hover:text-[#38bdf8] transition-all bg-[#ffffff]/30 dark:bg-[#ffffff]/05 backdrop-blur-sm cursor-pointer"
              aria-label="Toggle theme"
              style={{ borderRadius: 'var(--radius-buttons)' }}
              data-hover-lift
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => handleLinkClick('contact')}
              className="btn-primary !py-2 !px-4 !text-xs"
              data-hover-lift
            >
              Initiate Project <ArrowUpRight size={13} />
            </button>
          </div>

          {/* Mobile: theme + hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[#bbbbbb]/30 text-[var(--color-text-primary)] transition-all bg-[#ffffff]/30 dark:bg-[#ffffff]/05"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[var(--color-text-primary)] focus:outline-none p-2 border border-[#bbbbbb]/30 rounded-lg bg-[#ffffff]/30 dark:bg-[#ffffff]/05"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 top-0 pt-[72px] bg-[#ffffff]/95 dark:bg-[#0a0e17]/95 z-40 md:hidden transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'
        } backdrop-blur-md pointer-events-auto`}>
        <div className="flex flex-col p-8 gap-6 h-[calc(100vh-72px)] justify-between">
          <div className="flex flex-col gap-6 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.id) }}
                className={`text-xl font-medium uppercase tracking-wider border-b border-[#f1f1f1] dark:border-[rgba(255,255,255,0.08)] pb-3 flex items-center justify-between ${activeSection === link.id
                  ? 'text-[#2b7fff] dark:text-[#38bdf8]'
                  : 'text-[var(--color-text-primary)]'
                  }`}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={16} className="opacity-40" />
              </a>
            ))}
          </div>

          <div className="pb-16 flex flex-col gap-4">
            <button
              onClick={() => handleLinkClick('contact')}
              className="btn-primary w-full justify-center"
            >
              Initiate Project
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
