import { useEffect, useState } from 'react'

export interface FreefieldManifest {
  heroVideo: string | null
  heroImage: string | null
  equipeVideo: string | null
  showcaseMedia: Record<string, string>
}

const EMPTY_MANIFEST: FreefieldManifest = {
  heroVideo: null,
  heroImage: null,
  equipeVideo: null,
  showcaseMedia: {},
}

export function useFreefieldMedia(): FreefieldManifest {
  const [manifest, setManifest] = useState<FreefieldManifest>(EMPTY_MANIFEST)

  useEffect(() => {
    let active = true
    fetch('/assets/freefield/manifest.json')
      .then((res) => (res.ok ? res.json() : EMPTY_MANIFEST))
      .then((data: Partial<FreefieldManifest>) => {
        if (!active || !data) return
        setManifest({
          heroVideo: typeof data.heroVideo === 'string' ? data.heroVideo : null,
          heroImage: typeof data.heroImage === 'string' ? data.heroImage : null,
          equipeVideo: typeof data.equipeVideo === 'string' ? data.equipeVideo : null,
          showcaseMedia:
            data.showcaseMedia && typeof data.showcaseMedia === 'object'
              ? data.showcaseMedia
              : {},
        })
      })
      .catch(() => {
        // Fallback silencioso para arte original + Three.js 3D
      })
    return () => {
      active = false
    }
  }, [])

  return manifest
}
