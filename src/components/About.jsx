import React from 'react'
import { Server, Compass, Zap, ShieldAlert } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="min-h-screen flex flex-col justify-center bg-transparent text-[#1b1b1b] dark:text-[#ffffff]" data-animate-section>
      <div className="section-container">
        {/* Section label */}
        <div className="section-label" data-animate-item>
          System Profile
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-start">
          {/* Column 1: Display Statement */}
          <div className="md:col-span-5">
            <h2
              className="text-3xl md:text-4xl font-medium leading-tight tracking-tight mb-6"
              data-animate-item
              style={{ fontFamily: 'var(--font-control-tnt)' }}
            >
              BRIDGING THE GAP <br />
              BETWEEN COMPUTE AND <br />
              <span className="text-[#2b7fff] dark:text-[#38bdf8] block mt-2" style={{ fontFamily: 'var(--font-control-cursive)', textTransform: 'none', letterSpacing: 'normal', fontSize: '36px' }}>
                Semantic Reasoning
              </span>
            </h2>
            <div className="w-12 h-0.5 bg-[#2b7fff] rounded-full mb-6" data-animate-item></div>
          </div>

          {/* Column 2: Bio and Details */}
          <div className="md:col-span-7 space-y-6">
            <p className="text-sm md:text-base text-[#1b1b1b]/80 dark:text-[#f5f5f5]/80 leading-[1.6]" data-animate-item>
              I am Shahir Mansuri, an aspiring AI/ML Engineer with 8+ months of hands-on internship experience building LLM-powered systems, RAG pipelines, and fine-tuned open-source models.
            </p>
            <p className="text-sm md:text-base text-[#1b1b1b]/70 dark:text-[#f5f5f5]/70 leading-[1.6]" data-animate-item>
              My work spans LangChain, LangGraph, Mem0, FastAPI, CrewAI, vector databases, and production-level automation workflows. I enjoy applying analytical AI knowledge to real-world problems and contributing to innovative GenAI projects.
            </p>

            {/* Quick credentials / focus pillars (Vapor Gray elevated cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="border border-[#bbbbbb]/20 p-6 rounded-2xl transition-all duration-300 bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60 backdrop-blur-sm" data-animate-card data-hover-lift>
                <div className="flex items-center gap-2.5 mb-3 text-[#2b7fff] dark:text-[#38bdf8]">
                  <div className="p-2 rounded-lg bg-[#2b7fff]/10">
                    <Compass size={18} />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1b1b1b] dark:text-[#ffffff]" style={{ fontFamily: 'var(--font-control)' }}>Agentic Planning</span>
                </div>
                <p className="text-xs text-[#1b1b1b]/75 dark:text-[#f5f5f5]/75 leading-relaxed">
                  Developing multi-agent workflows with CrewAI, LangGraph, automation pipelines, and external tool integration.
                </p>
              </div>

              <div className="border border-[#bbbbbb]/20 p-6 rounded-2xl transition-all duration-300 bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60 backdrop-blur-sm" data-animate-card data-hover-lift>
                <div className="flex items-center gap-2.5 mb-3 text-[#2b7fff] dark:text-[#38bdf8]">
                  <div className="p-2 rounded-lg bg-[#2b7fff]/10">
                    <Server size={18} />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1b1b1b] dark:text-[#ffffff]" style={{ fontFamily: 'var(--font-control)' }}>RAG & Memory</span>
                </div>
                <p className="text-xs text-[#1b1b1b]/75 dark:text-[#f5f5f5]/75 leading-relaxed">
                  Building RAG pipelines with LangChain, vector databases, Mem0, Cognee, Supermemory, and LlamaIndex-style retrieval.
                </p>
              </div>

              <div className="border border-[#bbbbbb]/20 p-6 rounded-2xl transition-all duration-300 bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60 backdrop-blur-sm" data-animate-card data-hover-lift>
                <div className="flex items-center gap-2.5 mb-3 text-[#2b7fff] dark:text-[#38bdf8]">
                  <div className="p-2 rounded-lg bg-[#2b7fff]/10">
                    <Zap size={18} />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1b1b1b] dark:text-[#ffffff]" style={{ fontFamily: 'var(--font-control)' }}>Fine-Tuning</span>
                </div>
                <p className="text-xs text-[#1b1b1b]/75 dark:text-[#f5f5f5]/75 leading-relaxed">
                  Fine-tuning Hugging Face models with LlamaFactory, Xtuner, Unsloth, LoRA, QLoRA, and synthetic training data.
                </p>
              </div>

              <div className="border border-[#bbbbbb]/20 p-6 rounded-2xl transition-all duration-300 bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60 backdrop-blur-sm" data-animate-card data-hover-lift>
                <div className="flex items-center gap-2.5 mb-3 text-[#2b7fff] dark:text-[#38bdf8]">
                  <div className="p-2 rounded-lg bg-[#2b7fff]/10">
                    <ShieldAlert size={18} />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1b1b1b] dark:text-[#ffffff]" style={{ fontFamily: 'var(--font-control)' }}>Recognition</span>
                </div>
                <p className="text-xs text-[#1b1b1b]/75 dark:text-[#f5f5f5]/75 leading-relaxed">
                  B.Tech in Artificial Intelligence and Data Science from A D Patel Institute of Technology. CGPA : 9.05. Grand Finalist of CVMU Hackathon 2025.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
