import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from 'motion/react'
import {
  FAQ_ITEMS,
  PLANS,
  PROCESS_STEPS,
  SERVICES,
  STACK_PILLS,
  TIMELINE,
} from '../data/content'
import { MOTION_EASING } from '../lib/motionTokens'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface SectionsProps {
  reducedMotion: boolean
  onNavigateEquipe: (viaScroll?: boolean) => void
}

function Eyebrow({ code, right }: { code: string; right: string }) {
  return (
    <span className="sv-eyebrow">
      <span className="sv-eyebrow__chevrons" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>
        [ SV®—{code} / {right} ]
      </span>
    </span>
  )
}

export function Sections({ reducedMotion, onNavigateEquipe }: SectionsProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const nextRef = useRef<HTMLElement | null>(null)
  const nextBarRef = useRef<HTMLElement | null>(null)

  const [nextNum, setNextNum] = useState('000')
  const [clock, setClock] = useState('--:-- BRT')
  const [newsEmail, setNewsEmail] = useState('')
  const [newsMsg, setNewsMsg] = useState('')

  // Contact diagnostic brief (local preview — never sends externally)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [area, setArea] = useState('Novo produto ou sistema sob medida')
  const [project, setProject] = useState('')
  const [formError, setFormError] = useState('')
  const [briefReady, setBriefReady] = useState(false)

  // Live BRT São Paulo clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'America/Sao_Paulo',
        }).format(new Date())
        setClock(`${formatted} BRT`)
      } catch {
        setClock('BRT')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(id)
  }, [])

  // GSAP ScrollTrigger reveals + continuous Next transition ([[ 000 ]] -> [[ 100 ]])
  useGSAP(
    () => {
      if (!wrapRef.current) return
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            ease: MOTION_EASING.gsapEntrance,
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
          })
        })

        if (nextRef.current) {
          ScrollTrigger.create({
            trigger: nextRef.current,
            start: 'top 75%',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (self) => {
              const pct = Math.min(100, Math.max(0, Math.round(self.progress * 100)))
              setNextNum(String(pct).padStart(3, '0'))
              if (nextBarRef.current) {
                nextBarRef.current.style.transform = `scaleX(${Math.max(0.02, self.progress)})`
              }
            },
          })
        }
      })

      return () => mm.revert()
    },
    { scope: wrapRef, dependencies: [onNavigateEquipe] }
  )

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsEmail.includes('@')) {
      setNewsMsg('Informe um e-mail válido para testar a inscrição local.')
      return
    }
    setNewsMsg(`Inscrição simulada localmente para ${newsEmail}. Nenhum dado foi enviado.`)
    setNewsEmail('')
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2 || project.trim().length < 15) {
      setFormError('Preencha seu nome e descreva o projeto em pelo menos 15 caracteres.')
      return
    }
    setFormError('')
    setBriefReady(true)
  }

  return (
    <div ref={wrapRef}>
      {/* ============ SERVICES (LIGHT SWISS SPLIT) ============ */}
      <section className="sv-services" id="servicos" aria-labelledby="servicos-heading">
        <div className="sv-services__grid">
          <aside className="sv-services__aside">
            <div className="sv-services__sticky">
              <div>
                <div className="sv-status-pill">
                  <i aria-hidden="true" />
                  <span>Agenda aberta · 2026</span>
                </div>
                <Eyebrow code="SERVIÇOS" right="sys.build()" />
                <h2 id="servicos-heading" className="sv-h2">
                  O que
                  <br />
                  construímos
                </h2>
                <p className="sv-lead">
                  Quatro frentes, um objetivo: tirar a sua operação do improviso e colocar num
                  sistema claro, rápido e sustentável.
                </p>
              </div>

              <div className="sv-aside-cta">
                <small>Além do escopo padrão</small>
                <p>Feito sob medida. Construído junto com a sua equipe.</p>
                <a href="#contato" className="sv-btn">
                  <span>Conversar sobre o projeto</span>
                  <span className="sv-btn__plus">+</span>
                </a>
              </div>
            </div>
          </aside>

          <div className="sv-services__list">
            {SERVICES.map((srv) => (
              <article key={srv.slug} className="srv-card" data-reveal>
                <div className="srv-card__head">
                  <div className="srv-card__num">
                    <b>{srv.num}</b> / {srv.slug}
                  </div>
                  <h3 className="srv-card__title">{srv.title}</h3>
                </div>

                <div className="srv-card__screens">
                  {srv.previews.map((prev) => (
                    <div
                      key={prev.domain}
                      className="srv-screen"
                      style={{ '--acc': prev.accent } as React.CSSProperties}
                    >
                      <div className="srv-win">
                        <div className="srv-win__bar">
                          <i />
                          <i />
                          <i />
                          <span>{prev.domain}</span>
                        </div>
                        <div className="srv-win__content">
                          <div className="srv-win__top">
                            <span>{prev.label}</span>
                            <em>{prev.status}</em>
                          </div>
                          <div className="srv-win__stats">
                            {prev.stats.map((st) => (
                              <div key={st.k}>
                                <small>{st.k}</small>
                                <b>{st.v}</b>
                              </div>
                            ))}
                          </div>
                          <div className="srv-win__chart" aria-hidden="true">
                            {prev.bars.map((h, i) => (
                              <span key={i} style={{ height: `${h}%` }} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="srv-card__foot">
                  <div className="srv-card__desc">
                    <p>{srv.description}</p>
                    <span className="srv-card__time">{srv.timeline}</span>
                  </div>
                  <div className="srv-card__tags">
                    {srv.tags.map((tag) => (
                      <span key={tag} className="sv-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="sv-process" id="processo" aria-labelledby="processo-heading">
        <div className="sv-container sv-process__grid">
          <div className="sv-process__sticky">
            <div>
              <Eyebrow code="PROCESSO" right="sprint.run()" />
              <h2 id="processo-heading" className="sv-h2">
                Do briefing
                <br />
                ao go-live
              </h2>
              <p className="sv-lead">
                Sprints curtos, checkpoints claros e entregas verificáveis — você acompanha o
                sistema ganhando forma sem surpresa.
              </p>
            </div>

            <blockquote className="sv-quote" data-reveal>
              <p>
                “A gente não sai codando no escuro. Escuta a operação, desenha o fluxo com
                clareza e só então constrói o que realmente move o ponteiro.”
              </p>
              <footer>Princípio de engenharia · Severius®</footer>
            </blockquote>
          </div>

          <div className="sv-steps">
            {PROCESS_STEPS.map((step) => (
              <article key={step.num} className="sv-step" data-reveal>
                <div className="sv-step__head">
                  <span>
                    {step.num} {step.code}
                  </span>
                  <span>CHECKPOINT</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="sv-step__deliv">Entregável: {step.deliverable}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW WE WORK / BENTO FEATURES ============ */}
      <section className="sv-features" aria-labelledby="features-heading">
        <div className="sv-container">
          <Eyebrow code="COMO TRABALHAMOS" right="stack" />
          <h2 id="features-heading" className="sv-h2">
            Como trabalhamos
          </h2>

          <div className="sv-bento">
            <article className="bento-card bento-card--dark bento-card--wide" data-reveal>
              <div>
                <span className="sv-eyebrow" style={{ color: '#9eff00', marginBottom: 14 }}>
                  severius® · núcleo técnico
                </span>
                <h3>Complexidade vira fluxo</h3>
                <p>
                  Simplificamos decisões difíceis, conectamos ferramentas soltas e colocamos
                  software confiável em produção com governança real.
                </p>
              </div>
              <ul className="bento-list">
                <li>Estratégia e arquitetura antes do código</li>
                <li>Interface com motion intencional que remove fricção</li>
                <li>Agentes de IA com fontes citadas e aprovação humana</li>
              </ul>
              <div className="bento-metrics">
                <div>
                  <b>GSAP</b>
                  <small>Coreografia de scroll</small>
                </div>
                <div>
                  <b>Three.js</b>
                  <small>WebGL sob demanda</small>
                </div>
                <div>
                  <b>Motion</b>
                  <small>Feedback &lt; 300ms</small>
                </div>
              </div>
            </article>

            <article className="bento-card bento-card--side" data-reveal>
              <div>
                <span className="sv-eyebrow" style={{ marginBottom: 14 }}>
                  [ STACK PRINCIPAL ]
                </span>
                <h3>Tecnologia escolhida por evidência</h3>
                <p>
                  Sem modismo. Escolhemos a menor pilha completa que entrega velocidade, segurança
                  e manutenção limpa para o seu time.
                </p>
              </div>
              <div className="stack-pills">
                {STACK_PILLS.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </article>

            <article className="bento-card bento-card--half" data-reveal>
              <div>
                <span className="sv-eyebrow" style={{ marginBottom: 12 }}>
                  [ QUALIDADE ]
                </span>
                <h3>Revisão independente e testes reais</h3>
                <p>
                  Quem implementa nunca aprova sozinho. Cada ciclo passa por verificação de
                  acessibilidade, teclado, fallback sem WebGL e revisão técnica.
                </p>
              </div>
            </article>

            <article className="bento-card bento-card--half" data-reveal>
              <div>
                <span className="sv-eyebrow" style={{ marginBottom: 12 }}>
                  [ ACESSIBILIDADE &amp; PERFORMANCE ]
                </span>
                <h3>Motion que respeita quem navega</h3>
                <p>
                  Animações pausam fora da tela e em aba oculta. Quem prefere movimento reduzido
                  vê a experiência completa sem saltos nem conteúdo escondido.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============ PARTNERSHIP MODELS / PLANS ============ */}
      <section className="sv-plans" aria-labelledby="plans-heading">
        <div className="sv-container">
          <Eyebrow code="MODELOS" right="plans" />
          <h2 id="plans-heading" className="sv-h2">
            Formatos de parceria
          </h2>

          <div className="plans-grid">
            {PLANS.map((plan) => (
              <article
                key={plan.slug}
                className={`plan-card ${plan.featured ? 'plan-card--featured' : ''}`}
                data-reveal
              >
                <div>
                  <div className="plan-card__top">
                    <span>
                      {plan.num} / {plan.slug}
                    </span>
                    {plan.badge && <span className="plan-card__badge">{plan.badge}</span>}
                  </div>
                  <h3>{plan.name}</h3>
                  <p className="plan-card__summary">{plan.summary}</p>
                  <div className="plan-card__dur">HORIZONTE: {plan.duration}</div>
                  <ul>
                    {plan.includes.map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contato"
                  className={`sv-btn ${plan.featured ? 'sv-btn--light' : ''}`}
                >
                  <span>{plan.cta}</span>
                  <span className="sv-btn__plus">+</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TIMELINE / GIT LOG (DARK) ============ */}
      <section className="sv-timeline" data-theme="dark" aria-labelledby="timeline-heading">
        <div className="sv-container">
          <Eyebrow code="TRAJETÓRIA" right="git log" />
          <h2 id="timeline-heading" className="sv-h2">
            Nossa evolução
          </h2>
          <p className="sv-lead" style={{ color: 'rgba(255,255,255,0.68)' }}>
            Da engenharia de sistemas sob medida à orquestração de agentes e experiências 3D na web.
          </p>

          <div className="tl-list">
            {TIMELINE.map((entry) => (
              <article key={entry.hash} className="tl-row" data-reveal>
                <span className="tl-year">{entry.year}</span>
                <span className="tl-hash">#{entry.hash}</span>
                <div>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ (MODERN NATIVE <details> ACCORDION) ============ */}
      <section className="sv-faq" id="faq" aria-labelledby="faq-heading">
        <div className="sv-container sv-faq__grid">
          <div>
            <Eyebrow code="FAQ" right="help" />
            <h2 id="faq-heading" className="sv-h2">
              Respostas rápidas.
            </h2>
            <p className="sv-lead">Respostas diretas para o que mais perguntam antes de começar.</p>

            <div className="sv-faq__cta">
              <small>Ainda com dúvida?</small>
              <strong>Bora conversar — esclarecemos o escopo no diagnóstico.</strong>
              <a href="#contato" className="sv-btn">
                <span>Falar agora</span>
                <span className="sv-btn__plus">→</span>
              </a>
            </div>
          </div>

          <div className="sv-faq__list">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.num} className="faq-item" open={idx === 0}>
                <summary>
                  <span className="faq-item__num">{item.num}</span>
                  <span>{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="faq-item__body">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ NEWSLETTER / LAB NOTES ============ */}
      <section className="sv-news" id="newsletter" aria-labelledby="news-heading">
        <div className="sv-container sv-news__in">
          <div>
            <Eyebrow code="LAB NOTES" right="1×/mês" />
            <h2 id="news-heading" className="sv-h2" style={{ fontSize: 'clamp(28px, 3.2vw, 44px)' }}>
              Fique por dentro
            </h2>
            <p className="sv-lead" style={{ marginTop: 10 }}>
              Bastidores de arquitetura, motion design e agentes de IA aplicados — sem spam.
            </p>
          </div>
          <div>
            <form className="sv-news__form" onSubmit={handleNewsSubmit}>
              <label htmlFor="sv-news-email" className="sr-only">
                Seu melhor e-mail
              </label>
              <input
                id="sv-news-email"
                type="email"
                placeholder="seu@email.com (prévia local)"
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
              />
              <button type="submit" className="sv-btn">
                <span>Inscrever</span>
                <span>↗</span>
              </button>
            </form>
            {newsMsg && (
              <p className="sv-news__msg" role="status">
                {newsMsg}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ============ CONTACT & FOOTER (DARK) ============ */}
      <section className="sv-contact" id="contato" data-theme="dark" aria-labelledby="contato-heading">
        <div className="sv-container">
          <div className="sv-contact__grid">
            <div className="sv-contact__meta">
              <Eyebrow code="CONTATO" right="hello()" />
              <h2 id="contato-heading" className="sv-h2">
                O que você quer
                <br />
                construir?
              </h2>
              <p className="sv-lead" style={{ color: 'rgba(255,255,255,0.72)' }}>
                Conte como a operação acontece hoje e qual gargalo quer eliminar. Preparamos o
                resumo do diagnóstico aqui mesmo nesta prévia.
              </p>
              <div className="sv-contact__clock">
                <span>●</span>
                <span>HORA LOCAL: {clock}</span>
              </div>
              <div className="sv-contact__info">
                <a href="mailto:hello@severius.com">hello@severius.com</a>
                <span>Atendimento Seg–Sex · 09:00 – 19:00 BRT</span>
              </div>
            </div>

            <div>
              {briefReady ? (
                <motion.div
                  className="sv-form__summary"
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: MOTION_EASING.entrance }}
                  role="status"
                >
                  <span className="sv-eyebrow" style={{ color: '#9eff00' }}>
                    [ RESUMO PRONTO · PRÉVIA LOCAL ]
                  </span>
                  <strong>{name}</strong>
                  <span>Frente: {area}</span>
                  {email && <span>E-mail: {email}</span>}
                  <p style={{ margin: '6px 0', color: 'rgba(255,255,255,0.85)' }}>{project}</p>
                  <p className="sv-form__note">
                    Resumo mantido apenas nesta página local (nenhum dado externo enviado).
                  </p>
                  <button
                    type="button"
                    className="sv-btn sv-btn--ghost"
                    onClick={() => setBriefReady(false)}
                  >
                    <span>Editar diagnóstico</span>
                  </button>
                </motion.div>
              ) : (
                <form className="sv-form" onSubmit={handleContactSubmit} noValidate>
                  <div className="sv-form__row">
                    <div className="sv-field">
                      <label htmlFor="sv-name">Nome *</label>
                      <input
                        id="sv-name"
                        type="text"
                        required
                        placeholder="Seu nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="sv-field">
                      <label htmlFor="sv-email">E-mail</label>
                      <input
                        id="sv-email"
                        type="email"
                        placeholder="voce@empresa.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="sv-field">
                    <label htmlFor="sv-area">Frente do projeto</label>
                    <select
                      id="sv-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                    >
                      <option>Novo produto ou sistema sob medida</option>
                      <option>Site interativo com GSAP, Three.js e Motion</option>
                      <option>Automação e agentes de IA aplicada</option>
                      <option>Evolução de sistema existente</option>
                    </select>
                  </div>

                  <div className="sv-field">
                    <label htmlFor="sv-project">Projeto *</label>
                    <textarea
                      id="sv-project"
                      required
                      placeholder="Descreva o fluxo atual e o que você gostaria de transformar em sistema."
                      value={project}
                      onChange={(e) => setProject(e.target.value)}
                    />
                  </div>

                  {formError && (
                    <p style={{ margin: 0, color: '#fca5a5', fontSize: 13 }} role="alert">
                      {formError}
                    </p>
                  )}

                  <button type="submit" className="sv-btn sv-btn--light">
                    <span>Preparar diagnóstico</span>
                    <span className="sv-btn__plus">→</span>
                  </button>
                  <p className="sv-form__note">
                    Nesta prévia local, o resumo fica apenas nesta página. Use dados de exemplo.
                  </p>
                </form>
              )}
            </div>
          </div>

          <footer className="sv-footer">
            <div className="sv-footer__bar">
              <span>$ built to flow · severius®</span>
              <span>© 2026 Severius. Prévia local experimental.</span>
            </div>
            <div className="sv-footer__wordmark" aria-hidden="true">
              severius®
            </div>
          </footer>
        </div>
      </section>

      {/* ============ NEXT PAGE CTA ([[ 000 ]] -> [[ 100 ]], CLICK TO OPEN — NO UNEXPECTED SCROLL HIJACK) ============ */}
      <section className="sv-next" ref={nextRef} data-theme="dark" aria-label="Próxima página: Equipe">
        <div className="sv-next__pin">
          <span className="sv-next__kicker">Próxima página</span>
          <a
            href="/equipe"
            className="sv-next__link"
            onClick={(e) => {
              e.preventDefault()
              onNavigateEquipe(false)
            }}
          >
            Equipe →
          </a>
          <div className="sv-next__counter" aria-live="off">
            [[ {nextNum} ]]
          </div>
          <div className="sv-next__bar" aria-hidden="true">
            <i ref={nextBarRef} />
          </div>
          <button
            type="button"
            className="sv-btn sv-btn--ghost"
            style={{ marginTop: 10 }}
            onClick={() => onNavigateEquipe(false)}
          >
            <span>Conhecer a equipe em 3D</span>
            <span>→</span>
          </button>
        </div>
      </section>
    </div>
  )
}
