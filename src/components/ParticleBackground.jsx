import React, { useEffect, useRef } from 'react'

export default function ParticleBackground({ theme }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    let mouse = { x: null, y: null, radius: 150 }

    const isDark = theme === 'dark'
    const colorTheme = {
      particle: isDark ? 'rgba(59, 130, 246, 0.45)' : 'rgba(37, 99, 235, 0.35)',
      line: isDark ? 'rgba(59, 130, 246, 0.08)' : 'rgba(37, 99, 235, 0.07)',
      mouseLine: isDark ? 'rgba(59, 130, 246, 0.18)' : 'rgba(37, 99, 235, 0.12)',
    }

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.radius = Math.random() * 2 + 1
        this.baseX = this.x
        this.baseY = this.y
      }

      update(scrollOffset) {
        // Apply normal velocity
        this.x += this.vx
        this.y += this.vy

        // Keep inside canvas bounds
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy

        // Mouse interaction (repulsion/attraction)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x
          const dy = this.y - mouse.y
          const distance = Math.hypot(dx, dy)
          
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius
            const angle = Math.atan2(dy, dx)
            // Push particles away slightly
            this.x += Math.cos(angle) * force * 1.5
            this.y += Math.sin(angle) * force * 1.5
          }
        }

        // Apply scroll drift influence
        this.y += scrollOffset * 0.05
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = colorTheme.particle
        ctx.fill()
      }
    }

    const initParticles = () => {
      particles = []
      // Scale density by screen size
      const density = Math.min(Math.floor((canvas.width * canvas.height) / 11000), 100)
      for (let i = 0; i < density; i++) {
        particles.push(new Particle())
      }
    }

    let lastScrollY = window.scrollY
    let scrollDelta = 0

    const drawConnectorLines = () => {
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i]
        
        // Connect to other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.hypot(dx, dy)

          if (dist < 100) {
            const alpha = (100 - dist) / 100 * 0.5
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = colorTheme.line.replace('0.08', (alpha * 0.15).toFixed(3)).replace('0.07', (alpha * 0.12).toFixed(3))
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        // Connect to mouse pointer
        if (mouse.x !== null && mouse.y !== null) {
          const mdx = p1.x - mouse.x
          const mdy = p1.y - mouse.y
          const mdist = Math.hypot(mdx, mdy)

          if (mdist < mouse.radius) {
            const alpha = (mouse.radius - mdist) / mouse.radius
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = colorTheme.mouseLine.replace('0.18', (alpha * 0.25).toFixed(3)).replace('0.12', (alpha * 0.2).toFixed(3))
            ctx.lineWidth = 1.0
            ctx.stroke()
          }
        }
      }
    }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      scrollDelta = currentScrollY - lastScrollY
      lastScrollY = currentScrollY
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.forEach((p) => {
        p.update(scrollDelta)
        p.draw()
      })

      drawConnectorLines()

      // Damping scroll influence
      scrollDelta *= 0.9

      animationFrameId = requestAnimationFrame(animate)
    }

    // Set up events
    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Initialize
    resizeCanvas()
    animate()

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [theme])

  return <canvas id="particle-canvas" ref={canvasRef} />
}
