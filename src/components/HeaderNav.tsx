import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MOTION_EASING, MOTION_STAGGER } from '../lib/motionTokens'

interface HeaderNavProps {
  route: '/' | '/equipe'
  onNavigate: (path: '/' | '/equipe', hash?: string) => void
}

function RollLink({
  href,
  label,
  active,
  onClick,
}: {
  href: string
  label: string
  active?: boolean
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  return (
    <a
      href={href}
      className={`roll-link ${active ? 'roll-link--active' : ''}`}
      onClick={onClick}
    >
      <span className="roll-link__inner">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
    </a>
  )
}

export function HeaderNav({ route, onNavigate }: HeaderNavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolledDeep, setScrolledDeep] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolledDeep(window.scrollY > 180)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const go = (path: '/' | '/equipe', hash?: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(path, hash)
  }

  const menuLinks: { num: string; label: string; path: '/' | '/equipe'; hash?: string }[] = [
    { num: '01', label: 'Showreel', path: '/', hash: '#showreel' },
    { num: '02', label: 'Equipe & Disciplinas', path: '/equipe' },
    { num: '03', label: 'O que construímos', path: '/', hash: '#servicos' },
    { num: '04', label: 'Processo', path: '/', hash: '#processo' },
    { num: '05', label: 'FAQ', path: '/', hash: '#faq' },
    { num: '06', label: 'Contato', path: '/', hash: '#contato' },
  ]

  return (
    <>
      <header className={`sv-nav ${scrolledDeep && !menuOpen ? 'sv-nav--compact' : ''}`}>
        <a href="/" className="sv-nav__logo" onClick={go('/', '#top')} aria-label="Severius — início">
          <img src="/assets/severius-mark.svg" alt="" />
          <span>
            severius<sup>®</sup>
          </span>
        </a>
        <span className="sv-nav__badge">Software &amp; IA</span>

        <nav className="sv-nav__links" aria-label="Navegação principal">
          <RollLink href="/#showreel" label="Showreel" active={route === '/'} onClick={go('/', '#showreel')} />
          <RollLink href="/equipe" label="Equipe" active={route === '/equipe'} onClick={go('/equipe')} />
          <RollLink href="/#servicos" label="Serviços" onClick={go('/', '#servicos')} />
          <RollLink href="/#processo" label="Processo" onClick={go('/', '#processo')} />
          <RollLink href="/#faq" label="FAQ" onClick={go('/', '#faq')} />
          <RollLink href="/#contato" label="Começar um projeto" onClick={go('/', '#contato')} />
        </nav>

        <button
          type="button"
          className="sv-nav__burger"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <i />
          <i />
          <i />
        </button>
      </header>

      {scrolledDeep && !menuOpen && (
        <button
          type="button"
          className="sv-fab-burger"
          aria-label="Abrir menu de navegação"
          onClick={() => setMenuOpen(true)}
        >
          <i />
          <i />
          <i />
        </button>
      )}

      <div className="sv-float-dock">
        <a href="/#contato" className="sv-float-cta" onClick={go('/', '#contato')}>
          <span>Fale com a Severius</span>
          <span aria-hidden="true">→</span>
        </a>
        <button
          type="button"
          className="sv-to-top"
          aria-label="Voltar ao topo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="sv-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: MOTION_EASING.entrance }}
          >
            <button
              type="button"
              className="sv-menu__close"
              aria-label="Fechar menu"
              onClick={() => setMenuOpen(false)}
            >
              ×
            </button>
            <div className="sv-menu__inner">
              <div>
                <span className="sv-menu__label">[ Navegação ]</span>
                <div className="sv-menu__list">
                  {menuLinks.map((item, idx) => (
                    <motion.a
                      key={item.num}
                      href={item.hash ? `${item.path}${item.hash}` : item.path}
                      className="sv-menu__link"
                      onClick={go(item.path, item.hash)}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.34,
                        delay: Math.min(idx * MOTION_STAGGER.standard, MOTION_STAGGER.maxBudget),
                        ease: MOTION_EASING.entrance,
                      }}
                    >
                      <em>{item.num}</em>
                      {item.label}
                    </motion.a>
                  ))}
                </div>
              </div>
              <div className="sv-menu__meta">
                <span className="sv-menu__label">[ Contato &amp; Estúdio ]</span>
                <a href="mailto:hello@severius.com">hello@severius.com</a>
                <p>
                  Severius® — Estúdio de engenharia de software, sistemas sob medida, design e IA
                  aplicada.
                </p>
                <div className="sv-menu__tags">
                  <span>GSAP ScrollTrigger</span>
                  <span>Three.js WebGL</span>
                  <span>Motion Design</span>
                  <span>Severius AI</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
