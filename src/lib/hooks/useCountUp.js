import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DURATION, EASE } from '../animations/easings'
import { prefersReducedMotion } from '../animations/scrollReveal'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useCountUp(target, triggerRef, options = {}) {
  const [display, setDisplay] = useState('0')
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = triggerRef.current
    if (!el) return

    const obj = { val: 0 }

    const tween = gsap.to(obj, {
      val: target,
      duration: prefersReducedMotion() ? 0 : DURATION.countUp,
      ease: EASE.outExpo,
      paused: true,
      onUpdate: () => {
        const formatted =
          options.decimals !== undefined
            ? obj.val.toFixed(options.decimals)
            : Math.round(obj.val).toString()
        setDisplay(`${options.prefix ?? ''}${formatted}${options.suffix ?? ''}`)
      },
    })

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return
        hasAnimated.current = true
        tween.play()
      },
    })

    return () => {
      tween.kill()
      st.kill()
    }
  }, [target, triggerRef, options.prefix, options.suffix, options.decimals])

  return display
}
