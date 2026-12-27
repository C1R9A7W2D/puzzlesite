import { useEffect, useRef, useState } from 'react'
import { Hanoy } from './Hanoy.js'
import './App.css'

const PILLAR_OPTIONS = [2, 3, 4, 5, 6]
const BLOCK_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8]

const PALETTE = [
  '#1e3a8a',
  '#1d4ed8',
  '#0e7490',
  '#0f766e',
  '#15803d',
  '#a16207',
  '#c2410c',
  '#b91c1c',
]

export default function App() {
  const [pillarCount, setPillarCount] = useState(3)
  const [blockCount, setBlockCount] = useState(4)
  const [pillars, setPillars] = useState([])
  const [moves, setMoves] = useState(0)
  const [solved, setSolved] = useState(false)
  const dragRef = useRef(null)
  const [drag, setDrag] = useState(null) // { from, value }
  const [hoverTo, setHoverTo] = useState(null)
  const hanoyRef = useRef(null)

  const initGame = () => {
    const h = new Hanoy(pillarCount, blockCount)
    hanoyRef.current = h
    setPillars(h.getPillars().map(p => [...p]))
    setMoves(0)
    setSolved(false)
    setDrag(null)
  }

  useEffect(() => {
    initGame()
  }, [pillarCount, blockCount])

  const canMove = (from, to) => {
    if (from === to) return false
    const src = pillars[from]
    const dst = pillars[to]
    if (!src || src.length === 0 || !dst) return false
    const top = src[src.length - 1]
    return dst.length === 0 || top > dst[dst.length - 1]
  }

  const applyMove = (from, to) => {
    if (!canMove(from, to)) return
    const h = hanoyRef.current
    h.move(from, to)
    const next = h.getPillars().map(p => [...p])
    setPillars(next)
    setMoves(m => m + 1)

    if (next[next.length - 1].length === blockCount) {
      setSolved(true)
    }
  }

  const pillarAt = (x, y) => {
    const el = document.elementFromPoint(x, y)
    const p = el && el.closest('.pillar')
    return p ? Number(p.dataset.pillar) : null
  }

  const onRingPointerDown = (e, from, value) => {
    if (solved) return
    const top = pillars[from][pillars[from].length - 1]
    if (value !== top) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { from, value }
    setDrag({ from, value })
  }

  const onRingPointerMove = (e) => {
    if (!dragRef.current) return
    setHoverTo(pillarAt(e.clientX, e.clientY))
  }

  const onRingPointerUp = (e) => {
    const d = dragRef.current
    if (!d) return
    const to = pillarAt(e.clientX, e.clientY)
    if (to != null) applyMove(d.from, to)
    dragRef.current = null
    setDrag(null)
    setHoverTo(null)
  }

  const onRingPointerCancel = () => {
    dragRef.current = null
    setDrag(null)
    setHoverTo(null)
  }

  return (
      <div className="app">
        <h1>Ханойские башни</h1>
        <p className="hint">
          Перетаскивайте кольца между колоннами. На кольцо можно положить только
          кольцо меньшего размера. Цель — собрать всю башню на крайней правой
          колонне.
        </p>

        <div className="controls">
          <label>
            Колонн:
            <select
                value={pillarCount}
                onChange={e => setPillarCount(Number(e.target.value))}
            >
              {PILLAR_OPTIONS.map(n => (
                  <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            Колец:
            <select
                value={blockCount}
                onChange={e => setBlockCount(Number(e.target.value))}
            >
              {BLOCK_OPTIONS.map(n => (
                  <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={initGame}>Сбросить</button>
        </div>

        <div className="status">
          <span>Ходов: <b>{moves}</b></span>
          {solved && <span className="solved">🎉 Головоломка решена!</span>}
        </div>

        <div className="board">
          {pillars.map((pil, pi) => {
            const isTarget = pi === pillars.length - 1
            const isDroppable = drag && canMove(drag.from, pi)
            return (
                <div
                    key={pi}
                    data-pillar={pi}
                    className={
                        'pillar' +
                        (isTarget ? ' target' : '') +
                        (isDroppable ? ' droppable' : '') +
                        (hoverTo === pi ? ' hover' : '')
                    }
                >
                  <div className="rings">
                    {pil.map((val, ri) => {
                      const isTop = ri === pil.length - 1
                      const isDragged =
                          drag && drag.from === pi && drag.value === val
                      const width = ringWidth(val, blockCount)
                      const color = ringColor(val, blockCount)
                      return (
                          <div
                              key={val}
                              className={
                                  'ring' +
                                  (isTop ? ' top' : '') +
                                  (isDragged ? ' dragging' : '')
                              }
                              style={{ width, background:color }}
                              onPointerDown={e => onRingPointerDown(e, pi, val)}
                              onPointerMove={onRingPointerMove}
                              onPointerUp={onRingPointerUp}
                              onPointerCancel={onRingPointerCancel}
                          >
                            {blockCount - val}
                          </div>
                      )
                    })}
                  </div>
                  <div className="base" />
                </div>
            )
          })}
        </div>
      </div>
  )
}

function ringWidth(value, total) {
  const MAX = 100
  const MIN = 28
  if (total <= 1) return `${MAX}%`
  const ratio = (total - 1 - value) / (total - 1)
  return `${(MIN + ratio * (MAX - MIN)).toFixed(1)}%`
}

function ringColor(value, total) {
  if (total <= 1) return PALETTE[0]
  const idx = Math.round((value / (total - 1)) * (PALETTE.length - 1))
  return PALETTE[idx]
}