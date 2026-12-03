import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MOTION_EASING } from '../lib/motionTokens'

interface SiteLoaderProps {
  reducedMotion: boolean
}

const LOADER_KEY = 'severius:boot-seen'

export function SiteLoader({ reducedMotion }: SiteLoaderProps) {
  const [visible, setVisible] = useState(() => {
    if (reducedMotion) return false
    try {
      if (sessionStorage.getItem('severius:arrive')) {
        sessionStorage.removeItem('severius:arrive')
        return false
      }
      return !sessionStorage.getItem(LOADER_KEY)
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!visible) return
    try {
      sessionStorage.setItem(LOADER_KEY, '1')
    } catch {
      // ignore private mode
    }
    const timer = window.setTimeout(() => setVisible(false), 1450)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="sv-loader"
          role="status"
          aria-label="Iniciando experiência Severius"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.58, ease: MOTION_EASING.entrance },
          }}
        >
          <div className="sv-loader__inner">
            <div className="sv-loader__top">
              <span className="sv-loader__brand">
                <img src="/assets/severius-mark.svg" alt="" />
                [ SV® — boot.init() ]
              </span>
              <span>GSAP · THREE.JS · MOTION</span>
            </div>
            <motion.p
              className="sv-loader__phrase"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: MOTION_EASING.entrance }}
            >
              menos ruído, mais sistema.
            </motion.p>
            <div className="sv-loader__bar" aria-hidden="true">
              <motion.div
                className="sv-loader__fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: MOTION_EASING.onScreen }}
              />
            </div>
            <button
              type="button"
              className="sv-loader__skip"
              onClick={() => setVisible(false)}
            >
              Pular abertura →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
