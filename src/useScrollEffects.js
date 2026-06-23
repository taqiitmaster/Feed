import { useEffect } from 'react'

// Ports the original reveal-on-scroll behaviour. Counters are handled by the
// <Counter> component; this hook only manages the `.reveal` fade-ins.
export default function useScrollEffects() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll('.reveal'))
    let io
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in')
              io.unobserve(e.target)
            }
          })
        },
        { threshold: 0.12 }
      )
      reveals.forEach((el) => io.observe(el))
    } else {
      reveals.forEach((el) => el.classList.add('in'))
    }

    // safety net: never leave content hidden
    const t = setTimeout(() => reveals.forEach((el) => el.classList.add('in')), 3000)

    return () => {
      clearTimeout(t)
      if (io) io.disconnect()
    }
  }, [])
}
