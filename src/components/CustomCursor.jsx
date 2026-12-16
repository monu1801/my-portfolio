import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(fine.matches && !reduce.matches)
    update()
    fine.addEventListener('change', update)
    reduce.addEventListener('change', update)
    return () => {
      fine.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`
      }
    }
    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`
      }
      raf = requestAnimationFrame(loop)
    }
    const onOver = (e) => {
      const t = e.target
      if (t.closest('a, button, input, textarea, [data-cursor="pointer"]')) setHovering(true)
    }
    const onOut = (e) => {
      const t = e.target
      if (t.closest('a, button, input, textarea, [data-cursor="pointer"]')) setHovering(false)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ringRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[90] mix-blend-difference"
        style={{ marginLeft: -18, marginTop: -18 }}
      >
        <div
          className="rounded-full border border-[#10B981] transition-all duration-200"
          style={{
            width: hovering ? 44 : 36,
            height: hovering ? 44 : 36,
            backgroundColor: hovering ? 'rgba(16,185,129,0.12)' : 'transparent',
          }}
        />
      </div>
      <div
        ref={dotRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[91]"
        style={{ marginLeft: -3, marginTop: -3 }}
      >
        <div className="w-[6px] h-[6px] rounded-full bg-[#10B981]" />
      </div>
    </>
  )
}
