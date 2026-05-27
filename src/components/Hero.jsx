import React from 'react'
import { ArrowDown, Layers, Cpu, Code } from 'lucide-react'

export default function Hero() {
  const handleScrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-transparent text-[#1b1b1b] dark:text-[#ffffff] overflow-hidden"
      data-animate-section
    >
      {/* Precision scan line */}
      <div className="precision-scan-line" aria-hidden="true" data-hero-animate />

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 pt-28 pb-12 flex flex-col justify-between min-h-[85vh]">
        {/* Main Headline Block */}
        <div className="my-auto max-w-[800px] animate-fade-in">

          {/* Cursive Flourish Indicator */}
          <div
            className="text-3xl text-[#426188] dark:text-[#a3c4f3] mb-4"
            data-hero-animate
            style={{ fontFamily: 'var(--font-control-cursive)', textTransform: 'none', letterSpacing: 'normal' }}
          >
          </div>

          {/* Section badge/label (Montserrat/Control TNT) */}
          {/* <div
            className="inline-flex items-center gap-2 mb-6 border border-[#2b7fff]/20 bg-[#ffffff]/60 dark:bg-[#141925]/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.15em] text-[#2b7fff] dark:text-[#38bdf8]"
            data-hero-animate
            style={{ fontFamily: 'var(--font-control-tnt)' }}
          > */}

          {/* </div> */}

          {/* Compressed Headline (Oswald) */}
          <h1
            className="text-display-large mb-6 uppercase tracking-tight text-[#1b1b1b] dark:text-[#ffffff]"
            data-hero-animate
            style={{ fontFamily: 'var(--font-control-compressed)', lineHeight: '0.85', fontWeight: 900 }}
          >Shahir<br />
            <span className="text-[#2b7fff] dark:text-[#38bdf8]">
              Mansuri
            </span> GenAi Developer.
          </h1>

          <p
            className="text-sm md:text-base text-[#1b1b1b]/80 dark:text-[#f5f5f5]/80 max-w-lg mb-8 leading-[1.6]"
            data-hero-animate
            style={{ fontFamily: 'var(--font-control)' }}
          >
            Building LLM-powered systems, RAG pipelines, fine-tuned open-source models, and production-ready automation workflows with analytical precision.
          </p>

          <div className="flex flex-wrap items-center gap-6" data-hero-animate>
            <button
              onClick={handleScrollToProjects}
              className="btn-primary"
              data-hover-lift
            >
              Projects
            </button>
            <a
              href="#about"
              className="btn-text-link"
              data-hover-lift
            >
              About me
            </a>
          </div>
        </div>

        {/* Spec Sheet Metrics (Vapor gray elevated cards) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12" data-hero-animate>
          <div className="border border-[#2b7fff]/10 p-5 rounded-2xl transition-all duration-300" data-animate-card data-hover-lift>
            <div className="text-[11px] text-[#426188] dark:text-[#a3c4f3] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-medium">
              <Cpu size={13} className="text-[#2b7fff] dark:text-[#38bdf8]" /> Engine Class
            </div>
            <div className="text-[14px] font-medium tracking-tight text-[#1b1b1b] dark:text-[#ffffff]">AI / ML Engineer</div>
          </div>

          <div className="border border-[#2b7fff]/10 p-5 rounded-2xl transition-all duration-300" data-animate-card data-hover-lift>
            <div className="text-[11px] text-[#426188] dark:text-[#a3c4f3] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-medium">
              <Layers size={13} className="text-[#2b7fff] dark:text-[#38bdf8]" /> Max Output
            </div>
            <div className="text-[14px] font-medium tracking-tight text-[#1b1b1b] dark:text-[#ffffff]" data-animate-metric data-metric-target="6" data-metric-suffix="+ Months Internship">
              6+ Months Internship
            </div>
          </div>

          <div className="border border-[#2b7fff]/10 p-5 rounded-2xl transition-all duration-300" data-animate-card data-hover-lift>
            <div className="text-[11px] text-[#426188] dark:text-[#a3c4f3] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-medium">
              <Code size={13} className="text-[#2b7fff] dark:text-[#38bdf8]" /> Agent Latency
            </div>
            <div className="text-[14px] font-medium tracking-tight text-[#1b1b1b] dark:text-[#ffffff]">LangChain / LangGraph</div>
          </div>

          <div className="border border-[#2b7fff]/10 p-5 rounded-2xl transition-all duration-300" data-animate-card data-hover-lift>
            <div className="text-[11px] text-[#426188] dark:text-[#a3c4f3] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full inline-block bg-[#2b7fff] dark:bg-[#38bdf8]"></span> Synthesis
            </div>
            <div className="text-[14px] font-medium tracking-tight text-[#1b1b1b] dark:text-[#ffffff]">RAG / Agents / Fine-tuning</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 right-8 hidden md:flex flex-col items-center gap-1.5 text-[10px] text-[#426188] dark:text-[#a3c4f3] tracking-widest uppercase pointer-events-none font-medium">
        <span>SCROLL</span>
        <ArrowDown size={12} className="animate-bounce text-[#2b7fff] dark:text-[#38bdf8]" />
      </div>
    </section>
  )
}
