import React, { useState, useEffect, useRef } from 'react'

export default function TextScramble({ text, speed = 25, delay = 0, triggerOnHover = false }) {
  const [displayText, setDisplayText] = useState(text)
  const intervalRef = useRef(null)
  const chars = '01#$&%*?@XYZ▲▼◀▶■◆'

  const scramble = () => {
    let iteration = 0
    clearInterval(intervalRef.current)
    
    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (index < iteration) {
              return text[index]
            }
            if (char === ' ') return ' '
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join('')
      )
      
      if (iteration >= text.length) {
        clearInterval(intervalRef.current)
      }
      
      iteration += 1 / 2
    }, speed)
  }

  useEffect(() => {
    setDisplayText(text)
    if (!triggerOnHover) {
      const timeout = setTimeout(scramble, delay)
      return () => {
        clearTimeout(timeout)
        clearInterval(intervalRef.current)
      }
    }
  }, [text, delay, triggerOnHover])

  const handleMouseEnter = () => {
    if (triggerOnHover) {
      scramble()
    }
  }

  return (
    <span onMouseEnter={handleMouseEnter} style={{ display: 'inline-block' }}>
      {displayText}
    </span>
  )
}
