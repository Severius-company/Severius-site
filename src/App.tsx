import { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { CustomCursor } from './components/CustomCursor'
import { HeaderNav } from './components/HeaderNav'
import { Sections } from './components/Sections'
import { ShowreelStory } from './components/ShowreelStory'
import { SiteLoader } from './components/SiteLoader'
import { Team3DPage } from './components/Team3DPage'

gsap.registerPlugin(ScrollTrigger)

function getInitialRoute(): '/' | '/equipe' {
  return window.location.pathname.startsWith('/equipe') ? '/equipe' : '/'
}

export default function App() {
  const [route, setRoute] = useState<'/' | '/equipe'>(getInitialRoute)
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Sync Lenis smooth scroll with GSAP ScrollTrigger ticker (disabled in reduced-motion)
  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    })

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    // Refresh ScrollTrigger once web fonts finish loading (GSAP skill rule)
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      gsap.ticker.remove(tickerFn)
      lenis.off('scroll', onScroll)
      lenis.destroy()
    }
  }, [reducedMotion, route])

  useEffect(() => {
    const onPop = () => setRoute(getInitialRoute())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((path: '/' | '/equipe', hash?: string) => {
    const nextUrl = hash ? `${path}${hash}` : path
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', nextUrl)
      setRoute(path)
      window.scrollTo({ top: 0, behavior: 'auto' })
      if (hash && hash !== '#top') {
        window.setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
        }, 120)
      }
      return
    }

    if (hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const navigateToEquipe = useCallback(
    (viaScroll = false) => {
      if (viaScroll) {
        try {
          sessionStorage.setItem('severius:arrive', '1')
        } catch {
          // ignore
        }
      }
      navigate('/equipe')
    },
    [navigate]
  )

  return (
    <>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>

      <SiteLoader reducedMotion={reducedMotion} />
      <CustomCursor />
      <HeaderNav route={route} onNavigate={navigate} />

      <main id="main">
        {route === '/' ? (
          <>
            <ShowreelStory
              reducedMotion={reducedMotion}
              onGoContact={() => navigate('/', '#contato')}
            />
            <Sections
              reducedMotion={reducedMotion}
              onNavigateEquipe={navigateToEquipe}
            />
          </>
        ) : (
          <Team3DPage
            reducedMotion={reducedMotion}
            onBackHome={() => navigate('/', '#showreel')}
            onGoContact={() => navigate('/', '#contato')}
          />
        )}
      </main>
    </>
  )
}
