import { useEffect, useRef, useState } from 'react'

/* Muted background video that loops with a crossfade instead of a hard cut.
   - Two stacked <video> layers share the source. The second starts and fades in
     over the last `fade` seconds of the first, then they swap roles.
   - Only downloads when it scrolls near the viewport, and pauses when off screen.
   - Shows the poster image instead of playing for reduced-motion users and on data-saver.
   - Videos live in public/ (e.g. /Darklume.mp4); posters in public/media/. */
export default function BgVideo({ src, poster, className = '', eager = false, fade = 1 }) {
  const box = useRef(null)
  const a = useRef(null)
  const b = useRef(null)
  const [load, setLoad] = useState(eager)
  const [ready, setReady] = useState(false)
  const still = typeof window !== 'undefined' && (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true)

  // Load near the viewport, pause when off screen.
  useEffect(() => {
    const el = box.current
    if (!el || still) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setLoad(true); a.current?.play().catch(() => {}) }
      else { a.current?.pause(); b.current?.pause() }
    }, { rootMargin: '200px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [still])

  // Crossfade the two layers around the loop point.
  useEffect(() => {
    if (!load || still) return
    const va = a.current, vb = b.current
    if (!va || !vb) return
    let cur = va, nxt = vb, raf
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const d = cur.duration
      if (!d || !isFinite(d) || cur.paused) return
      const span = Math.min(fade, d / 3)
      const left = d - cur.currentTime
      if (left > span) return
      if (nxt.paused) { nxt.currentTime = 0; nxt.play().catch(() => {}) }
      const k = Math.min(1, Math.max(0, 1 - left / span))
      cur.style.opacity = String(1 - k)
      nxt.style.opacity = String(k)
      if (left <= 0.05) {
        cur.pause(); cur.currentTime = 0; cur.style.opacity = '0'; nxt.style.opacity = '1'
        const swap = cur; cur = nxt; nxt = swap
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [load, still, fade])

  const vid = { muted: true, playsInline: true, preload: load ? 'auto' : 'none', src: load ? src : undefined }
  return (
    <div ref={box} className={'bgv ' + (ready ? 'xf ' : '') + className} aria-hidden="true">
      {poster && <img className="bgv-poster" src={poster} alt="" />}
      {!still && (
        <>
          <video ref={a} className={'bgv-video' + (ready ? ' on' : '')} autoPlay onPlaying={() => setReady(true)} {...vid} />
          <video ref={b} className="bgv-video" style={{ opacity: 0 }} {...vid} />
        </>
      )}
    </div>
  )
}
