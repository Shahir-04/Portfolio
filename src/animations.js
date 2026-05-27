import { animate, createTimeline, stagger } from 'animejs'

const SELECTORS = {
  section: '[data-animate-section]',
  item: '[data-animate-item]',
  card: '[data-animate-card]',
  metric: '[data-animate-metric]',
  skillBar: '[data-animate-skill-bar]',
  hoverLift: '[data-hover-lift]',
  heroItem: '[data-hero-animate]',
}

const toArray = (target, scope = document) => Array.from(scope.querySelectorAll(target))

const prefersReducedMotion = () => (
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
)

function revealReducedMotion() {
  document.documentElement.classList.add('reduced-motion')

  toArray(`${SELECTORS.item}, ${SELECTORS.card}, ${SELECTORS.heroItem}`).forEach((element) => {
    element.classList.add('is-visible')
  })

  toArray(SELECTORS.skillBar).forEach((bar) => {
    bar.style.width = `${bar.dataset.skillValue || 100}%`
  })
}

function animateHero() {
  const hero = document.querySelector('#home')
  if (!hero) return

  const heroItems = toArray(SELECTORS.heroItem, hero)
  const metrics = toArray(SELECTORS.metric, hero)

  createTimeline({ defaults: { ease: 'outCubic' } })
    .add(heroItems, {
      opacity: [0, 1],
      y: [28, 0],
      duration: 720,
      delay: stagger(90),
    })
    .add(metrics, {
      opacity: [0, 1],
      x: [-18, 0],
      duration: 560,
      delay: stagger(70),
    }, '-=260')

  const scanLine = hero.querySelector('.precision-scan-line')
  if (scanLine) {
    animate(scanLine, {
      x: ['-120%', '120%'],
      opacity: [0, 0.7, 0],
      duration: 2400,
      delay: 420,
      ease: 'inOutQuad',
    })
  }
}

function animateMetric(metric) {
  if (metric.dataset.metricAnimated === 'true') return

  const target = Number(metric.dataset.metricTarget)
  if (!Number.isFinite(target)) {
    metric.dataset.metricAnimated = 'true'
    return
  }

  const prefix = metric.dataset.metricPrefix || ''
  const suffix = metric.dataset.metricSuffix || ''
  const decimals = Number(metric.dataset.metricDecimals || 0)
  const state = { value: 0 }

  metric.dataset.metricAnimated = 'true'
  animate(state, {
    value: target,
    duration: 1100,
    ease: 'outExpo',
    onUpdate: () => {
      metric.textContent = `${prefix}${state.value.toFixed(decimals)}${suffix}`
    },
    onComplete: () => {
      metric.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`
    },
  })
}

function animateSkillBar(bar) {
  if (bar.dataset.skillAnimated === 'true') return

  const value = Number(bar.dataset.skillValue || 0)
  bar.dataset.skillAnimated = 'true'
  animate(bar, {
    width: [`0%`, `${value}%`],
    duration: 1050,
    ease: 'outExpo',
  })
}

function animateSingleCard(card) {
  if (card.dataset.cardAnimated === 'true') return
  card.dataset.cardAnimated = 'true'
  card.classList.add('is-visible')

  animate(card, {
    opacity: [0, 1],
    y: [32, 0],
    duration: 720,
    ease: 'outCubic',
  })

  toArray(SELECTORS.metric, card).forEach(animateMetric)
  toArray(SELECTORS.skillBar, card).forEach(animateSkillBar)
}

function animateSection(section) {
  if (section.dataset.sectionAnimated === 'true') return

  section.dataset.sectionAnimated = 'true'
  section.classList.add('is-visible')

  const items = toArray(SELECTORS.item, section)

  if (items.length) {
    animate(items, {
      opacity: [0, 1],
      y: [26, 0],
      duration: 620,
      delay: stagger(75),
      ease: 'outCubic',
    })
  }

  toArray(SELECTORS.metric, section).forEach((metric) => {
    if (!metric.closest(SELECTORS.card)) {
      animateMetric(metric)
    }
  })
  toArray(SELECTORS.skillBar, section).forEach((bar) => {
    if (!bar.closest(SELECTORS.card)) {
      animateSkillBar(bar)
    }
  })
}

function setupScrollReveals(cleanups) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return

      animateSection(entry.target)
      sectionObserver.unobserve(entry.target)
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -5% 0px',
  })

  toArray(SELECTORS.section).forEach((section) => sectionObserver.observe(section))
  cleanups.push(() => sectionObserver.disconnect())

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return

      animateSingleCard(entry.target)
      cardObserver.unobserve(entry.target)
    })
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px',
  })

  toArray(SELECTORS.card).forEach((card) => cardObserver.observe(card))
  cleanups.push(() => cardObserver.disconnect())
}

function setupHoverMotion(cleanups) {
  toArray(SELECTORS.hoverLift).forEach((element) => {
    const enter = () => {
      animate(element, {
        y: -6,
        scale: 1.01,
        duration: 260,
        ease: 'outCubic',
      })
    }

    const leave = () => {
      animate(element, {
        y: 0,
        scale: 1,
        duration: 300,
        ease: 'outCubic',
      })
    }

    element.addEventListener('mouseenter', enter)
    element.addEventListener('mouseleave', leave)
    element.addEventListener('focusin', enter)
    element.addEventListener('focusout', leave)

    cleanups.push(() => {
      element.removeEventListener('mouseenter', enter)
      element.removeEventListener('mouseleave', leave)
      element.removeEventListener('focusin', enter)
      element.removeEventListener('focusout', leave)
    })
  })
}

function setupHeroDepth(cleanups) {
  const hero = document.querySelector('#home')
  if (!hero) return

  const depthLayers = toArray('[data-depth]', hero)
  if (!depthLayers.length) return

  let frame = 0
  let pointerX = 0
  let pointerY = 0

  const renderDepth = () => {
    frame = 0
    const rect = hero.getBoundingClientRect()
    const scrollProgress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1)

    depthLayers.forEach((layer) => {
      const depth = Number(layer.dataset.depth || 1)
      const x = pointerX * depth
      const y = (pointerY * depth) + (scrollProgress * depth * -18)
      layer.style.transform = `translate3d(${x}px, ${y}px, 0)`
    })
  }

  const requestRender = () => {
    if (!frame) frame = window.requestAnimationFrame(renderDepth)
  }

  const pointerMove = (event) => {
    const rect = hero.getBoundingClientRect()
    pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 16
    pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 16
    requestRender()
  }

  const scroll = () => requestRender()

  hero.addEventListener('pointermove', pointerMove)
  window.addEventListener('scroll', scroll, { passive: true })
  cleanups.push(() => {
    hero.removeEventListener('pointermove', pointerMove)
    window.removeEventListener('scroll', scroll)
    if (frame) window.cancelAnimationFrame(frame)
  })
}

export function initPortfolioAnimations() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {}
  }

  const cleanups = []

  if (prefersReducedMotion()) {
    revealReducedMotion()
    return () => {}
  }

  document.documentElement.classList.add('animations-ready')
  toArray(SELECTORS.skillBar).forEach((bar) => {
    bar.style.width = '0%'
  })

  animateHero()
  const hero = document.querySelector('#home')
  if (hero) hero.dataset.sectionAnimated = 'true'
  setupScrollReveals(cleanups)
  setupHoverMotion(cleanups)
  setupHeroDepth(cleanups)

  return () => {
    cleanups.forEach((cleanup) => cleanup())
    document.documentElement.classList.remove('animations-ready')
  }
}
