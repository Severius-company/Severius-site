import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Observer } from 'gsap/Observer'
import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion } from 'motion/react'
import {
  CHAOS_CHIPS,
  MOBILE_FRAMES,
  PRODUCT_SHOWCASES,
  SITE_CARDS,
  STORY_CHAPTERS,
} from '../data/content'
import { MOTION_EASING, MOTION_SPRING } from '../lib/motionTokens'
import { useFreefieldMedia } from '../lib/freefieldMedia'
import { Severius3DScene } from './Severius3DScene'

gsap.registerPlugin(ScrollTrigger, Observer, useGSAP)

interface ShowreelStoryProps {
  reducedMotion: boolean
  onGoContact: () => void
}

const CHAOS_LINKS: [number, number][] = [
  [0, 5], [0, 4], [0, 14], [1, 2], [1, 11], [1, 10],
  [2, 7], [3, 6], [3, 8], [3, 12], [5, 11], [5, 12],
  [8, 12], [9, 12], [9, 13], [10, 13], [10, 11], [14, 7],
  [15, 2], [15, 7], [6, 4],
]

export function ShowreelStory({ reducedMotion, onGoContact }: ShowreelStoryProps) {
  const storyRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const warpRef = useRef<HTMLCanvasElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const ringSpinRef = useRef<HTMLDivElement | null>(null)
  const barFillRef = useRef<HTMLElement | null>(null)
  const heroVideoRef = useRef<HTMLVideoElement | null>(null)
  const scrollProgressRef = useRef(0)
  const freefield = useFreefieldMedia()

  const [activeChapter, setActiveChapter] = useState(0)
  const [activeProd, setActiveProd] = useState(0)
  const [manualProd, setManualProd] = useState<number | null>(null)
  const [completedDemos, setCompletedDemos] = useState<Record<string, boolean>>({})
  const [visualMode, setVisualMode] = useState<'3d' | 'artwork'>(reducedMotion ? 'artwork' : '3d')
  const [webglUnavailable, setWebglUnavailable] = useState(false)
  const [paused, setPaused] = useState(false)
  const [rotateTrigger, setRotateTrigger] = useState(0)
  const [ringAngle, setRingAngle] = useState(0)

  const currentProdIndex = manualProd ?? activeProd
  const currentProd = PRODUCT_SHOWCASES[currentProdIndex] ?? PRODUCT_SHOWCASES[0]
  const show3D = visualMode === '3d' && !webglUnavailable
  const heroPoster = freefield.heroImage || '/assets/hero-s.png'

  // Sync Freefield ambient hero video with pause & reduced-motion state
  useEffect(() => {
    const vid = heroVideoRef.current
    if (!vid) return
    if (paused || reducedMotion) {
      vid.pause()
    } else {
      vid.play().catch(() => {})
    }
  }, [paused, reducedMotion, freefield.heroVideo])

  // Emphasis scale of the 3D S across chapters (strongest in Sistema & Fim, subtle in Produtos/Sites)
  const coreEmphasis = useMemo(() => {
    if (activeChapter === 0) return 0.62
    if (activeChapter === 1) return 1.15
    if (activeChapter === 5) return 1.04
    return 0.48
  }, [activeChapter])

  // Ambient starfield / warp canvas (pauses offscreen and on reduced motion)
  useEffect(() => {
    const canvas = warpRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const stars = Array.from({ length: 110 }, (_, idx) => ({
      x: ((idx * 173.3) % 100) / 100,
      y: ((idx * 291.7) % 100) / 100,
      z: 0.25 + ((idx * 37) % 100) / 120,
      tint: idx % 7 === 0 ? '#9eff00' : idx % 3 === 0 ? '#60a5fa' : '#ffffff',
    }))

    const resize = () => {
      width = Math.max(canvas.clientWidth, 1)
      height = Math.max(canvas.clientHeight, 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(canvas)

    let rafId = 0
    let t = 0
    const draw = () => {
      rafId = window.requestAnimationFrame(draw)
      if (!visible || document.hidden) return
      if (!paused && !reducedMotion) t += 0.004

      ctx.clearRect(0, 0, width, height)
      const scrollBoost = scrollProgressRef.current * 45

      for (const s of stars) {
        const px = ((s.x * width + Math.sin(t + s.z * 8) * 14) % width + width) % width
        const py = ((s.y * height - (t * 28 + scrollBoost) * s.z) % height + height) % height
        const r = 0.7 + s.z * 1.4
        ctx.globalAlpha = 0.16 + s.z * 0.45
        ctx.fillStyle = s.tint
        ctx.beginPath()
        ctx.arc(px, py, r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (reducedMotion || paused) {
        window.cancelAnimationFrame(rafId)
      }
    }
    draw()

    return () => {
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
    }
  }, [paused, reducedMotion])

  // GSAP ScrollTrigger master choreography (strictly following greensock/gsap-skills)
  useGSAP(
    () => {
      if (!storyRef.current || !stageRef.current) return
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scenes = gsap.utils.toArray<HTMLElement>('.scene')
        const chaosChips = gsap.utils.toArray<HTMLElement>('.cchip')
        const phones = gsap.utils.toArray<HTMLElement>('.phone')

        // Initial states
        gsap.set(scenes, { autoAlpha: 0 })
        gsap.set(scenes[0], { autoAlpha: 1 })
        if (barFillRef.current) gsap.set(barFillRef.current, { scaleX: 0 })

        // Master ScrollTrigger timeline on the outer .story track (never animating the sticky element itself)
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.75,
            onUpdate: (self) => {
              const p = self.progress
              scrollProgressRef.current = p
              if (barFillRef.current) {
                barFillRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`
              }

              // Chapter index mapping
              let ch = 0
              if (p < 0.15) ch = 0
              else if (p < 0.28) ch = 1
              else if (p < 0.62) ch = 2
              else if (p < 0.77) ch = 3
              else if (p < 0.90) ch = 4
              else ch = 5
              setActiveChapter(ch)

              // Sub-progress inside Chapter 03 — Products (0.28 .. 0.62)
              if (p >= 0.28 && p < 0.62) {
                const sub = (p - 0.28) / 0.34
                const idx = Math.min(
                  PRODUCT_SHOWCASES.length - 1,
                  Math.max(0, Math.floor(sub * PRODUCT_SHOWCASES.length))
                )
                setActiveProd((prev) => {
                  if (prev !== idx) setManualProd(null)
                  return idx
                })
              }
            },
          },
        })

        // 0.00 -> 0.16: Chaos chips implode radially into the 3D S core
        tl.to(
          chaosChips,
          {
            left: '50%',
            top: '50%',
            scale: 0.28,
            opacity: 0,
            stagger: { amount: 0.04, from: 'edges' },
            duration: 0.12,
          },
          0.04
        )
          .to('.chaos__lines', { opacity: 0, duration: 0.08 }, 0.05)
          .to('.chaos__copy', { y: -42, opacity: 0, duration: 0.08 }, 0.09)
          .set(scenes[0], { autoAlpha: 0 }, 0.16)

          // 0.15 -> 0.29: Chapter 02 — A virada (Sistema)
          .fromTo(
            scenes[1],
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.06 },
            0.15
          )
          .to(scenes[1], { autoAlpha: 0, y: -28, duration: 0.05 }, 0.25)

          // 0.28 -> 0.63: Chapter 03 — Produtos
          .fromTo(
            scenes[2],
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.05 },
            0.28
          )
          .to(scenes[2], { autoAlpha: 0, y: -24, duration: 0.05 }, 0.59)

          // 0.62 -> 0.78: Chapter 04 — Sites (3D Ring)
          .fromTo(
            scenes[3],
            { autoAlpha: 0, scale: 0.96 },
            { autoAlpha: 1, scale: 1, duration: 0.05 },
            0.62
          )
          .to(scenes[3], { autoAlpha: 0, scale: 1.03, duration: 0.05 }, 0.74)

          // 0.77 -> 0.91: Chapter 05 — Mobile
          .fromTo(
            scenes[4],
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.05 },
            0.77
          )
          .fromTo(
            phones,
            { y: 54, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.014, duration: 0.06 },
            0.78
          )
          .to(scenes[4], { autoAlpha: 0, y: -24, duration: 0.04 }, 0.88)

          // 0.90 -> 1.00: Chapter 06 — Fim
          .fromTo(
            scenes[5],
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.06 },
            0.90
          )
      })

      return () => mm.revert()
    },
    { scope: storyRef }
  )

  // GSAP Observer for interactive 3D Ring Carousel (Chapter 04)
  useEffect(() => {
    const ringEl = ringRef.current
    if (!ringEl) return
    const obs = Observer.create({
      target: ringEl,
      type: 'pointer,touch',
      onDrag: (self) => {
        setRingAngle((prev) => prev + self.deltaX * 0.35)
      },
    })
    return () => obs.kill()
  }, [])

  // Gentle auto-rotation for 3D Ring when visible & unpaused
  useEffect(() => {
    if (reducedMotion || paused || activeChapter !== 3) return
    const id = window.setInterval(() => {
      setRingAngle((prev) => prev - 0.35)
    }, 32)
    return () => window.clearInterval(id)
  }, [activeChapter, paused, reducedMotion])

  useEffect(() => {
    if (!ringSpinRef.current) return
    gsap.to(ringSpinRef.current, {
      rotateY: ringAngle,
      duration: reducedMotion ? 0 : 0.45,
      ease: 'power3.out',
      overwrite: true,
    })
  }, [ringAngle, reducedMotion])

  const jumpToChapter = (progress: number) => {
    if (!storyRef.current) return
    const rect = storyRef.current.getBoundingClientRect()
    const top = window.scrollY + rect.top
    const scrollable = Math.max(storyRef.current.offsetHeight - window.innerHeight, 1)
    window.scrollTo({
      top: top + scrollable * progress,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  const chapterMeta = STORY_CHAPTERS[activeChapter] ?? STORY_CHAPTERS[0]
  const radiusZ = 340

  return (
    <section className="opening" id="showreel" data-theme="dark" aria-label="Showreel interativo Severius">
      <h1 className="sr-only">
        Severius — Estúdio de software, sistemas sob medida, experiências interativas e IA aplicada
      </h1>

      <div className="story" ref={storyRef}>
        <div className="story__stage" ref={stageRef}>
          <canvas ref={warpRef} className="story__warp" aria-hidden="true" />
          <div className="story__grain" aria-hidden="true" />

          {/* Hero Artwork + Three.js 3D S Ribbon Layer */}
          <div
            className={`story__core ${!show3D ? 'story__core--artwork' : ''}`}
            style={{
              opacity:
                activeChapter === 0
                  ? 0.48
                  : activeChapter === 2 || activeChapter === 3 || activeChapter === 4
                  ? 0.28
                  : 1,
              transition: 'opacity 420ms ease',
            }}
          >
            {freefield.heroVideo && !reducedMotion ? (
              <video
                ref={heroVideoRef}
                className="story__core-art"
                src={freefield.heroVideo}
                poster={heroPoster}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
              />
            ) : (
              <img
                src={heroPoster}
                alt="Fita metálica azul e aço formando o S da Severius com brilho verde-lima"
                className="story__core-art"
                fetchPriority="high"
              />
            )}
            {show3D && (
              <Severius3DScene
                scrollProgressRef={scrollProgressRef}
                rotateTrigger={rotateTrigger}
                paused={paused}
                reducedMotion={reducedMotion}
                emphasis={coreEmphasis}
                onUnavailable={() => setWebglUnavailable(true)}
              />
            )}
          </div>

          {/* Interactive 3D & Motion Accessibility Controls */}
          <div className="story__controls" role="group" aria-label="Controles da cena 3D e movimento">
            <button
              type="button"
              className={`story__ctrl-btn ${show3D ? 'story__ctrl-btn--active' : ''}`}
              onClick={() => setVisualMode((m) => (m === '3d' ? 'artwork' : '3d'))}
              disabled={webglUnavailable}
            >
              {webglUnavailable
                ? 'Arte original (sem WebGL)'
                : show3D
                ? 'S em 3D (Three.js)'
                : 'Ver S em 3D'}
            </button>
            {show3D && (
              <button
                type="button"
                className="story__ctrl-btn"
                onClick={() => setRotateTrigger((n) => n + 1)}
              >
                Girar S ↻
              </button>
            )}
            <button
              type="button"
              className="story__ctrl-btn"
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? 'Retomar movimento' : 'Pausar movimento'}
            </button>
          </div>

          {/* ============ CHAPTER 01 — IMPROVISO ============ */}
          <div className={`scene scene--chaos ${activeChapter === 0 ? 'scene--active' : ''}`}>
            <svg className="chaos__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {CHAOS_LINKS.map(([a, b], i) => {
                const ca = CHAOS_CHIPS[a]
                const cb = CHAOS_CHIPS[b]
                const mx = (ca.x + cb.x) / 2
                const my = (ca.y + cb.y) / 2 - (i % 2 === 0 ? 9 : -8)
                return (
                  <path
                    key={`${a}-${b}`}
                    d={`M ${ca.x} ${ca.y} Q ${mx} ${my} ${cb.x} ${cb.y}`}
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="0.14"
                    strokeDasharray={i % 3 === 0 ? '0.6 0.6' : undefined}
                  />
                )
              })}
            </svg>
            <div className="chaos__chips" aria-hidden="true">
              {CHAOS_CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  className="cchip"
                  style={
                    {
                      '--x': `${chip.x}%`,
                      '--y': `${chip.y}%`,
                      '--r': `${chip.r}deg`,
                    } as React.CSSProperties
                  }
                >
                  {chip.label}
                </span>
              ))}
            </div>
            <div className="chaos__copy">
              <p className="story__kicker">Capítulo 01 — O improviso</p>
              <h2 className="story__h">
                Tudo começa
                <br />
                no improviso.
              </h2>
              <p className="story__sub">
                Planilhas soltas, aprovações perdidas em áudio e sistemas que não conversam.
                Role para ver o caos virar software.
              </p>
            </div>
          </div>

          {/* ============ CHAPTER 02 — A VIRADA (SISTEMA + 3D S) ============ */}
          <div className={`scene scene--turn ${activeChapter === 1 ? 'scene--active' : ''}`}>
            <div className="turn__copy">
              <p className="story__kicker">Capítulo 02 — A virada</p>
              <h2 className="story__h">
                A gente transforma
                <br />
                isso em sistema.
              </h2>
              <div className="turn__pill">
                <i aria-hidden="true" />
                <span>Severius Core · Produto, Engenharia e IA no mesmo fluxo</span>
              </div>
            </div>
          </div>

          {/* ============ CHAPTER 03 — PRODUTOS (SHOWCASES COM MOTION) ============ */}
          <div
            className={`scene scene--prod ${activeChapter === 2 ? 'scene--active' : ''}`}
            style={{ '--tint': currentProd.tint } as React.CSSProperties}
          >
            <div className="prod__glow" aria-hidden="true" />
            <div className="prod__ghost" aria-hidden="true">
              {currentProd.name}
            </div>

            <div className="prod__stage">
              <div className="prod__text">
                <p className="story__kicker" style={{ textAlign: 'left', marginBottom: 12 }}>
                  Capítulo 03 — Produtos &amp; Showcases
                </p>

                <div className="prod__switcher" role="tablist" aria-label="Selecionar demonstração">
                  {PRODUCT_SHOWCASES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === currentProdIndex}
                      className={`prod__tab ${idx === currentProdIndex ? 'prod__tab--active' : ''}`}
                      onClick={() => setManualProd(idx)}
                    >
                      0{idx + 1} · {item.name}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProd.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.26, ease: MOTION_EASING.entrance }}
                  >
                    <div className="prod__meta">
                      <span>{currentProd.index}</span>
                      <span>{currentProd.category}</span>
                      <span>{currentProd.year}</span>
                    </div>
                    <h2 className="prod__name">{currentProd.name}</h2>
                    <p className="prod__line">{currentProd.line}</p>
                    <div className="prod__nums">
                      {currentProd.metrics.map((m) => (
                        <div key={m.label}>
                          <b>{m.value}</b>
                          <small>{m.label}</small>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="prod__tilt">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProd.id}
                    className="prod__stack"
                    initial={reducedMotion ? false : { opacity: 0, x: 22, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0, x: -16, scale: 0.98 }}
                    transition={reducedMotion ? { duration: 0 } : MOTION_SPRING.tactile}
                  >
                    <i className="prod__pane prod__pane--2" aria-hidden="true" />
                    <i className="prod__pane prod__pane--1" aria-hidden="true" />
                    <div className="prod__win">
                      <span className="prod__bar">
                        <i />
                        <i />
                        <i />
                        <em>{currentProd.domain}</em>
                      </span>
                      <div className="prod__body">
                        <div className="prod__body-head">
                          <strong>{currentProd.screenTitle}</strong>
                          <span className="prod__badge">{currentProd.badge}</span>
                        </div>
                        <table className="prod__table">
                          <thead>
                            <tr>
                              {currentProd.columns.map((c) => (
                                <th key={c}>{c}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {currentProd.rows.map((row) => {
                              const isDone = Boolean(completedDemos[currentProd.id]) && row.active
                              return (
                                <tr key={row.id}>
                                  <td>{row.col1}</td>
                                  <td>{row.col2}</td>
                                  <td>
                                    <span
                                      className={`prod__status ${
                                        isDone
                                          ? 'prod__status--done'
                                          : row.active
                                          ? 'prod__status--pending'
                                          : ''
                                      }`}
                                    >
                                      {isDone ? currentProd.doneLabel : row.status}
                                    </span>
                                  </td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                        <div className="prod__footer">
                          <button
                            type="button"
                            className={`prod__action-btn ${
                              completedDemos[currentProd.id] ? 'prod__action-btn--done' : ''
                            }`}
                            onClick={() =>
                              setCompletedDemos((prev) => ({
                                ...prev,
                                [currentProd.id]: !prev[currentProd.id],
                              }))
                            }
                          >
                            {completedDemos[currentProd.id]
                              ? `✓ ${currentProd.doneLabel} (resetar)`
                              : currentProd.actionLabel}
                          </button>
                          <span className="prod__feedback" role="status" aria-live="polite">
                            {completedDemos[currentProd.id]
                              ? currentProd.doneMessage
                              : 'Clique para testar o fluxo interativo.'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ============ CHAPTER 04 — SITES (3D RING + GSAP OBSERVER) ============ */}
          <div className={`scene scene--sites ${activeChapter === 3 ? 'scene--active' : ''}`}>
            <div className="ring-wrap">
              <div>
                <p className="story__kicker">Capítulo 04 — Sites &amp; Interfaces</p>
                <h2 className="story__h">Interfaces com direção.</h2>
              </div>

              <div
                ref={ringRef}
                className="ring"
                data-cursor-label="arraste"
                aria-label="Carrossel 3D interativo de interfaces da Severius"
              >
                <div ref={ringSpinRef} className="ring__spin">
                  {SITE_CARDS.map((card, idx) => {
                    const deg = (idx / SITE_CARDS.length) * 360
                    return (
                      <article
                        key={card.name}
                        className="rcard"
                        style={
                          {
                            '--c1': card.accent,
                            '--c2': card.accent2,
                            transform: `rotateY(${deg}deg) translateZ(${radiusZ}px)`,
                          } as React.CSSProperties
                        }
                      >
                        <div className="rcard__top">
                          <span>{card.tag}</span>
                          <span className="rcard__dot" aria-hidden="true" />
                        </div>
                        <div className="rcard__preview">
                          <h3 className="rcard__title">{card.name}</h3>
                          <div className="rcard__bars" aria-hidden="true">
                            <i style={{ height: '42%' }} />
                            <i style={{ height: '78%' }} />
                            <i style={{ height: '58%' }} />
                            <i style={{ height: '94%' }} />
                            <i style={{ height: '68%' }} />
                          </div>
                        </div>
                        <div className="rcard__meta">
                          <span>{card.segment}</span>
                          <span>{card.metric}</span>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>

              <div className="ring__controls">
                <button
                  type="button"
                  className="ring__btn"
                  aria-label="Girar carrossel para esquerda"
                  onClick={() => setRingAngle((a) => a + 45)}
                >
                  ← Anterior
                </button>
                <p className="story__hint">arraste para girar ↔</p>
                <button
                  type="button"
                  className="ring__btn"
                  aria-label="Girar carrossel para direita"
                  onClick={() => setRingAngle((a) => a - 45)}
                >
                  Próximo →
                </button>
              </div>
            </div>
          </div>

          {/* ============ CHAPTER 05 — MOBILE ============ */}
          <div className={`scene scene--phones ${activeChapter === 4 ? 'scene--active' : ''}`}>
            <div className="phones-wrap">
              <div>
                <p className="story__kicker">Capítulo 05 — Mobile &amp; Operação</p>
                <h2 className="story__h">Na palma da mão.</h2>
              </div>

              <div className="phones">
                {MOBILE_FRAMES.map((frame) => (
                  <article
                    key={frame.app}
                    className="phone"
                    style={{ '--acc': frame.accent } as React.CSSProperties}
                  >
                    <div className="phone__scr">
                      <div>
                        <div className="phone__notch" aria-hidden="true" />
                        <div className="phone__app">{frame.app}</div>
                        <div className="phone__sub">{frame.subtitle}</div>
                      </div>
                      <div className="phone__kpi">
                        <b>{frame.kpi}</b>
                        <small>{frame.kpiLabel}</small>
                      </div>
                      <div className="phone__list">
                        {frame.items.map((it) => (
                          <span key={it}>{it}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <p className="story__hint">
                Protótipos conceituais · web responsivo, apps operacionais e alertas em tempo real
              </p>
            </div>
          </div>

          {/* ============ CHAPTER 06 — E AGORA? ============ */}
          <div className={`scene scene--end ${activeChapter === 5 ? 'scene--active' : ''}`}>
            <div className="end__horizon" aria-hidden="true" />
            <div className="end__wrap">
              <p className="story__kicker">Capítulo 06 — E agora?</p>
              <div className="end__pillars">
                <div>
                  <b>GSAP</b>
                  <span>ScrollTrigger + Observer</span>
                </div>
                <div>
                  <b>Three.js</b>
                  <span>S 3D interativo</span>
                </div>
                <div>
                  <b>Motion</b>
                  <span>Microinterações táteis</span>
                </div>
              </div>
              <h2 className="story__h">
                Menos ruído,
                <br />
                mais sistema.
              </h2>
              <button type="button" className="sv-btn sv-btn--light" onClick={onGoContact}>
                <span>Começar um projeto</span>
                <span className="sv-btn__plus">+</span>
              </button>
            </div>
          </div>

          {/* Curved Arc Chapter Navigator (right edge) */}
          <nav className="story__nav" aria-label="Capítulos do showreel">
            {STORY_CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                aria-current={idx === activeChapter ? 'true' : undefined}
                onClick={() => jumpToChapter(ch.progress)}
              >
                <span>{ch.label}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </nav>

          {/* Bottom Progress HUD */}
          <div className="story__hud" aria-hidden="true">
            <span className="story__chap">
              {chapterMeta.num} / 06 — {chapterMeta.label}
            </span>
            <span className="story__bar">
              <i ref={barFillRef} />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
