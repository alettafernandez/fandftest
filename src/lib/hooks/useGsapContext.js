import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function useGsapContext(scope) {
  const ctx = useRef(null)

  useEffect(() => {
    if (!scope.current) return
    ctx.current = gsap.context(() => {}, scope)
    return () => {
      ctx.current?.revert()
    }
  }, [scope])

  return ctx
}
