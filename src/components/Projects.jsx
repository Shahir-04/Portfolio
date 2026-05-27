import React, { useState } from 'react'
import { ArrowRight, Bot, Code2, Database, HeartPulse } from 'lucide-react'

export default function Projects() {
  const projectsData = [
    {
      num: "01",
      title: "MediMind",
      type: "Personalized AI Medical Assistant",
      icon: <HeartPulse size={20} className="text-[#2b7fff] dark:text-[#38bdf8]" />,
      desc: "Developed a full-stack AI healthcare assistant with persistent memory, dynamic symptom detection, automated report analysis, and OTP-based email verification.",
      specs: [
        { label: "Timeline", val: "Feb 2026 - Apr 2026" },
        { label: "Memory Layer", val: "Mem0" },
        { label: "Model", val: "AvaliEV / ChatDoctor" }
      ],
      tech: ["GenAI", "React", "Mem0", "Fine-tuned LLM"],
      link: "https://github.com/Shahir-04"
    },
    {
      num: "02",
      title: "Bot Detection System",
      type: "AI CAPTCHA Alternative",
      icon: <Bot size={20} className="text-[#2b7fff] dark:text-[#38bdf8]" />,
      desc: "Built an AI-powered CAPTCHA replacement using behavioral features and optimized a scikit-learn model for high detection accuracy with low false positives.",
      specs: [
        { label: "Timeline", val: "Nov 2024 - Jan 2025" },
        { label: "Backend", val: "FastAPI / Flask" },
        { label: "Security", val: "API Key Auth" }
      ],
      tech: ["Machine Learning", "Web Development", "API Development", "Scikit-learn"],
      link: "https://github.com/Shahir-04"
    },
    {
      num: "03",
      title: "Market Research Automation System",
      type: "Agentic AI Research Pipeline",
      icon: <Database size={20} className="text-[#2b7fff] dark:text-[#38bdf8]" />,
      desc: "Orchestrated multi-agent workflows for market research, competitive intelligence, and business analysis through sequential task pipelines.",
      specs: [
        { label: "Timeline", val: "March 2026" },
        { label: "Agents", val: "CrewAI" },
        { label: "Collection", val: "SerperDev / Selenium" }
      ],
      tech: ["Agentic AI", "CrewAI", "Web Scraping", "Business Intelligence"],
      link: "https://github.com/Shahir-04"
    },
    {
      num: "04",
      title: "AI Web Scraper",
      type: "NLP Web Query System",
      icon: <Code2 size={20} className="text-[#2b7fff] dark:text-[#38bdf8]" />,
      desc: "Scraped dynamic web content with BeautifulSoup4 and Selenium, then used Llama 3.1 through Ollama for AI-driven question answering on extracted data.",
      specs: [
        { label: "Timeline", val: "Feb 2025" },
        { label: "Interface", val: "Streamlit" },
        { label: "LLM Runtime", val: "Llama 3.1 / Ollama" }
      ],
      tech: ["Web Scraping", "NLP", "Streamlit", "GenAI"],
      link: "https://github.com/Shahir-04"
    }
  ]

  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center bg-transparent text-[#1b1b1b] dark:text-[#ffffff]" data-animate-section>
      <div className="section-container">
        {/* Section label */}
        <div className="section-label" data-animate-item>
          Active Architectures
        </div>

        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <h2
              className="text-3xl md:text-4xl font-medium leading-tight tracking-tight mb-4"
              data-animate-item
              style={{ fontFamily: 'var(--font-control-tnt)' }}
            >
              SELECTED DEVELOPMENTS
            </h2>
            <p className="text-sm md:text-base text-[#1b1b1b]/80 dark:text-[#f5f5f5]/80" data-animate-item>
              Resume projects spanning healthcare GenAI, behavioral bot detection, agentic market research automation, and AI-assisted web scraping.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <div
              key={idx}
              className="group border border-[#bbbbbb]/20 p-8 flex flex-col justify-between transition-all duration-500 hover:border-[#2b7fff] bg-[#ffffff]/60 dark:bg-[#141925]/60 backdrop-blur-sm rounded-2xl relative hover:shadow-md"
              data-animate-card
              data-hover-lift
              onMouseEnter={() => setActiveProject(idx)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 border border-[#bbbbbb]/20 rounded-xl bg-[#ffffff]/80 dark:bg-[#0a0e17]/80 flex items-center justify-center transition-all duration-300 group-hover:border-[#2b7fff]/40" data-animate-item>
                      {project.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-wider text-[#2b7fff] dark:text-[#38bdf8]" style={{ fontFamily: 'var(--font-control-tnt)' }}>
                        {project.type}
                      </span>
                      <h3 className="text-xl font-bold tracking-tight text-[#1b1b1b] dark:text-[#ffffff]">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <span className="text-4xl font-black text-[#bbbbbb]/20 tracking-tighter group-hover:text-[#2b7fff]/30 transition-colors" data-animate-metric style={{ fontFamily: 'var(--font-control-compressed)' }}>
                    {project.num}
                  </span>
                </div>

                <p className="text-xs md:text-sm text-[#1b1b1b]/80 dark:text-[#f5f5f5]/80 mb-8 leading-[1.6] min-h-[48px]" data-animate-item>
                  {project.desc}
                </p>

                <div className="border-t border-b border-[#bbbbbb]/20 py-4 mb-8 space-y-2.5">
                  {project.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex justify-between text-[11px] uppercase tracking-wider font-medium">
                      <span className="text-[#426188] dark:text-[#a3c4f3]">{spec.label}</span>
                      <span className="text-[#1b1b1b] dark:text-[#ffffff]">{spec.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] font-medium uppercase tracking-wider bg-[#2b7fff]/10 dark:bg-[#38bdf8]/10 text-[#2b7fff] dark:text-[#38bdf8] px-3 py-1 rounded-full border border-[#2b7fff]/10"
                      data-animate-item
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary py-2 px-4 text-xs flex items-center gap-1.5"
                >
                  <span>View on GitHub</span>
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
