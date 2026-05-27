import React from 'react'
import { Calendar } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      role: "AI/ML Intern",
      company: "EnactOn Technologies",
      period: "5 Months (ongoing)",
      bullets: [
        "Worked on AI/ML projects involving LLMs, automation workflows, and data pipelines.",
        "Developed RAG pipelines using LangChain, LangGraph, and CrewAI; resolved persistent memory challenges using Mem0, Cognee, and Supermemory.",
        "Fine-tuned open-source Hugging Face models using LlamaFactory, Xtuner, and Unsloth; generated synthetic training data via Meta's SyntheticDataKit.",
        "Debugged and iterated on production-level AI systems in a collaborative team environment."
      ]
    },
    {
      role: "SDE Intern",
      company: "Bluestock Fintech",
      period: "2 Months",
      bullets: [
        "Developed an IPO web application with REST API backend support.",
        "Handled data fetching, authentication, and structured API responses.",
        "Built backend logic for application workflows while collaborating in a software engineering environment."
      ]
    },
    {
      role: "B.Tech - Artificial Intelligence And Data Science",
      company: "A D Patel Institute of Technology",
      period: "2022 - 2026",
      bullets: [
        "Studying at A D Patel Institute of Technology, Charutar Vidya Mandal University, Gujarat, India.",
        "Current CGPA : 9.05.",
        "Grand Finalist of CVMU Hackathon 2025 for Bot Detection System - A Smarter Alternative to CAPTCHA."
      ]
    }
  ]

  return (
    <section id="experience" className="experience-section" data-animate-section>
      <div className="section-container">
        <div className="section-label" data-animate-item>Operational History</div>

        <div className="experience-heading">
          <h2
            className="text-3xl md:text-4xl font-light leading-tight tracking-tight mb-4"
            data-animate-item
            style={{ fontFamily: 'var(--font-bmwtypenextlatin-light)', fontWeight: 300 }}
          >
            Experience
          </h2>
          <p className="text-base text-[#262626]/85" data-animate-item>
            A chronological log of internship work, AI/ML engineering practice, education, and technical achievements.
          </p>
        </div>

        <div className="experience-timeline" aria-label="Experience timeline">
          {experiences.map((exp, idx) => {
            const sideClass = idx % 2 === 0 ? 'timeline-entry--left' : 'timeline-entry--right'

            return (
              <article
                key={idx}
                className={`timeline-entry ${sideClass}`}
              >
                <div className="timeline-card-wrap">
                  <div className="timeline-card" data-animate-card data-hover-lift>
                    <div className="timeline-card-header">
                      <div>
                        <span className="timeline-company">{exp.company}</span>
                        <h3 className="timeline-role">{exp.role}</h3>
                      </div>

                      <div className="timeline-period">
                        <Calendar size={12} className="text-[#1c69d4]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="timeline-bullets" data-animate-item>
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="timeline-node" aria-hidden="true">
                  <span>{idx + 1}</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
