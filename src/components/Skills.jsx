import React from 'react'

export default function Skills() {
  const skillCategories = [
    {
      title: "AI & LLMs",
      skills: [
        { name: "Prompt Engineering", value: 90 },
        { name: "RAG Pipelines", value: 92 },
        { name: "LLM APIs", value: 88 },
        { name: "Multi-Agent Systems", value: 86 },
      ]
    },
    {
      title: "ML & Frameworks",
      skills: [
        { name: "Scikit-learn", value: 86 },
        { name: "Hugging Face Transformers", value: 88 },
        { name: "LoRA / QLoRA Fine-tuning", value: 84 },
        { name: "NLP & Tensorflow", value: 80 },
      ]
    },
    {
      title: "Backend & Automation",
      skills: [
        { name: "FastAPI / Flask / Django", value: 88 },
        { name: "Streamlit", value: 86 },
        { name: "n8n / OpenAI Agent Builder", value: 82 },
        { name: "React.js", value: 80 },
      ]
    },
    {
      title: "Data, Retrieval & Tools",
      skills: [
        { name: "FAISS / Pinecone / LlamaCloud", value: 86 },
        { name: "LangChain / LangGraph / CrewAI", value: 90 },
        { name: "Python / GitHub / Docker", value: 88 },
        { name: "MySQL / MongoDB / Supabase", value: 82 },
      ]
    }
  ]

  return (
    <section id="skills" className="min-h-screen flex flex-col justify-center bg-transparent text-[#1b1b1b] dark:text-[#ffffff]" data-animate-section>
      <div className="section-container">
        {/* Section label */}
        <div className="section-label" data-animate-item>
          Capabilities / Technical Stack
        </div>

        <div className="mb-12 max-w-[800px]">
          <h2
            className="text-3xl md:text-4xl font-medium leading-tight tracking-tight mb-4"
            data-animate-item
            style={{ fontFamily: 'var(--font-control-tnt)' }}
          >
            CALIBRATED SPECIFICATIONS
          </h2>
          <p className="text-sm md:text-base text-[#1b1b1b]/80 dark:text-[#f5f5f5]/80" data-animate-item>
            A precise evaluation of resume-aligned technical capabilities across GenAI, RAG, agentic workflows, backend systems, retrieval, and databases.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60 border border-[#bbbbbb]/20 p-6 rounded-2xl transition-all duration-300 hover:border-[#2b7fff] hover:shadow-md backdrop-blur-sm"
              data-animate-card
              data-hover-lift
            >
              <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-[#2b7fff] dark:text-[#38bdf8] mb-6 border-b border-[#bbbbbb]/20 pb-3.5 flex items-center justify-between" style={{ fontFamily: 'var(--font-control-tnt)' }}>
                <span>{category.title}</span>
                <span className="w-1.5 h-1.5 bg-[#2b7fff] dark:bg-[#38bdf8] rounded-full"></span>
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} data-animate-item>
                    <div className="flex justify-between text-xs font-medium uppercase tracking-wider mb-2 text-[#1b1b1b] dark:text-[#ffffff]">
                      <span>{skill.name}</span>
                      <span className="text-[#2b7fff] dark:text-[#38bdf8] tracking-widest">{skill.value}% EFF</span>
                    </div>
                    {/* Outer bar (rounded, gradient wash background) */}
                    <div className="w-full h-1.5 bg-[#ffffff] dark:bg-[#0a0e17] rounded-full overflow-hidden border border-[#bbbbbb]/10">
                      {/* Inner bar (Vivid Azure to Sky Blue gradient) */}
                      <div
                        className="h-full bg-gradient-to-r from-[#2b7fff] to-[#426188] dark:from-[#38bdf8] dark:to-[#426188] rounded-full transition-all duration-1000 ease-out shadow-[0_0_6px_rgba(43,127,255,0.2)]"
                        data-animate-skill-bar
                        data-skill-value={skill.value}
                        style={{ width: `${skill.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
