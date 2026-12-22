import { useEffect, useRef, useState } from 'react'
import { heroContent } from '../data/content'

interface PhysicsNode {
  x: number
  y: number
  vx: number
  vy: number
  width: number
  height: number
}

function overlaps(a: PhysicsNode, b: PhysicsNode) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y
}

function resolveCollision(a: PhysicsNode, b: PhysicsNode) {
  const overlapX = Math.min(a.x + a.width - b.x, b.x + b.width - a.x)
  const overlapY = Math.min(a.y + a.height - b.y, b.y + b.height - a.y)

  if (overlapX <= 0 || overlapY <= 0) return

  if (overlapX < overlapY) {
    const direction = a.x + a.width / 2 < b.x + b.width / 2 ? -1 : 1
    a.x += direction * overlapX / 2
    b.x -= direction * overlapX / 2
    const relativeVelocity = (a.vx - b.vx) * direction
    if (relativeVelocity < 0) {
      const velocity = a.vx
      a.vx = b.vx * 0.96
      b.vx = velocity * 0.96
    }
  } else {
    const direction = a.y + a.height / 2 < b.y + b.height / 2 ? -1 : 1
    a.y += direction * overlapY / 2
    b.y -= direction * overlapY / 2
    const relativeVelocity = (a.vy - b.vy) * direction
    if (relativeVelocity < 0) {
      const velocity = a.vy
      a.vy = b.vy * 0.96
      b.vy = velocity * 0.96
    }
  }
}

function resolveAgainstCore(node: PhysicsNode, core: PhysicsNode) {
  if (!overlaps(node, core)) return

  const overlapX = Math.min(node.x + node.width - core.x, core.x + core.width - node.x)
  const overlapY = Math.min(node.y + node.height - core.y, core.y + core.height - node.y)

  if (overlapX < overlapY) {
    const direction = node.x + node.width / 2 < core.x + core.width / 2 ? -1 : 1
    node.x += direction * overlapX
    node.vx = Math.abs(node.vx) * direction
  } else {
    const direction = node.y + node.height / 2 < core.y + core.height / 2 ? -1 : 1
    node.y += direction * overlapY
    node.vy = Math.abs(node.vy) * direction
  }
}

type MotionState = 'playing' | 'paused' | 'reduced' | 'compact' | 'suspended'

function SystemMap() {
  const [motion, setMotion] = useState<MotionState>('suspended')
  const controlRef = useRef<HTMLButtonElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const map = mapRef.current
    const control = controlRef.current
    // React clears callback refs before the effect cleanup runs.
    const nodes = nodeRefs.current.slice()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compactLayout = window.matchMedia('(max-width: 1080px)')

    if (!map || !control) return

    let physicsNodes: PhysicsNode[] = []
    let animationFrame = 0
    let visible = false
    let pausedByUser = false
    let bounds = { width: 0, height: 0 }
    const coreElement = map.querySelector<HTMLElement>('.map-core')
    let core: PhysicsNode = { x: 0, y: 0, width: 132, height: 132, vx: 0, vy: 0 }
    let lastTime = performance.now()

    const drawNodes = () => {
      physicsNodes.forEach((node, index) => {
        const element = nodes[index]
        if (element) element.style.transform = `translate3d(${node.x}px, ${node.y}px, 0)`
      })
    }

    const layout = () => {
      const width = map.clientWidth
      const height = map.clientHeight
      // Reposition a frozen layout only when the map itself changes size.
      if (pausedByUser && (width !== bounds.width || height !== bounds.height)) physicsNodes = []
      bounds = { width, height }
      // The core is a rotated diamond: collide against its on-screen bounds, not its unrotated box.
      const coreBounds = coreElement?.getBoundingClientRect()
      const coreWidth = coreBounds?.width ?? 132
      const coreHeight = coreBounds?.height ?? 132
      core = { x: width / 2 - coreWidth / 2, y: height / 2 - coreHeight / 2, width: coreWidth, height: coreHeight, vx: 0, vy: 0 }
      if (reduceMotion.matches || compactLayout.matches) return
      const elements = nodes.filter((node): node is HTMLDivElement => node !== null)

      if (!width || !height || elements.length !== 4) return

      const dimensions = elements.map((element) => ({ width: element.offsetWidth, height: element.offsetHeight }))
      const left = 22
      const top = 76
      const right = width - 22
      const bottom = height - 58

      elements.forEach((element) => {
        element.style.left = '0px'
        element.style.top = '0px'
      })

      if (physicsNodes.length === 0) {
        physicsNodes = [
          { x: width / 2 - dimensions[0].width / 2, y: top, vx: 24, vy: 20, ...dimensions[0] },
          { x: right - dimensions[1].width, y: height / 2 + 18, vx: -27, vy: 14, ...dimensions[1] },
          { x: width / 2 - dimensions[2].width / 2, y: bottom - dimensions[2].height, vx: -22, vy: -17, ...dimensions[2] },
          { x: left, y: height / 2 + 18, vx: 28, vy: -12, ...dimensions[3] },
        ]
      } else {
        physicsNodes.forEach((node, index) => {
          node.width = dimensions[index].width
          node.height = dimensions[index].height
          node.x = Math.max(left, Math.min(node.x, right - node.width))
          node.y = Math.max(top, Math.min(node.y, bottom - node.height))
        })
      }
      if (pausedByUser) drawNodes()
    }

    const animate = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.032)
      lastTime = time
      if (physicsNodes.length === 4) {
        const { width, height } = bounds
        const left = 22
        const top = 76
        const right = width - 22
        const bottom = height - 58

        physicsNodes.forEach((node) => {
          node.x += node.vx * delta
          node.y += node.vy * delta

          if (node.x <= left || node.x + node.width >= right) {
            node.x = Math.max(left, Math.min(node.x, right - node.width))
            node.vx *= -1
          }
          if (node.y <= top || node.y + node.height >= bottom) {
            node.y = Math.max(top, Math.min(node.y, bottom - node.height))
            node.vy *= -1
          }
          resolveAgainstCore(node, core)
        })

        for (let index = 0; index < physicsNodes.length; index += 1) {
          for (let otherIndex = index + 1; otherIndex < physicsNodes.length; otherIndex += 1) {
            const first = physicsNodes[index]
            const second = physicsNodes[otherIndex]
            if (overlaps(first, second)) resolveCollision(first, second)
          }
        }

        drawNodes()
      }

      animationFrame = requestAnimationFrame(animate)
    }

    const syncAnimation = () => {
      cancelAnimationFrame(animationFrame)
      // Visibility can suspend frames, but only the user can clear a manual pause.
      const unavailable = reduceMotion.matches || compactLayout.matches
      const running = visible && !document.hidden && !unavailable && !pausedByUser
      map.dataset.paused = String(!running)
      if (unavailable) {
        setMotion(reduceMotion.matches ? 'reduced' : 'compact')
        physicsNodes = []
        nodes.forEach((node) => {
          node?.style.removeProperty('left')
          node?.style.removeProperty('top')
          node?.style.removeProperty('transform')
        })
      } else {
        setMotion(!visible || document.hidden ? 'suspended' : pausedByUser ? 'paused' : 'playing')
        layout()
      }
      if (running) {
        lastTime = performance.now()
        animationFrame = requestAnimationFrame(animate)
      }
    }

    const toggleMotion = () => {
      if (!visible || document.hidden || reduceMotion.matches || compactLayout.matches) return
      pausedByUser = !pausedByUser
      syncAnimation()
    }

    control.addEventListener('click', toggleMotion)
    const resizeObserver = new ResizeObserver(layout)
    resizeObserver.observe(map)
    nodes.forEach((node) => { if (node) resizeObserver.observe(node) })
    if (coreElement) resizeObserver.observe(coreElement)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncAnimation()
    })
    intersectionObserver.observe(map)
    reduceMotion.addEventListener('change', syncAnimation)
    compactLayout.addEventListener('change', syncAnimation)
    document.addEventListener('visibilitychange', syncAnimation)
    syncAnimation()

    return () => {
      cancelAnimationFrame(animationFrame)
      control.removeEventListener('click', toggleMotion)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      reduceMotion.removeEventListener('change', syncAnimation)
      compactLayout.removeEventListener('change', syncAnimation)
      document.removeEventListener('visibilitychange', syncAnimation)
      nodes.forEach((node) => {
        node?.style.removeProperty('left')
        node?.style.removeProperty('top')
        node?.style.removeProperty('transform')
      })
    }
  }, [])

  const unavailable = motion === 'reduced' || motion === 'compact'
  const label = motion === 'paused' ? 'Resume map motion' : 'Pause map motion'
  const reason = motion === 'reduced' ? 'Reduced motion enabled' : 'Compact layout'

  return (
    <div className="hero__visual-wrap">
      <div className="system-map__chrome">
        <span>Operational footprint</span>
        <button
          ref={controlRef}
          type="button"
          className="system-map__motion"
          aria-controls="operational-map"
          disabled={unavailable}
          aria-disabled={motion === 'suspended' || undefined}
          aria-label={unavailable ? `Motion off. ${reason}` : undefined}
        >
          {unavailable ? 'Motion off' : motion === 'suspended' ? 'Motion paused' : label}
        </button>
      </div>
      <div id="operational-map" ref={mapRef} className="system-map" role="img" aria-label="Operational footprint: more than 700 physical hosts, more than 1,000 virtual machines, more than 10,000 documents, and more than 100,000 lifetime customers">
        <div className="system-map__orb system-map__orb--outer" aria-hidden="true" />
        <div className="system-map__orb system-map__orb--inner" aria-hidden="true" />
        <svg className="system-map__skyline" viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 55h40v33h16V70h20v34h13V48h7V37h13v11h7v55h26V83h24v37h26V98h18v34h178v-19h25V68h19v30h23V64h15V32h21v57h16V72h21v27h24V54h30v24h18v72H0Z" />
          <path d="M0 98h22V46h15v-8h9v8h7v68h24V92h23v32h19v-17h15v25h28v-14h16v14l60 14h130l51-10v-13h37V97h15v19h24V82h7V71h16v11h6v45h14v-22h21V89h19V32h8V19h4v13h10v118H0Z" />
        </svg>
        <div className="system-map__water" aria-hidden="true" />
        <svg className="system-map__lines" viewBox="0 0 600 500" fill="none" aria-hidden="true">
          <path d="M298 250H112M302 250H488M300 246V80M300 254V420" />
          <path d="M112 250L62 200M488 250L538 200M300 80L250 30M300 420L350 470" />
        </svg>

        <div className="map-core">
          <div className="map-core__label">
            <strong>OPS</strong>
            <span>production<br />systems</span>
          </div>
        </div>

        <div ref={(node) => { nodeRefs.current[0] = node }} className="map-node map-node--top map-node--floating">
          <strong>700+</strong>
          <span>physical hosts</span>
        </div>
        <div ref={(node) => { nodeRefs.current[1] = node }} className="map-node map-node--right map-node--floating">
          <strong>1,000+</strong>
          <span>virtual machines</span>
        </div>
        <div ref={(node) => { nodeRefs.current[2] = node }} className="map-node map-node--bottom map-node--floating">
          <strong>10K+</strong>
          <span>documents in RAG</span>
        </div>
        <div ref={(node) => { nodeRefs.current[3] = node }} className="map-node map-node--left map-node--floating">
          <strong>100K+</strong>
          <span>lifetime customers</span>
        </div>

        <div className="system-map__legend">
          <span><i className="legend-dot legend-dot--turquoise" /> architecture</span>
          <span><i className="legend-dot legend-dot--white" /> reliability</span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="shell hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">{heroContent.eyebrow}</p>
          <h1>{heroContent.name}</h1>
          <p className="hero__title">{heroContent.title}</p>
          <p className="hero__summary">{heroContent.summary}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#work">See selected work <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero__meta">
            <span className="hero__role"><span className="status-dot" aria-hidden="true" />{heroContent.experience}</span>
            <span>{heroContent.location}</span>
          </div>
        </div>

        <SystemMap />
      </div>
    </section>
  )
}
