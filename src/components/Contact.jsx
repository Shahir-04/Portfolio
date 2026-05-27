import React, { useState } from 'react'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle, loading, success, error

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('error')
      return
    }

    setStatus('loading')

    // Simulate API request
    setTimeout(() => {
      setStatus('success')
      setFormState({ name: '', email: '', message: '' })

      // Trigger canvas-confetti for a premium experience
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2b7fff', '#38bdf8', '#1b1b1b']
      })
    }, 1500)
  }

  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center bg-transparent text-[#1b1b1b] dark:text-[#ffffff]" data-animate-section>
      <div className="section-container">
        {/* Section label */}
        <div className="section-label" data-animate-item>
          Transmission Interface
        </div>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Column 1: Info */}
          <div className="md:col-span-5 space-y-6">
            <h2
              className="text-3xl md:text-4xl font-medium leading-tight tracking-tight"
              data-animate-item
              style={{ fontFamily: 'var(--font-control-tnt)' }}
            >
              ESTABLISH CONNECTION
            </h2>
            <p className="text-sm md:text-base text-[#1b1b1b]/80 dark:text-[#f5f5f5]/80 leading-[1.6]" data-animate-item>
              Have an architecture to discuss, a model to optimize, or an agent pipeline to implement? Submit the system log form to establish communications.
            </p>

            <div className="border border-[#bbbbbb]/20 p-6 space-y-5 bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300" data-animate-card data-hover-lift>
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#bbbbbb] dark:text-[#6b7280] block mb-1" style={{ fontFamily: 'var(--font-control)' }}>Endpoint</span>
                <a href="mailto:shahirmansuri3100@gmail.com" className="text-sm font-semibold text-[#1b1b1b] dark:text-[#ffffff] hover:text-[#2b7fff] dark:hover:text-[#38bdf8] transition-colors" style={{ fontFamily: 'var(--font-control)' }}>
                  shahirmansuri3100@gmail.com
                </a>
              </div>
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#bbbbbb] dark:text-[#6b7280] block mb-1" style={{ fontFamily: 'var(--font-control)' }}>Co-ordinates</span>
                <span className="text-sm font-semibold text-[#1b1b1b] dark:text-[#ffffff]" style={{ fontFamily: 'var(--font-control)' }}>
                  Gujarat, India
                </span>
              </div>
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#bbbbbb] dark:text-[#6b7280] block mb-1" style={{ fontFamily: 'var(--font-control)' }}>Networks</span>
                <div className="flex flex-col gap-1.5" style={{ fontFamily: 'var(--font-control)' }}>
                  <a href="https://github.com/Shahir-04" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#1b1b1b] dark:text-[#ffffff] hover:text-[#2b7fff] dark:hover:text-[#38bdf8] transition-colors">
                    GitHub / Shahir-04
                  </a>
                  <a href="https://www.linkedin.com/in/shahir-mansuri-7119b3275/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#1b1b1b] dark:text-[#ffffff] hover:text-[#2b7fff] dark:hover:text-[#38bdf8] transition-colors">
                    LinkedIn / Shahir Mansuri
                  </a>
                </div>
              </div>
              <div className="pt-2">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#bbbbbb] dark:text-[#6b7280] block mb-1.5" style={{ fontFamily: 'var(--font-control)' }}>Status</span>
                <span className="text-xs font-semibold text-[#2b7fff] dark:text-[#38bdf8] bg-[#2b7fff]/10 dark:bg-[#38bdf8]/10 rounded-full border border-[#2b7fff]/20 dark:border-[#38bdf8]/20 px-3.5 py-1 inline-block uppercase tracking-wider animate-pulse" style={{ fontFamily: 'var(--font-control)' }}>
                  Open for Collaborations
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Form */}
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="border border-[#bbbbbb]/20 p-6 md:p-8 bg-[#f5f5f5]/60 dark:bg-[#1b202e]/60 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300" data-animate-card data-hover-lift>

              {status === 'success' && (
                <div className="mb-6 bg-[#2b7fff]/10 dark:bg-[#38bdf8]/10 border border-[#2b7fff]/30 dark:border-[#38bdf8]/30 rounded-xl p-4 text-[#2b7fff] dark:text-[#38bdf8] text-xs font-semibold flex items-center gap-3">
                  <CheckCircle2 size={18} />
                  <span>TRANSMISSION RECEIVED SUCCESSFULY. CONFIRMED.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 bg-red-55 dark:bg-red-950/20 border border-red-500/30 rounded-xl p-4 text-red-700 dark:text-red-400 text-xs font-semibold flex items-center gap-3">
                  <AlertCircle size={18} />
                  <span>ERROR: INVALID PARAMETERS. ALL FIELDS REQUIRED.</span>
                </div>
              )}

              <div className="form-group" data-animate-item>
                <label className="form-label" htmlFor="name">Sender Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="e.g. Dr. Ada Lovelace"
                  className="form-input"
                  disabled={status === 'loading'}
                  required
                />
              </div>

              <div className="form-group" data-animate-item>
                <label className="form-label" htmlFor="email">Return Address (Email)</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="e.g. ada@analyticalengine.org"
                  className="form-input"
                  disabled={status === 'loading'}
                  required
                />
              </div>

              <div className="form-group" data-animate-item>
                <label className="form-label" htmlFor="message">Message Payload</label>
                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Describe your model goals, datasets, or pipeline constraints..."
                  className="form-textarea"
                  disabled={status === 'loading'}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary w-full justify-center flex items-center gap-2 cursor-pointer"
                data-hover-lift
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#2b7fff] dark:bg-[#38bdf8] rounded-full animate-ping"></span>
                    TRANSMITTING...
                  </span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
