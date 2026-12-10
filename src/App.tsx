import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { cards, type Card, type CardId } from './content'
import { initialCamera, zoomAt, type Camera, type Point } from './canvas'
import './App.css'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

type Drag = {
  pointerId: number
  start: Point
  camera: Camera
  card?: CardId
  offset: Point
  moved: boolean
}

export default function App() {
  const viewport = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const suppressClick = useRef(false)
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 25, scale: 0.8 })
  const [positions, setPositions] = useState<Partial<Record<CardId, Point>>>({})
  const [dragging, setDragging] = useState(false)
  const [view, setView] = useState<'canvas' | 'list'>('canvas')
  const [active, setActive] = useState<CardId | null>(() => {
    if (location.pathname.replace(import.meta.env.BASE_URL, '/') === '/about-me') return 'portrait'
    if (location.pathname.replace(import.meta.env.BASE_URL, '/') === '/contact') return 'contact'
    return null
  })
  const activeCard = cards.find(card => card.id === active)

  function reset() {
    const rect = viewport.current?.getBoundingClientRect()
    if (rect) setCamera(initialCamera(rect.width, rect.height))
    setPositions({})
  }

  useEffect(() => {
    const element = viewport.current
    if (!element || view !== 'canvas') return
    const observer = new ResizeObserver(([entry]) => setCamera(initialCamera(entry.contentRect.width, entry.contentRect.height)))
    observer.observe(element)
    function wheel(event: WheelEvent) {
      event.preventDefault()
      if (event.ctrlKey || event.metaKey) {
        const rect = element!.getBoundingClientRect()
        const point = { x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2 }
        setCamera(previous => zoomAt(previous, previous.scale * Math.exp(-event.deltaY * 0.008), point))
      } else {
        setCamera(previous => ({ ...previous, x: previous.x - event.deltaX, y: previous.y - event.deltaY }))
      }
    }
    element.addEventListener('wheel', wheel, { passive: false })
    return () => { observer.disconnect(); element.removeEventListener('wheel', wheel) }
  }, [view])

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (view !== 'canvas' || !event.isPrimary || event.button !== 0) return
    const target = event.target as HTMLElement
    const card = target.closest<HTMLButtonElement>('[data-card]')
    if (!card && target.closest('button, a')) return
    const id = card?.dataset.card as CardId | undefined
    suppressClick.current = false
    drag.current = { pointerId: event.pointerId, start: { x: event.clientX, y: event.clientY }, camera, card: id, offset: id ? positions[id] ?? { x: 0, y: 0 } : { x: 0, y: 0 }, moved: false }
    ;(card ?? event.currentTarget).setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (!current || event.pointerId !== current.pointerId) return
    const dx = event.clientX - current.start.x
    const dy = event.clientY - current.start.y
    if (!current.moved && Math.hypot(dx, dy) < 6) return
    current.moved = true
    suppressClick.current = true
    setDragging(true)
    if (current.card) {
      const id = current.card
      setPositions(previous => ({ ...previous, [id]: { x: current.offset.x + dx / current.camera.scale, y: current.offset.y + dy / current.camera.scale } }))
    } else {
      setCamera({ ...current.camera, x: current.camera.x + dx, y: current.camera.y + dy })
    }
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return
    drag.current = null
    setDragging(false)
  }

  function open(card: CardId) {
    if (suppressClick.current) { suppressClick.current = false; return }
    setActive(card)
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (view !== 'canvas') return
    const steps: Record<string, Point> = { ArrowLeft: { x: 80, y: 0 }, ArrowRight: { x: -80, y: 0 }, ArrowUp: { x: 0, y: 80 }, ArrowDown: { x: 0, y: -80 } }
    if (steps[event.key]) {
      event.preventDefault()
      setCamera(previous => ({ ...previous, x: previous.x + steps[event.key].x, y: previous.y + steps[event.key].y }))
    } else if (['+', '=', '-'].includes(event.key)) {
      event.preventDefault()
      setCamera(previous => zoomAt(previous, previous.scale * (event.key === '-' ? 0.85 : 1.15)))
    } else if (event.key === 'Home' || event.key === '0') {
      event.preventDefault()
      reset()
    }
  }

  function focusCard(event: React.FocusEvent<HTMLButtonElement>, card: Card) {
    if (view !== 'canvas') return
    const rect = event.currentTarget.getBoundingClientRect()
    const bounds = viewport.current!.getBoundingClientRect()
    if (rect.left < bounds.left || rect.right > bounds.right || rect.top < bounds.top || rect.bottom > bounds.bottom) {
      const offset = positions[card.id] ?? { x: 0, y: 0 }
      setCamera(previous => ({ ...previous, x: -(card.x + offset.x + card.width / 2) * previous.scale, y: -(card.y + offset.y + card.height / 2) * previous.scale }))
    }
  }

  return (
    <div className="portfolio-app">
      <header className="portfolio-header">
        <button className="brand" type="button" onClick={() => { setView('canvas'); reset() }} aria-label="August Roosi, ülevaade">AR.</button>
        <p className="site-label">August Roosi<br /><span>Portfoolio</span></p>
        <nav aria-label="Peamenüü">
          <button type="button" onClick={() => { setView('canvas'); reset() }}>Tööd</button>
          <button type="button" onClick={() => setActive('portrait')}>Minust</button>
          <button type="button" onClick={() => setActive('contact')}>Kontakt</button>
        </nav>
      </header>

      <main
        ref={viewport}
        className={`canvas-viewport ${view === 'list' ? 'list-view' : ''} ${dragging ? 'is-dragging' : ''}`}
        tabIndex={0}
        aria-label={view === 'canvas' ? 'Portfoolio lõuend' : 'Portfoolio nimekiri'}
        aria-describedby="canvas-help"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={keyboard}
      >
        <div className="canvas-world" style={view === 'canvas' ? { transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})` } : undefined}>
          <section className="identity" aria-labelledby="name">
            <p>Tarkvaraarendaja / Tartu</p>
            <h1 id="name">August<br />Roosi<span>.</span></h1>
            <button type="button" className="text-link" onClick={() => setActive('portrait')}>Minust</button>
          </section>
          {cards.map(card => {
            const offset = positions[card.id] ?? { x: 0, y: 0 }
            const style: CSSProperties = view === 'canvas' ? { left: card.x + offset.x, top: card.y + offset.y, width: card.width, height: card.height } : {}
            return (
              <button
                className={`board-card card-${card.id}`}
                data-card={card.id}
                key={card.id}
                type="button"
                style={style}
                onClick={() => open(card.id)}
                onFocus={event => focusCard(event, card)}
                aria-label={`Ava: ${card.title}`}
                aria-haspopup="dialog"
              >
                <CardVisual card={card} />
                <span className="card-meta"><span className="card-title">{card.title}</span><span className="card-category">{card.category}</span><span className="card-plus" aria-hidden="true">+</span></span>
              </button>
            )
          })}
        </div>
      </main>

      <footer className="canvas-footer">
        <p id="canvas-help">{view === 'canvas' ? 'Lohista lõuendit või kaarte. Klõpsa, et avada.' : 'Valik töid ja mõtteid.'}<span className="keyboard-help">Nooleklahvid liigutavad · + / − suumivad</span></p>
        <div className="canvas-controls">
          <button className="view-toggle" type="button" onClick={() => setView(view === 'canvas' ? 'list' : 'canvas')}>{view === 'canvas' ? 'Nimekiri' : 'Lõuend'}</button>
          {view === 'canvas' && <div className="zoom-controls" role="group" aria-label="Lõuendi suum">
            <button type="button" onClick={() => setCamera(previous => zoomAt(previous, previous.scale / 1.2))} aria-label="Vähenda" disabled={camera.scale <= 0.35}>−</button>
            <output aria-label="Suum">{Math.round(camera.scale * 100)}%</output>
            <button type="button" onClick={() => setCamera(previous => zoomAt(previous, previous.scale * 1.2))} aria-label="Suurenda" disabled={camera.scale >= 1.8}>+</button>
          </div>}
          <button className="reset-button" type="button" onClick={() => { setView('canvas'); reset() }}>Ülevaade</button>
        </div>
      </footer>
      {activeCard && <Detail card={activeCard} onClose={() => setActive(null)} />}
    </div>
  )
}

function CardVisual({ card }: { card: Card }) {
  if (card.id === 'argpuu') return <span className="card-media argument-visual" aria-hidden="true"><svg viewBox="0 0 360 200"><path d="M180 63V100H85V135M180 100H275V135" fill="none" stroke="currentColor" strokeWidth="1" /><rect x="108" y="20" width="144" height="46" fill="white" stroke="currentColor" /><text x="180" y="49" textAnchor="middle">Väide</text><rect x="25" y="133" width="120" height="44" fill="white" stroke="currentColor" /><text x="85" y="161" textAnchor="middle">Poolt</text><rect x="215" y="133" width="120" height="44" fill="#171717" /><text x="275" y="161" textAnchor="middle" fill="white">Vastu</text></svg></span>
  if (card.id === 'studio') return <span className="card-media studio-visual" aria-hidden="true">AR.</span>
  if (card.id === 'tools') return <span className="card-media tools-visual">Python. Django. React.</span>
  if (card.id === 'education') return <span className="card-media education-visual">Andmeteadus<br />ja tehisintellekt.</span>
  if (card.id === 'contact') return <span className="card-media contact-visual">august@<br />augustroosi.ee</span>
  return <span className={`card-media ${card.id === 'vihku' ? 'vihku-crop' : ''}`}><img src={asset(card.image!)} alt="" draggable={false} /></span>
}

function Detail({ card, onClose }: { card: Card; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
    const trackOpen = () => window.umami?.track('open-card', { card: card.id })
    const tracker = document.querySelector('script[data-website-id]')
    if (window.umami) trackOpen()
    else tracker?.addEventListener('load', trackOpen, { once: true })
    return () => tracker?.removeEventListener('load', trackOpen)
  }, [card.id])

  return (
    <dialog ref={dialog} className="detail-dialog" aria-labelledby="detail-title" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="detail-inner">
        <header className="detail-header"><span>{card.category}</span><button type="button" onClick={() => dialog.current?.close()}>Sulge <span aria-hidden="true">×</span></button></header>
        <h2 id="detail-title">{card.title}</h2>
        <div className="detail-copy"><p>{card.description}</p>{card.details?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        {card.url && <a className="detail-link text-link" data-umami-event={card.id === 'contact' ? 'contact-email' : 'visit-project-site'} data-umami-event-project={card.id} href={card.url} target={card.url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{card.linkLabel}</a>}
        {card.id === 'contact' && <div className="contact-links"><a className="text-link" href="tel:+37253668726">+372 5366 8726</a><a className="text-link" href="https://github.com/August-Roosi" target="_blank" rel="noopener noreferrer">GitHub</a></div>}
        {card.image && <img className={`detail-image detail-image-${card.id}`} src={asset(card.image)} alt={card.title} />}
        {card.gallery?.map((image, index) => <img className="detail-image" src={asset(image)} alt={`${card.title}: ${index === 0 ? 'lisamaterjal' : 'veel materjale'}`} key={image} loading="lazy" />)}
      </div>
    </dialog>
  )
}
