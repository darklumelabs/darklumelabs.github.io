/* Hero visual. Shows public/robot.jpg (robot on a plain black background, 2:3 portrait)
   with a restrained set of effects: soft backlight, slow light sweep, visor glow, hologram
   pulse and a few rising particles. The black background is faded into the hero with a mask.
   If the file is missing it falls back to the drawn SVG robot.
   To swap the robot: replace public/robot.jpg (keep a black background). Styles: .rb-* in styles.css. */
import { useEffect, useRef, useState } from 'react'
import BgVideo from './BgVideo'

// A few slow rising particles with varied position, size and speed (deterministic).
const SPARKS = Array.from({ length: 12 }, (_, i) => {
  const r = Math.abs(Math.sin(i * 91.7) * 1000) % 1
  return { x: 12 + ((i * 41) % 76), s: 2 + r * 2.5, t: 5 + r * 3, d: -i * 0.9, c: i % 3 === 0 ? 'v' : 'c' }
})

export default function HeroRobot() {
  const [failed, setFailed] = useState(false)
  const ref = useRef(null)

  // Gentle 3D tilt: the robot leans slightly toward the mouse (desktop only).
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(hover: none)').matches) return
    let raf = 0
    const move = e => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5
        const y = e.clientY / window.innerHeight - 0.5
        el.style.setProperty('--ry', `${x * 8}deg`)
        el.style.setProperty('--rx', `${-y * 6}deg`)
        el.style.setProperty('--mx', `${x * 14}px`)
        el.style.setProperty('--my', `${y * 10}px`)
      })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [failed])

  if (failed) return <RobotSvg />
  return (
    <div className="hero-robot rb-photo-wrap" ref={ref}>
      <span className="rb-glow" />
      <span className="rb-orbit-ring" />
      <div className="rb-tilt">
        <div className="rb-photo">
          <img src="/robot.jpg" alt="AI robot" onError={() => setFailed(true)} />
          <span className="rb-aura" />
          <span className="rb-sweep" />
          <span className="rb-visor" />
          <span className="rb-beam" />
          <span className="rb-holo-glow" />
        </div>
        {/* DarkLume logo loop, projected from the fingertip onto the holo ring. */}
        <BgVideo className="rb-logo" src="/media/logo-holo.mp4" fade={0.6} eager />
        <span className="rb-logo-scan" />
      </div>
      {SPARKS.map((p, i) => (
        <span key={i} className={'rb-spark ' + p.c} style={{ left: p.x + '%', width: p.s, height: p.s, '--t': p.t + 's', '--dl': p.d + 's' }} />
      ))}
      <span className="rb-floor" />
    </div>
  )
}

const MOTES = Array.from({ length: 9 }, (_, i) => i)

function RobotSvg() {
  return (
    <div className="hero-robot">
      <svg viewBox="0 0 500 600" role="img" aria-label="Robot holding a glowing hologram">
        <defs>
          <linearGradient id="rbBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2fd8ff" stopOpacity=".9" />
            <stop offset=".55" stopColor="#4a5cff" stopOpacity=".55" />
            <stop offset="1" stopColor="#b44dff" stopOpacity=".1" />
          </linearGradient>
          <linearGradient id="rbShell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4f6fc" />
            <stop offset=".55" stopColor="#bcc4dc" />
            <stop offset="1" stopColor="#5d6684" />
          </linearGradient>
          <linearGradient id="rbShellDark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d9deec" />
            <stop offset="1" stopColor="#4b5370" />
          </linearGradient>
          <linearGradient id="rbBeam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#2fd8ff" stopOpacity=".75" />
            <stop offset="1" stopColor="#2fd8ff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="rbFloor" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#2fd8ff" stopOpacity=".45" />
            <stop offset="1" stopColor="#2fd8ff" stopOpacity="0" />
          </radialGradient>
          <filter id="rbGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <clipPath id="rbVisorClip">
            <path d="M262,140 C262,115 285,105 315,105 C345,105 366,118 364,145 C362,175 345,195 315,197 C285,195 264,172 262,140 Z" />
          </clipPath>
        </defs>

        <ellipse cx="300" cy="585" rx="210" ry="22" fill="url(#rbFloor)" />

        <g className="rb-float">
          {/* Right arm (resting) */}
          <path d="M432,300 C448,350 452,420 446,500" stroke="url(#rbShellDark)" strokeWidth="40" strokeLinecap="round" fill="none" />
          <path d="M440,360 L448,440" stroke="#2fd8ff" strokeWidth="3" strokeLinecap="round" opacity=".8" filter="url(#rbGlow)" />
          <ellipse cx="425" cy="292" rx="40" ry="44" fill="url(#rbShell)" />
          <path d="M410,270 Q430,262 450,280" stroke="#2fd8ff" strokeWidth="3" fill="none" opacity=".9" filter="url(#rbGlow)" />

          {/* Torso */}
          <path d="M212,292 C222,252 262,238 315,238 C368,238 408,252 418,292 L428,430 C418,500 370,560 315,565 C260,560 212,500 202,430 Z" fill="url(#rbShell)" />
          <path d="M262,288 L368,288 L357,385 L315,410 L273,385 Z" fill="#0d1124" stroke="#2fd8ff55" strokeWidth="2" />
          <path d="M240,440 L290,452 M390,440 L340,452" stroke="#2fd8ff" strokeWidth="3" strokeLinecap="round" filter="url(#rbGlow)" />
          <path d="M265,470 Q315,500 365,470 L360,520 Q315,545 270,520 Z" fill="#1a1f36" />
          <circle className="rb-core" cx="315" cy="335" r="13" fill="#2fd8ff" filter="url(#rbGlow)" />
          <circle cx="315" cy="335" r="24" fill="none" stroke="#2fd8ff66" strokeWidth="2" />

          {/* Neck */}
          <rect x="294" y="212" width="42" height="34" rx="8" fill="#1a1f36" />
          <path d="M300,222 H330 M300,232 H330" stroke="#5d6684" strokeWidth="2" />

          {/* Head */}
          <g className="rb-head">
            <path d="M250,150 C250,90 280,58 315,58 C355,58 376,95 372,150 C370,192 350,218 315,222 C280,220 252,196 250,150 Z" fill="url(#rbShell)" />
            <path d="M300,62 Q315,52 330,62 L326,96 Q315,100 304,96 Z" fill="#9aa3bf" opacity=".6" />
            <path d="M262,140 C262,115 285,105 315,105 C345,105 366,118 364,145 C362,175 345,195 315,197 C285,195 264,172 262,140 Z" fill="#070a16" />
            <path className="rb-eye" d="M272,146 Q315,166 356,144" stroke="#2fd8ff" strokeWidth="6" strokeLinecap="round" fill="none" filter="url(#rbGlow)" />
            <g clipPath="url(#rbVisorClip)">
              <rect className="rb-scan" x="250" y="100" width="18" height="100" fill="#2fd8ff" opacity=".18" />
            </g>
            <circle cx="370" cy="150" r="17" fill="#1a1f36" />
            <circle className="rb-ear" cx="370" cy="150" r="11" fill="none" stroke="#2fd8ff" strokeWidth="3" filter="url(#rbGlow)" />
          </g>

          {/* Left arm raised, palm up */}
          <ellipse cx="205" cy="292" rx="40" ry="44" fill="url(#rbShell)" />
          <path d="M190,272 Q170,262 160,282" stroke="#2fd8ff" strokeWidth="3" fill="none" opacity=".9" filter="url(#rbGlow)" />
          <path d="M196,312 L160,410" stroke="url(#rbShellDark)" strokeWidth="44" strokeLinecap="round" />
          <circle cx="160" cy="410" r="20" fill="#1a1f36" />
          <path d="M160,410 L106,440" stroke="url(#rbShell)" strokeWidth="38" strokeLinecap="round" />
          <path d="M150,420 L118,437" stroke="#2fd8ff" strokeWidth="3" strokeLinecap="round" filter="url(#rbGlow)" />
          <g className="rb-hand">
            <ellipse cx="88" cy="440" rx="32" ry="13" fill="url(#rbShell)" />
            {[60, 73, 87, 101].map((x, i) => (
              <path key={x} d={`M${x},436 Q${x - 4},${420 - i % 2 * 3} ${x + 2},${412 - i % 2 * 4}`} stroke="#e3e7f2" strokeWidth="9" strokeLinecap="round" fill="none" />
            ))}
            <path d="M114,440 Q126,428 124,414" stroke="#cfd5e6" strokeWidth="10" strokeLinecap="round" fill="none" />
          </g>

          {/* Hologram above the palm */}
          <g className="rb-holo">
            <path d="M74,428 L102,428 L132,300 L44,300 Z" fill="url(#rbBeam)" className="rb-beam" />
            <ellipse className="rb-ring a" cx="88" cy="300" rx="46" ry="12" fill="none" stroke="#2fd8ff" strokeWidth="3" strokeDasharray="22 10" filter="url(#rbGlow)" />
            <ellipse className="rb-ring b" cx="88" cy="345" rx="32" ry="9" fill="none" stroke="#2fd8ff" strokeWidth="2" strokeDasharray="12 8" />
            <ellipse className="rb-ring c" cx="88" cy="385" rx="20" ry="6" fill="none" stroke="#7fe8ff" strokeWidth="2" />
            <g className="rb-logo" filter="url(#rbGlow)">
              <image href="/logo.png" x="60" y="236" width="56" height="56" />
            </g>
            {MOTES.map(i => (
              <circle key={i} className="rb-mote" cx={66 + (i * 37) % 46} cy="420" r={1.5 + (i % 3)} fill="#9ff0ff" style={{ '--i': i }} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  )
}
