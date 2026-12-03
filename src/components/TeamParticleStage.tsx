import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface TeamParticleStageProps {
  /** Active squad index 0..4 — morphs the 3D particle sculpture */
  activeIndex: number
  paused: boolean
  reducedMotion: boolean
}

const PARTICLE_COUNT = 3800

function generateShapeTargets(shapeIndex: number): Float32Array {
  const out = new Float32Array(PARTICLE_COUNT * 3)
  // Deterministic PRNG so shapes stay crisp and reproducible
  let seed = 1337 + shapeIndex * 911
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const i3 = i * 3
    let x = 0
    let y = 0
    let z = 0

    if (shapeIndex === 0) {
      // 001 Produto & Estratégia: Sculpted angled monogram prism / emblem (Emerge-inspired cloud)
      const u = rand() * Math.PI * 2
      const v = (rand() - 0.5) * 2
      const r = 1.55 + Math.cos(u * 2) * 0.35 + (rand() - 0.5) * 0.25
      x = Math.cos(u) * r * 1.15
      y = v * 0.95 + Math.sin(u) * 0.35
      z = Math.sin(u) * r * 0.72 + (rand() - 0.5) * 0.28
    } else if (shapeIndex === 1) {
      // 002 Design UI/UX & Motion: Twisted Severius S-ribbon point cloud
      const t = rand()
      const angle = (t - 0.5) * Math.PI * 2.1
      const spread = (rand() - 0.5) * 0.55
      x = Math.sin(angle * 1.15) * 1.35 + Math.cos(angle) * spread
      y = (t - 0.5) * 3.1 + (rand() - 0.5) * 0.14
      z = Math.cos(angle * 1.15) * 0.75 + Math.sin(angle) * spread
    } else if (shapeIndex === 2) {
      // 003 Engenharia Fullstack: Architectural wireframe lattice cube + inner core
      const face = Math.floor(rand() * 6)
      const a = (rand() - 0.5) * 2.35
      const b = (rand() - 0.5) * 2.35
      const s = 1.18 + (rand() - 0.5) * 0.08
      if (face === 0) { x = s; y = a; z = b }
      else if (face === 1) { x = -s; y = a; z = b }
      else if (face === 2) { x = a; y = s; z = b }
      else if (face === 3) { x = a; y = -s; z = b }
      else if (face === 4) { x = a; y = b; z = s }
      else { x = a; y = b; z = -s }
    } else if (shapeIndex === 3) {
      // 004 IA & Orquestração: Neural constellation sphere with orbiting rings
      if (i < PARTICLE_COUNT * 0.65) {
        const phi = Math.acos(2 * rand() - 1)
        const theta = rand() * Math.PI * 2
        const r = 1.25 + (rand() - 0.5) * 0.22
        x = r * Math.sin(phi) * Math.cos(theta)
        y = r * Math.cos(phi)
        z = r * Math.sin(phi) * Math.sin(theta)
      } else {
        const theta = rand() * Math.PI * 2
        const r = 2.05 + (rand() - 0.5) * 0.16
        const tilt = i % 2 === 0 ? 0.55 : -0.55
        x = Math.cos(theta) * r
        y = Math.sin(theta) * r * Math.sin(tilt) + (rand() - 0.5) * 0.08
        z = Math.sin(theta) * r * Math.cos(tilt)
      }
    } else {
      // 005 Qualidade & Plataforma: Precision torus-knot / geodesic ring
      const t = rand() * Math.PI * 2
      const tube = rand() * Math.PI * 2
      const R = 1.38
      const r = 0.44 + (rand() - 0.5) * 0.08
      x = (R + r * Math.cos(tube)) * Math.cos(t)
      y = (R + r * Math.cos(tube)) * Math.sin(t) * 0.85
      z = r * Math.sin(tube) + Math.sin(t * 3) * 0.32
    }

    out[i3] = x
    out[i3 + 1] = y + 0.35
    out[i3 + 2] = z
  }

  return out
}

export function TeamParticleStage({
  activeIndex,
  paused,
  reducedMotion,
}: TeamParticleStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const activeIndexRef = useRef(activeIndex)
  const pausedRef = useRef(paused)
  const reducedRef = useRef(reducedMotion)

  activeIndexRef.current = activeIndex
  pausedRef.current = paused
  reducedRef.current = reducedMotion

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60)
    camera.position.set(0, 0.25, 6.2)

    // Precompute all 5 target particle clouds
    const shapes = [0, 1, 2, 3, 4].map(generateShapeTargets)
    const currentPos = new Float32Array(shapes[activeIndexRef.current] ?? shapes[0])
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const white = new THREE.Color('#eef2ff')
    const lime = new THREE.Color('#9eff00')
    const cobalt = new THREE.Color('#4f8bff')

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const c = i % 19 === 0 ? lime : i % 7 === 0 ? cobalt : white
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const pointGeo = new THREE.BufferGeometry()
    pointGeo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3))
    pointGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const pointMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: true,
      depthWrite: false,
    })

    const cloud = new THREE.Points(pointGeo, pointMat)
    scene.add(cloud)

    // Topographic contour wave lines below the particle sculpture (Emerge /equipe signature)
    const waveGroup = new THREE.Group()
    waveGroup.position.set(0, -1.65, -0.3)
    waveGroup.rotation.x = -0.32
    scene.add(waveGroup)

    const lineCount = 15
    const segs = 90
    const waveLines: {
      geo: THREE.BufferGeometry
      mat: THREE.LineBasicMaterial
      row: number
    }[] = []

    for (let r = 0; r < lineCount; r++) {
      const pts = new Float32Array(segs * 3)
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(pts, 3))
      const mat = new THREE.LineBasicMaterial({
        color: r % 5 === 0 ? 0x60a5fa : 0xffffff,
        transparent: true,
        opacity: 0.14 + (1 - r / lineCount) * 0.42,
      })
      const line = new THREE.Line(geo, mat)
      waveGroup.add(line)
      waveLines.push({ geo, mat, row: r })
    }

    const updateWaves = (t: number) => {
      for (const wl of waveLines) {
        const attr = wl.geo.getAttribute('position') as THREE.BufferAttribute
        const arr = attr.array as Float32Array
        const z = (wl.row - lineCount / 2) * 0.24
        for (let s = 0; s < segs; s++) {
          const u = s / (segs - 1)
          const x = (u - 0.5) * 9.5
          const env = Math.exp(-Math.pow((u - 0.5) * 3.1, 2))
          const ridge =
            Math.sin(x * 1.45 + t * 0.8 + wl.row * 0.45) * 0.34 +
            Math.cos(x * 2.6 - t * 0.55 + wl.row * 0.7) * 0.16
          const y = ridge * env - wl.row * 0.045
          arr[s * 3] = x
          arr[s * 3 + 1] = y
          arr[s * 3 + 2] = z
        }
        attr.needsUpdate = true
      }
    }

    // Subtle vertical rain-dot background columns
    const bgCount = 260
    const bgPos = new Float32Array(bgCount * 3)
    for (let i = 0; i < bgCount; i++) {
      const col = (i % 26) - 13
      bgPos[i * 3] = col * 0.68
      bgPos[i * 3 + 1] = ((i * 0.73) % 7.5) - 3.5
      bgPos[i * 3 + 2] = -2.4 - (i % 3) * 0.6
    }
    const bgGeo = new THREE.BufferGeometry()
    bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3))
    const bgMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.024,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
    const bgPoints = new THREE.Points(bgGeo, bgMat)
    scene.add(bgPoints)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const resize = () => {
      if (!host) return
      const w = Math.max(host.clientWidth, 1)
      const h = Math.max(host.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(host)

    let rafId = 0
    let t = 0
    let last = performance.now()

    updateWaves(0)
    renderer.render(scene, camera)

    const tick = () => {
      rafId = window.requestAnimationFrame(tick)
      if (!visible || document.hidden) return

      const now = performance.now()
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      if (!pausedRef.current && !reducedRef.current) {
        t += dt
      }

      // Smoothly morph particles toward the active squad's target 3D shape
      const target = shapes[activeIndexRef.current] ?? shapes[0]
      const posAttr = pointGeo.getAttribute('position') as THREE.BufferAttribute
      const arr = posAttr.array as Float32Array
      const lerp = reducedRef.current ? 1 : 0.075
      let moved = false
      for (let i = 0; i < arr.length; i++) {
        const diff = target[i] - arr[i]
        if (Math.abs(diff) > 0.0005) {
          arr[i] += diff * lerp
          moved = true
        }
      }
      if (moved) posAttr.needsUpdate = true

      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05

      cloud.rotation.y = (reducedRef.current ? 0.25 : t * 0.24) + pointer.x * 0.35
      cloud.rotation.x = pointer.y * 0.22 + (reducedRef.current ? 0 : Math.sin(t * 0.4) * 0.08)

      if (!pausedRef.current && !reducedRef.current) {
        updateWaves(t)
      }

      renderer.render(scene, camera)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      ro.disconnect()
      io.disconnect()
      pointGeo.dispose()
      pointMat.dispose()
      bgGeo.dispose()
      bgMat.dispose()
      for (const wl of waveLines) {
        wl.geo.dispose()
        wl.mat.dispose()
      }
      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={hostRef} className="team3d__canvas" aria-hidden="true" />
}
