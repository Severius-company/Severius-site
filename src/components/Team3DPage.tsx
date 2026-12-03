import { useEffect, useRef, useState } from 'react'
import { Observer } from 'gsap/Observer'
import gsap from 'gsap'
import { AnimatePresence, motion } from 'motion/react'
import { SQUAD_DISCIPLINES } from '../data/content'
import { MOTION_EASING } from '../lib/motionTokens'
import { useFreefieldMedia } from '../lib/freefieldMedia'
import { TeamParticleStage } from './TeamParticleStage'

gsap.registerPlugin(Observer)

interface Team3DPageProps {
  reducedMotion: boolean
  onBackHome: () => void
  onGoContact: () => void
}

export function Team3DPage({ reducedMotion, onBackHome, onGoContact }: Team3DPageProps) {
  const stageRef = useRef<HTMLElement | null>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const freefield = useFreefieldMedia()

  const current = SQUAD_DISCIPLINES[index] ?? SQUAD_DISCIPLINES[0]

  const step = (dir: number) => {
    setIndex((prev) => (prev + dir + SQUAD_DISCIPLINES.length) % SQUAD_DISCIPLINES.length)
  }

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // GSAP Observer drag/swipe to cycle squads on the 3D stage
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let accum = 0
    const obs = Observer.create({
      target: el,
      type: 'pointer,touch',
      onDrag: (self) => {
        accum += self.deltaX
        if (Math.abs(accum) > 75) {
          step(accum < 0 ? 1 : -1)
          accum = 0
        }
      },
      onDragEnd: () => {
        accum = 0
      },
    })
    return () => obs.kill()
  }, [])

  const progressPct = ((index + 1) / SQUAD_DISCIPLINES.length) * 100

  return (
    <div className="team-page" data-theme="dark">
      {/* ============ FULL-VIEWPORT 3D PARTICLE + CONTOUR STAGE (EMERGE /EQUIPE STYLE) ============ */}
      <section
        ref={stageRef}
        className="team3d"
        data-cursor-label="deslize"
        aria-label="Palco 3D das disciplinas da equipe Severius"
      >
        {freefield.equipeVideo && !reducedMotion && (
          <video
            className="team3d__bg-video"
            src={freefield.equipeVideo}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        )}

        <TeamParticleStage
          activeIndex={index}
          paused={paused}
          reducedMotion={reducedMotion}
        />

        {/* Architectural top HUD matching Emerge Labs /equipe */}
        <div className="team3d__hud-top">
          <div className="team3d__bracket" aria-live="polite">
            <span>[[</span>
            <b>{current.num}</b>
            <span>]]</span>
          </div>

          <div className="team3d__ticks" aria-hidden="true">
            {Array.from({ length: 11 }).map((_, i) => (
              <i key={i} className={i % 5 === 0 ? 'tall' : undefined} />
            ))}
          </div>

          <div className="team3d__dots" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <i key={i} />
            ))}
          </div>

          <h1 className="team3d__title">EQUIPE</h1>
        </div>

        {/* Mid-horizon architectural crosshairs */}
        <div className="team3d__crosses" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        {/* Bottom-left active member/squad readout + controls */}
        <div className="team3d__hud-bottom">
          <div className="team3d__info">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.num}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: MOTION_EASING.entrance }}
              >
                <div className="team3d__name-row">
                  <span className="team3d__grid-dot" style={{ color: current.accent }} aria-hidden="true">
                    ::
                  </span>
                  <strong className="team3d__name">{current.name}</strong>
                </div>
                <div className="team3d__role">{current.role}</div>
              </motion.div>
            </AnimatePresence>

            <div className="team3d__progress" aria-hidden="true">
              <i style={{ width: `${progressPct}%` }} />
            </div>

            <div className="team3d__controls">
              <button type="button" className="story__ctrl-btn" onClick={() => step(-1)}>
                ← Anterior
              </button>
              <button type="button" className="story__ctrl-btn" onClick={() => step(1)}>
                Próximo →
              </button>
              <button
                type="button"
                className="story__ctrl-btn"
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? 'Retomar 3D' : 'Pausar 3D'}
              </button>
            </div>
            <p className="team3d__tip">Deslize, clique ou use as setas para alternar as frentes</p>
          </div>

          {/* Bottom-right geometric monogram + editorial manifesto */}
          <div className="team3d__editorial">
            <div className="team3d__monogram" aria-hidden="true">
              {current.letter}
            </div>
            <p className="team3d__desc">
              As mentes que levam cada projeto do conceito ao ar. Produto, design e engenharia no
              mesmo time: quem desenha o fluxo é quem coloca no ar.
            </p>
          </div>
        </div>
      </section>

      {/* ============ SCROLLABLE SQUADS DIRECTORY & MANIFESTO ============ */}
      <section className="team-roster" aria-labelledby="roster-heading">
        <div className="sv-container">
          <div className="team-roster__head">
            <span className="sv-eyebrow" style={{ color: '#9eff00' }}>
              [ SV®—EQUIPE / squads.list() ]
            </span>
            <h2 id="roster-heading" className="sv-h2" style={{ color: '#fff' }}>
              Cinco frentes no mesmo fluxo.
            </h2>
            <p className="sv-lead" style={{ color: 'rgba(255,255,255,0.68)' }}>
              Sem passagem de bastão quebrada entre estratégia, interface, código e qualidade.
            </p>
          </div>

          <div className="team-roster__grid">
            {SQUAD_DISCIPLINES.map((sq, i) => (
              <article
                key={sq.num}
                className={`roster-card ${i === index ? 'roster-card--active' : ''}`}
                onClick={() => {
                  setIndex(i)
                  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
                }}
              >
                <div className="roster-card__top">
                  <span>[[ {sq.num} ]]</span>
                  <span style={{ color: sq.accent }}>{sq.letter}</span>
                </div>
                <h3>{sq.name}</h3>
                <p className="roster-card__role">{sq.role}</p>
                <p className="roster-card__focus">{sq.focus}</p>
                <div className="team3d__stack">
                  {sq.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <blockquote className="team-manifesto">
            <p>
              “Tecnologia boa é aquela que some: o time só percebe que a operação ficou leve.”
            </p>
            <div className="team-manifesto__actions">
              <button type="button" className="sv-btn sv-btn--light" onClick={onGoContact}>
                <span>Começar um projeto</span>
                <span className="sv-btn__plus">+</span>
              </button>
              <button type="button" className="sv-btn sv-btn--ghost" onClick={onBackHome}>
                <span>← Voltar ao Showreel</span>
              </button>
            </div>
          </blockquote>
        </div>
      </section>
    </div>
  )
}
