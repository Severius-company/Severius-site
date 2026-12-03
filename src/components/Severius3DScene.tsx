import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

interface Severius3DSceneProps {
  /** 0..1 scroll progress from GSAP ScrollTrigger */
  scrollProgressRef: React.MutableRefObject<number>
  /** Increment to trigger a 90° manual rotation impulse (keyboard/touch accessible) */
  rotateTrigger: number
  /** Pause continuous ambient animation (WCAG 2.2.2) */
  paused: boolean
  /** Reduced motion preference */
  reducedMotion: boolean
  /** Visual emphasis scale (larger in Turn & Finale chapters, atmospheric in Chaos) */
  emphasis: number
  /** Called if WebGL fails or context is lost */
  onUnavailable?: () => void
}

/**
 * Builds a twisted flat metallic ribbon along a 3D S-curve, matching the
 * sculpted cobalt-blue, brushed-steel, and lime-rimmed S identity of Severius.
 */
function buildRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  width: number,
  thickness: number,
  twistTurns: number
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(segments, false)
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  // Cross-section rectangle (4 corners per ring)
  const hw = width * 0.5
  const ht = thickness * 0.5
  const profile: [number, number][] = [
    [-hw, -ht],
    [hw, -ht],
    [hw, ht],
    [-hw, ht],
  ]

  const p = new THREE.Vector3()
  const normal = new THREE.Vector3()
  const binormal = new THREE.Vector3()

  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    curve.getPointAt(t, p)

    // Smooth taper at ends
    const taper = Math.sin(t * Math.PI) * 0.65 + 0.35
    const angle = (t - 0.5) * Math.PI * twistTurns
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)

    const n0 = frames.normals[i]
    const b0 = frames.binormals[i]
    normal.copy(n0).multiplyScalar(cos).addScaledVector(b0, sin)
    binormal.copy(b0).multiplyScalar(cos).addScaledVector(n0, -sin)

    for (let j = 0; j < 4; j++) {
      const [px, py] = profile[j]
      const vx = p.x + normal.x * px * taper + binormal.x * py
      const vy = p.y + normal.y * px * taper + binormal.y * py
      const vz = p.z + normal.z * px * taper + binormal.z * py
      positions.push(vx, vy, vz)
      uvs.push(j / 3, t)
    }
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 4
    const b = (i + 1) * 4
    for (let j = 0; j < 4; j++) {
      const jNext = (j + 1) % 4
      indices.push(a + j, b + j, b + jNext)
      indices.push(a + j, b + jNext, a + jNext)
    }
  }

  const geom = new THREE.BufferGeometry()
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geom.setIndex(indices)
  geom.computeVertexNormals()
  return geom
}

export function Severius3DScene({
  scrollProgressRef,
  rotateTrigger,
  paused,
  reducedMotion,
  emphasis,
  onUnavailable,
}: Severius3DSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const targetSpinRef = useRef(0)
  const pausedRef = useRef(paused)
  const reducedRef = useRef(reducedMotion)
  const emphasisRef = useRef(emphasis)
  const renderOnceRef = useRef<(() => void) | null>(null)

  pausedRef.current = paused
  reducedRef.current = reducedMotion
  emphasisRef.current = emphasis

  useEffect(() => {
    if (rotateTrigger > 0) {
      targetSpinRef.current += Math.PI * 0.5
      renderOnceRef.current?.()
    }
  }, [rotateTrigger])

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
      onUnavailable?.()
      return
    }

    // Three.js performance skill: clamp pixel ratio <= 2 + ACESFilmic tone mapping
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60)
    camera.position.set(0, 0, 7.6)

    // Studio reflection environment (procedural, zero external downloads)
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = envTarget.texture

    // 3-point rim lighting matching hero-s.png (cobalt + brushed steel + lime rim)
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0a0f1c, 0.9)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0x4f8bff, 3.2)
    keyLight.position.set(4.5, 5.5, 5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x9eff00, 2.8)
    rimLight.position.set(-5.2, 2.2, -2.5)
    scene.add(rimLight)

    const bottomFill = new THREE.PointLight(0x1c5cff, 4.0, 14)
    bottomFill.position.set(2.4, -3.5, 3.2)
    scene.add(bottomFill)

    // Sculpted S curve
    const sPoints = [
      new THREE.Vector3(1.55, 2.25, -0.35),
      new THREE.Vector3(0.45, 2.45, 0.35),
      new THREE.Vector3(-1.15, 1.72, 0.55),
      new THREE.Vector3(-1.05, 0.62, 0.15),
      new THREE.Vector3(0.15, 0.0, -0.15),
      new THREE.Vector3(1.22, -0.72, 0.35),
      new THREE.Vector3(0.95, -1.85, 0.45),
      new THREE.Vector3(-0.65, -2.35, -0.1),
      new THREE.Vector3(-1.6, -1.88, -0.55),
    ]
    const mainCurve = new THREE.CatmullRomCurve3(sPoints, false, 'catmullrom', 0.55)

    // Secondary interlaced ribbon curve
    const twinPoints = sPoints.map(
      (pt, idx) =>
        new THREE.Vector3(
          pt.x + Math.cos(idx * 0.9) * 0.24,
          pt.y - 0.1,
          pt.z + Math.sin(idx * 0.9) * 0.32
        )
    )
    const twinCurve = new THREE.CatmullRomCurve3(twinPoints, false, 'catmullrom', 0.55)

    const group = new THREE.Group()
    scene.add(group)

    const primaryGeo = buildRibbonGeometry(mainCurve, 140, 0.78, 0.11, 1.35)
    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: 0x164de8,
      metalness: 0.9,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
      side: THREE.DoubleSide,
    })
    const primaryMesh = new THREE.Mesh(primaryGeo, primaryMat)
    group.add(primaryMesh)

    const steelGeo = buildRibbonGeometry(twinCurve, 128, 0.46, 0.08, 1.8)
    const steelMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4dde8,
      metalness: 0.96,
      roughness: 0.22,
      clearcoat: 0.75,
      side: THREE.DoubleSide,
    })
    const steelMesh = new THREE.Mesh(steelGeo, steelMat)
    group.add(steelMesh)

    // Glowing lime edge filament tracing the S spine
    const filamentGeo = new THREE.TubeGeometry(mainCurve, 140, 0.032, 10, false)
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0x9eff00,
      emissive: 0x9eff00,
      emissiveIntensity: 1.6,
      roughness: 0.2,
      metalness: 0.3,
    })
    const filamentMesh = new THREE.Mesh(filamentGeo, filamentMat)
    filamentMesh.position.set(-0.08, 0.05, 0.18)
    group.add(filamentMesh)

    // InstancedMesh floating geometric micro-shards (1 single draw call)
    const shardCount = 26
    const shardGeo = new THREE.OctahedronGeometry(0.065, 0)
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x9eff00,
      emissive: 0x1c5cff,
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.2,
    })
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, shardCount)
    const dummy = new THREE.Object3D()
    const shardSeeds = Array.from({ length: shardCount }, (_, idx) => ({
      radius: 2.0 + (idx % 5) * 0.42,
      angle: (idx / shardCount) * Math.PI * 2,
      y: ((idx % 9) - 4) * 0.6,
      speed: 0.18 + (idx % 4) * 0.07,
      scale: 0.45 + (idx % 3) * 0.35,
    }))
    group.add(shards)

    const updateShards = (elapsed: number) => {
      for (let i = 0; i < shardCount; i++) {
        const s = shardSeeds[i]
        const a = s.angle + elapsed * s.speed
        dummy.position.set(
          Math.cos(a) * s.radius,
          s.y + Math.sin(elapsed * 0.8 + i) * 0.22,
          Math.sin(a) * s.radius * 0.7
        )
        dummy.rotation.set(elapsed * 0.7 + i, elapsed * 0.5, 0)
        dummy.scale.setScalar(s.scale)
        dummy.updateMatrix()
        shards.setMatrixAt(i, dummy.matrix)
      }
      shards.instanceMatrix.needsUpdate = true
    }

    // Pointer tracking (gentle ±14 deg parallax)
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Resize handling
    const handleResize = () => {
      if (!host) return
      const w = Math.max(host.clientWidth, 1)
      const h = Math.max(host.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    handleResize()
    const resizeObs = new ResizeObserver(handleResize)
    resizeObs.observe(host)

    // Offscreen & hidden-tab auto-pause (Three.js performance skill)
    let isVisible = true
    const interObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 }
    )
    interObs.observe(host)

    let tabHidden = document.hidden
    const onVisChange = () => {
      tabHidden = document.hidden
    }
    document.addEventListener('visibilitychange', onVisChange)

    const onContextLost = (ev: Event) => {
      ev.preventDefault()
      onUnavailable?.()
    }
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)

    let rafId = 0
    let currentSpin = 0
    let elapsed = 0
    let lastTime = performance.now()

    const drawFrame = (stepTime: boolean) => {
      const now = performance.now()
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (stepTime && !pausedRef.current && !reducedRef.current) {
        elapsed += dt
      }

      const scrollP = scrollProgressRef.current
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06
      currentSpin += (targetSpinRef.current - currentSpin) * 0.1

      // Scroll-driven sculptural choreography across chapters
      const baseScale = emphasisRef.current
      const targetScale = baseScale * (0.94 + Math.sin(scrollP * Math.PI) * 0.14)
      group.scale.setScalar(targetScale)

      group.rotation.y =
        currentSpin +
        scrollP * Math.PI * 2.2 +
        pointer.x * 0.25 +
        (reducedRef.current ? 0 : Math.sin(elapsed * 0.45) * 0.18)

      group.rotation.x =
        pointer.y * 0.22 +
        (reducedRef.current ? 0 : Math.cos(elapsed * 0.35) * 0.09)

      group.position.y = reducedRef.current ? 0 : Math.sin(elapsed * 0.7) * 0.14

      updateShards(elapsed)
      renderer.render(scene, camera)
    }

    renderOnceRef.current = () => drawFrame(false)

    // Render initial frame immediately
    drawFrame(false)

    const tick = () => {
      rafId = window.requestAnimationFrame(tick)
      if (!isVisible || tabHidden) return
      if (reducedRef.current && Math.abs(targetSpinRef.current - currentSpin) < 0.002) {
        return
      }
      drawFrame(true)
    }
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisChange)
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      resizeObs.disconnect()
      interObs.disconnect()
      primaryGeo.dispose()
      primaryMat.dispose()
      steelGeo.dispose()
      steelMat.dispose()
      filamentGeo.dispose()
      filamentMat.dispose()
      shardGeo.dispose()
      shardMat.dispose()
      envTarget.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [onUnavailable, scrollProgressRef])

  return <div ref={hostRef} className="story__core-canvas" aria-hidden="true" />
}
