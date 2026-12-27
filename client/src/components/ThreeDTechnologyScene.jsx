import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { still } from '../content/visuals'

const Stage = lazy(() => import('../three/Stage'))
// If WebGL fails for any reason the still image simply stays in place.
class Guard extends Component { state = { bad: false }; static getDerivedStateFromError() { return { bad: true } } render() { return this.state.bad ? null : this.props.children } }

/**
 * A 3D scene. The still render ships with the HTML; the live version replaces it on tablets and computers once the page
 * is idle and the scene is near the screen. Phones, reduced-motion and data-saver visitors keep the still.
 */
export default function ThreeDTechnologyScene({ scene, tone = 'light', alt, ratio, width, small, sizes = '(min-width: 1024px) 640px, 92vw', priority, extra, onAnchors, whenStill, children, className = '' }) {
  const box = useRef(null), input = useRef({}), drag = useRef(null)
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [lite, setLite] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches || navigator.connection?.saveData) return
    if (!document.createElement('canvas').getContext('webgl2')) return
    setLite(window.innerWidth < 1024 || (navigator.hardwareConcurrency ?? 8) < 4)
    const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 600))
    let close = false
    const near = new IntersectionObserver(([e]) => {
      close = e.isIntersecting
      const start = () => idle(() => { if (close) setLoad(true) }, { timeout: 2500 })
      if (close) { if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true }) }
    }, { rootMargin: '300px' })
    // Far from the screen the live scene is removed again, so only the section being read uses the graphics card.
    const far = new IntersectionObserver(([e]) => { if (!e.isIntersecting) { setLoad(false); setReady(false) } }, { rootMargin: '1400px' })
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    near.observe(el); seen.observe(el); far.observe(el)
    const move = (e) => {
      const r = el.getBoundingClientRect(), i = input.current
      if (drag.current != null) i.drag = Math.max(-1.1, Math.min(1.1, drag.current.from + (e.clientX - drag.current.x) / 260))
      if (e.pointerType === 'mouse') { i.x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / window.innerWidth * 2)); i.y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / window.innerHeight * 2)) }
    }
    const up = () => { drag.current = null }
    const scroll = () => { const r = el.getBoundingClientRect(); input.current.scroll = Math.max(-1, Math.min(1, (r.top + r.height / 2) / window.innerHeight - 0.5)) }
    window.addEventListener('pointermove', move, { passive: true }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); window.addEventListener('scroll', scroll, { passive: true })
    return () => { close = false; near.disconnect(); seen.disconnect(); far.disconnect(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('scroll', scroll) }
  }, [])

  const h = Math.round(width / ratio), dark = tone === 'dark'
  return (
    <div ref={box} data-scene={scene} data-live={ready || undefined} className={`relative w-full touch-pan-y select-none aspect-(--r) ${load ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`} style={{ '--r': ratio }}
      onPointerDown={(e) => { if (load && !e.target.closest('a,button')) drag.current = { x: e.clientX, from: input.current.drag ?? 0 } }}>
      <img src={still(scene)} srcSet={small ? `${still(scene, true)} ${small}w, ${still(scene)} ${width}w` : undefined} sizes={small ? sizes : undefined} width={width} height={h} alt={alt} draggable="false"
          {...(priority ? { fetchPriority: 'high' } : { loading: 'lazy', decoding: 'async' })} className={`stage-edge absolute inset-0 size-full object-contain transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`} />
      {load && (
        <div className={`stage-edge absolute inset-0 transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`}>
          <Guard><Suspense fallback={null}><Stage scene={scene} tone={tone} paused={paused} visible={visible} lite={lite} input={input} extra={extra} onAnchors={onAnchors} onReady={() => setReady(true)} /></Suspense></Guard>
        </div>
      )}
      {!ready && whenStill}
      {children}
      {ready && (
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play animation' : 'Pause animation'} title="Drag the scene to turn it" className={`link-shape-sm absolute bottom-1 left-1 z-10 grid size-11 cursor-pointer place-items-center border ${dark ? 'border-white/25 bg-white/10 text-white hover:bg-white/20' : 'border-line bg-white text-brand hover:bg-tint'}`}>
          {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
        </button>
      )}
    </div>
  )
}
