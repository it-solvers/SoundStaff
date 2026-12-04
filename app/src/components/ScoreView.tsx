import { useEffect, useMemo, useRef, useState } from 'react'
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'
import { formatClock, ScorePlayer, type PlayState } from '../play/player'
import { DEFAULT_TIMBRE, TIMBRE_IDS, type TimbreId } from '../play/synth'
import { buildTimeline } from '../play/timeline'
import { fitZoom, OVERFLOW_FILL } from '../score/fitPage'
import { applyFourPerLine, linesOverflow, showAllTupletNumbers } from '../score/measureLayout'
import type { ScoreModel } from '../score/types'
import { wrapTitle } from '../score/wrapTitle'
import { t } from '../text'
import { useTheme } from '../theme/theme'

/** 미리보기 악보 색: 어두운 배경에서는 밝게, 밝은 배경에서는 어둡게 */
const INK = { dark: '#e2e8f0', light: '#0f172a' } as const
/** 화면 확대·축소 단계. 악기가 많은 총보도 한눈에 보도록 20%까지 줄인다 */
const ZOOMS = [0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.25, 1.5, 2]
const DEFAULT_ZOOM_INDEX = ZOOMS.indexOf(1)

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5]

/** 고른 소리를 이 브라우저에 기억한다 (저장소를 못 쓰는 환경에서는 기억하지 않고 기본 소리를 쓴다) */
const TIMBRE_KEY = 'soundstaff.timbre'
function loadTimbre(): TimbreId {
  try {
    const v = localStorage.getItem(TIMBRE_KEY)
    return TIMBRE_IDS.includes(v as TimbreId) ? (v as TimbreId) : DEFAULT_TIMBRE
  } catch {
    return DEFAULT_TIMBRE
  }
}
function saveTimbre(id: TimbreId) {
  try {
    localStorage.setItem(TIMBRE_KEY, id)
  } catch {
    // 저장하지 못해도 재생에는 영향이 없다
  }
}
/** 재생 커서가 멈추는 칸 하나의 화면 위치 (악보 그림 안의 좌표, px) */
interface StepPlace {
  x: number
  y: number
  h: number
}

/** 재생 커서 색 (밝은 배경·어두운 배경 모두에서 보이는 초록, 반투명) */
const CURSOR = { type: 0, color: '#16a34a', alpha: 0.45, follow: false }

/** 100%에서 4마디가 한 줄에 들어가는 그리기 크기. 화면 폭이 달라지면 다시 구한다 */
interface Fit {
  width: number
  zoom: number
}

/**
 * 한 줄에 4마디로 그린다. 100%는 4마디가 화면 폭에 딱 맞는 크기이고, 확대·축소하면 폭과 크기를 같은 비율로
 * 바꿔 줄 나눔을 그대로 둔다 (100%보다 크면 가로로 넘겨 본다).
 */
function renderFourPerLine(osmd: OpenSheetMusicDisplay, xml: string, userZoom: number, fit: { current: Fit | null }) {
  const el = (osmd as unknown as { container: HTMLElement }).container
  el.style.width = '100%'
  const width = el.offsetWidth
  if (fit.current?.width !== width) {
    const zoom = fitZoom(1, (z) => {
      osmd.zoom = z
      osmd.render()
      return linesOverflow(osmd, xml) ? OVERFLOW_FILL : 0
    })
    fit.current = { width, zoom }
  }
  el.style.width = `${userZoom * 100}%`
  osmd.zoom = fit.current.zoom * userZoom
  osmd.render()
}

/**
 * 악보를 그린 뒤 긴 곡 제목을 쪽 폭에 맞춰 여러 줄로 나누고, 재생 커서가 멈추는 위치(16분음표 칸)를 모은다.
 * 제목을 나누면 악보 내용이 아래로 내려가므로 커서도 같은 만큼 내린다.
 */
function draw(
  osmd: OpenSheetMusicDisplay,
  xml: string,
  userZoom: number,
  fit: { current: Fit | null },
  places: { current: StepPlace[] },
): number[] {
  renderFourPerLine(osmd, xml, userZoom, fit)
  const el = (osmd as unknown as { container?: HTMLElement }).container
  let extra = 0
  el?.querySelectorAll<SVGSVGElement>('svg').forEach((svg) => {
    extra += wrapTitle(svg)
  })
  const cursor = osmd.cursor
  if (!cursor) return []
  cursor.cursorElement.style.marginTop = `${extra}px`
  const steps: number[] = []
  const found: StepPlace[] = []
  try {
    cursor.reset()
    cursor.show() // 커서 위치(화면 좌표)를 읽으려면 켜져 있어야 한다
    const it = cursor.Iterator
    const style = cursor.cursorElement.style
    // 막대 그림의 실제 가운데와 style 값으로 계산한 가운데의 차이 (칸 위치를 화면에 보이는 가운데로 적기 위해)
    const hostEl = (osmd as unknown as { container: HTMLElement }).container
    const r0 = cursor.cursorElement.getBoundingClientRect()
    const bias =
      r0.width > 0
        ? r0.left +
          r0.width / 2 -
          hostEl.getBoundingClientRect().left -
          ((parseFloat(style.left) || 0) + (parseFloat(style.width) || r0.width) / 2)
        : 0
    while (!it.EndReached) {
      steps.push(it.currentTimeStamp.RealValue * 16)
      // 칸마다 커서의 화면 위치를 적어 둔다 (악보를 눌렀을 때 어느 칸인지 찾는 데 쓴다)
      found.push({
        x: (parseFloat(style.left) || 0) + (parseFloat(style.width) || 0) / 2 + bias, // 화면에 보이는 막대의 가운데
        y: (parseFloat(style.top) || 0) + extra,
        h: parseFloat(style.height) || 0,
      })
      it.moveToNext()
      if (!it.EndReached) cursor.update()
    }
    places.current = found
    cursor.reset()
    cursor.hide()
  } catch (e) {
    console.error(e)
    return []
  }
  return steps
}

/** MusicXML을 화면에 그리고(OSMD, 표시 전용) 같은 악보를 피아노 소리로 재생한다. */
export default function ScoreView({ xml, model }: { xml: string; model: ScoreModel }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const osmdRef = useRef<OpenSheetMusicDisplay | null>(null)
  const [zoomIdx, setZoomIdx] = useState(DEFAULT_ZOOM_INDEX)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [error, setError] = useState('')
  const zoomRef = useRef(ZOOMS[DEFAULT_ZOOM_INDEX])
  const fitRef = useRef<Fit | null>(null)
  const { resolved } = useTheme()
  const boxRef = useRef<HTMLDivElement>(null)
  const timeline = useMemo(() => buildTimeline(model), [model])
  const playerRef = useRef<ScorePlayer | null>(null)
  const stepsRef = useRef<number[]>([])
  const placesRef = useRef<StepPlace[]>([])
  const cursorIdx = useRef(0)
  const lastPos = useRef(0)
  const [playState, setPlayState] = useState<PlayState>('stopped')
  const [pos, setPos] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [timbre, setTimbre] = useState<TimbreId>(loadTimbre)
  const [notice, setNotice] = useState('')

  /** 지금 재생 위치에 맞는 악보 칸으로 커서를 옮기고, 화면 밖이면 스크롤한다 */
  function moveCursor(sec: number, follow = true) {
    lastPos.current = sec
    const osmd = osmdRef.current
    const steps = stepsRef.current
    if (!osmd?.cursor || !steps.length) return
    const step = timeline.stepAtSeconds(sec)
    let target = 0
    for (let lo = 0, hi = steps.length - 1; lo <= hi;) {
      const mid = (lo + hi) >> 1
      if (steps[mid] <= step + 1e-6) {
        target = mid
        lo = mid + 1
      } else hi = mid - 1
    }
    if (target < cursorIdx.current) {
      osmd.cursor.reset()
      cursorIdx.current = 0
    }
    if (target === cursorIdx.current) return
    while (cursorIdx.current < target && !osmd.cursor.Iterator.EndReached) {
      osmd.cursor.next()
      cursorIdx.current++
    }
    const box = boxRef.current
    const el = osmd.cursor.cursorElement
    // 막대를 끄는 동안은 화면을 따라 움직이지 않는다 (악보가 밀리면 누른 곳이 달라져 막대가 계속 도망간다)
    if (follow && box && el) {
      const r = el.getBoundingClientRect()
      const b = box.getBoundingClientRect()
      const outY = r.top < b.top + 20 || r.bottom > b.bottom - 20
      const outX = r.left < b.left || r.right > b.right - 20 // 확대해서 가로로 넘겨 보는 경우
      if (outY || outX) {
        box.scrollTo({
          top: outY ? box.scrollTop + (r.top - b.top) - 60 : box.scrollTop,
          left: outX ? box.scrollLeft + (r.left - b.left) - 60 : box.scrollLeft,
          behavior: 'smooth',
        })
      }
    }
  }

  /** 확대·축소나 창 크기 변화로 다시 그린 뒤, 재생 중이면 커서를 현재 위치로 복원한다 */
  function refresh(osmd: OpenSheetMusicDisplay) {
    stepsRef.current = draw(osmd, xml, zoomRef.current, fitRef, placesRef)
    cursorIdx.current = 0
    if (playerRef.current && playerRef.current.state !== 'stopped') {
      osmd.cursor.show()
      moveCursor(lastPos.current)
    }
  }

  function showCursor() {
    const osmd = osmdRef.current
    if (!osmd?.cursor) return
    osmd.cursor.reset()
    cursorIdx.current = 0
    osmd.cursor.show()
    // 끌 수 있다는 표시: 손바닥 모양, 테두리, 마우스를 올리면 나오는 설명
    const el = osmd.cursor.cursorElement
    el.style.cursor = 'grab'
    el.style.borderRadius = '4px'
    el.style.boxShadow = '0 0 0 1.5px #bbf7d0, 0 0 6px 1px rgba(22,163,74,0.8)'
    el.title = t.panel.dragTitle
    el.draggable = false // 막대는 그림(<img>)이라 그대로 두면 브라우저가 "그림 끌기"를 시작해 누르기·끌기가 취소된다
    el.style.userSelect = 'none'
    el.style.setProperty('-webkit-user-drag', 'none')
  }

  function hideCursor() {
    const osmd = osmdRef.current
    if (!osmd?.cursor) return
    try {
      osmd.cursor.reset()
      osmd.cursor.hide()
    } catch {
      // 악보가 이미 정리된 경우
    }
    cursorIdx.current = 0
  }

  // 효과 안에서도 항상 최신 함수를 부르기 위한 참조
  const api = useRef({ refresh })
  useEffect(() => {
    api.current = { refresh }
  })

  function togglePlay() {
    const p = playerRef.current
    if (p && p.state === 'playing') void p.pause()
    else if (p && p.state === 'paused') void p.resume()
    else if (p && p.state === 'loading')
      return // 소리를 불러오는 중에는 다시 누를 수 없다
    else startPlayer()
  }

  /** 처음부터(또는 from초부터) 새로 재생한다 */
  function startPlayer(from = 0) {
    setNotice('')
    const next = new ScorePlayer(timeline, {
      onTick: (s) => {
        setPos(s)
        moveCursor(s)
      },
      onFallback: () => setNotice(t.panel.fallback),
      onState: (s) => {
        setPlayState(s)
        if (s === 'stopped') hideCursor()
      },
    })
    playerRef.current = next
    showCursor()
    if (from > 0) moveCursor(from)
    void next.play(speed, timbre, from)
  }

  /** 화면 좌표(누른 곳)에서 가장 가까운 커서 칸의 번호. 악보에서 너무 먼 곳이면 -1 */
  function stepAtPoint(clientX: number, clientY: number): number {
    const host = hostRef.current
    const places = placesRef.current
    if (!host || !places.length) return -1
    const r = host.getBoundingClientRect()
    const x = clientX - r.left
    const y = clientY - r.top
    let best = -1
    let bestScore = Infinity
    let bestDy = 0
    places.forEach((p, i) => {
      const dy = y < p.y ? p.y - y : y > p.y + p.h ? y - (p.y + p.h) : 0
      const score = dy * 1000 + Math.abs(p.x - x) // 같은 줄(세로로 겹치는 곳) 안에서 가장 가까운 칸
      if (score < bestScore) [best, bestScore, bestDy] = [i, score, dy]
    })
    return bestDy > 80 ? -1 : best
  }

  const secondsOfStep = (i: number) => timeline.secondsAtStep(stepsRef.current[i] ?? 0)

  /** 누른 곳이 지금 보이는 재생 커서(초록 막대) 위인가 */
  function onCursorBar(clientX: number, clientY: number): boolean {
    const el = osmdRef.current?.cursor?.cursorElement
    if (!el) return false
    const r = el.getBoundingClientRect()
    return clientX >= r.left - 18 && clientX <= r.right + 18 && clientY >= r.top - 8 && clientY <= r.bottom + 8
  }

  /** 이 칸으로 옮겨 거기서부터 재생한다 (재생 중이면 그 자리에서 이어가고, 멈췄거나 일시정지 중이면 시작한다) */
  function jumpTo(i: number) {
    const sec = secondsOfStep(i)
    const p = playerRef.current
    if (p && (p.state === 'playing' || p.state === 'paused')) {
      p.seek(sec)
      moveCursor(sec)
      if (p.state === 'paused') void p.resume()
    } else if (!p || p.state === 'stopped') startPlayer(sec)
  }

  const [grabbing, setGrabbing] = useState(false)
  useEffect(() => {
    const el = osmdRef.current?.cursor?.cursorElement
    if (el) el.style.cursor = grabbing ? 'grabbing' : 'grab'
  }, [grabbing])
  const dragRef = useRef<{
    onBar: boolean
    x: number
    y: number
    dragging: boolean
    idx: number
    wasPlaying: boolean
    /** 막대를 잡은 곳이 막대 가운데에서 가로로 얼마나 떨어져 있는가 (잡은 그대로 따라가게 한다) */
    grabDx: number
    paused?: Promise<void>
  } | null>(null)

  function onScoreDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || status !== 'ready' || !timeline.notes.length || playState === 'loading') return
    const active = playState === 'playing' || playState === 'paused'
    const onBar = active && onCursorBar(e.clientX, e.clientY)
    const bar = osmdRef.current?.cursor?.cursorElement?.getBoundingClientRect()
    const grabDx = onBar && bar ? e.clientX - (bar.left + bar.width / 2) : 0
    dragRef.current = { onBar, x: e.clientX, y: e.clientY, dragging: false, idx: -1, wasPlaying: false, grabDx }
    if (onBar) e.currentTarget.setPointerCapture(e.pointerId) // 막대를 끌다가 악보 밖으로 나가도 계속 따라간다
  }

  function onScoreMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current
    const p = playerRef.current
    if (!d || !d.onBar || !p) return
    if (!d.dragging && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) {
      d.dragging = true
      setGrabbing(true)
      d.wasPlaying = p.state === 'playing'
      if (d.wasPlaying) d.paused = p.pause() // 끄는 동안은 소리를 멈추고 막대만 따라가게 한다
    }
    if (!d.dragging) return
    const barX = e.clientX - d.grabDx // 막대 가운데가 있어야 할 화면 위치
    const i = stepAtPoint(barX, e.clientY)
    if (i < 0) return
    d.idx = i
    const sec = secondsOfStep(i)
    moveCursor(sec, false) // 가장 가까운 칸으로 옮겨 두고 (놓으면 여기서 재생),
    setPos(sec)
    // 끄는 동안 막대 모양은 칸에 붙지 않고 포인터를 그대로 따라간다 (같은 줄의 처음~끝 칸 사이)
    const host = hostRef.current
    const el = osmdRef.current?.cursor?.cursorElement
    const here = placesRef.current[i]
    if (host && el && here) {
      const line = placesRef.current.filter((q) => Math.abs(q.y - here.y) < 2)
      const lo = Math.min(...line.map((q) => q.x))
      const hi = Math.max(...line.map((q) => q.x))
      // 막대 그림의 실제 가운데와 style 값으로 계산한 가운데는 조금 다를 수 있어, 그 차이를 지금 화면에서 읽어 보정한다
      const hostLeft = host.getBoundingClientRect().left
      const r = el.getBoundingClientRect()
      const width = parseFloat(el.style.width) || r.width
      const bias = r.left + r.width / 2 - hostLeft - ((parseFloat(el.style.left) || 0) + width / 2)
      const x = Math.min(hi, Math.max(lo, barX - hostLeft)) // 화면에 보이는 막대 가운데가 갈 곳
      el.style.left = `${x - bias - width / 2}px`
    }
  }

  function onScoreUp(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current
    dragRef.current = null
    setGrabbing(false)
    if (!d) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    const p = playerRef.current
    if (d.dragging) {
      if (!p) return
      osmdRef.current?.cursor?.update() // 칸에 붙지 않고 따라오던 막대를 가장 가까운 칸에 맞춘다
      void (async () => {
        await d.paused
        if (d.idx >= 0) p.seek(secondsOfStep(d.idx))
        if (d.wasPlaying) await p.resume()
      })()
      return
    }
    // 그냥 누름: 초록 막대를 누르면 일시정지·이어서 재생, 다른 곳을 누르면 그 위치부터 재생
    if (d.onBar) {
      togglePlay()
      return
    }
    const i = stepAtPoint(e.clientX, e.clientY)
    if (i >= 0) jumpTo(i)
  }

  function stopPlay() {
    playerRef.current?.stop()
  }

  // 악보가 바뀌거나 화면에서 사라지면 재생을 멈춘다
  useEffect(() => () => playerRef.current?.stop(), [xml, model])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let cancelled = false
    setStatus('loading')
    const ink = INK[resolved]
    const osmd = new OpenSheetMusicDisplay(host, {
      percussionOneLineCutoff: 0, // 타악기도 항상 5줄 보표
      drawPartAbbreviations: true, // 둘째 줄부터도 악기 줄임말을 붙인다
      autoResize: false, // 창 크기가 바뀔 때의 다시 그리기는 아래에서 직접 한다 (긴 제목 줄바꿈을 다시 적용해야 하므로)
      drawTitle: true,
      autoBeam: true,
      backend: 'svg',
      // 다크모드: 어두운 배경에서 눈이 편하도록 악보를 밝은 색으로 그린다 (PDF 내보내기에는 영향 없음)
      defaultColorMusic: ink,
      defaultColorNotehead: ink,
      defaultColorStem: ink,
      defaultColorRest: ink,
      defaultColorLabel: ink,
      defaultColorTitle: ink,
      cursorsOptions: [CURSOR],
    })
    applyFourPerLine(osmd, xml)
    showAllTupletNumbers(osmd)
    fitRef.current = null
    osmdRef.current = osmd
    let timer: ReturnType<typeof setTimeout> | undefined
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (osmdRef.current === osmd && !cancelled) api.current.refresh(osmd)
      }, 200)
    }
    window.addEventListener('resize', onResize)
    osmd
      .load(xml)
      .then(() => {
        if (cancelled) return
        stepsRef.current = draw(osmd, xml, zoomRef.current, fitRef, placesRef)
        setStatus('ready')
      })
      .catch((e: unknown) => {
        if (cancelled) return
        console.error(e)
        setError(e instanceof Error ? e.message : String(e))
        setStatus('error')
      })
    return () => {
      cancelled = true
      playerRef.current?.stop()
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
      osmdRef.current = null
      try {
        osmd.clear()
      } catch {
        // 이미 정리된 경우
      }
      host.innerHTML = ''
    }
  }, [xml, resolved])

  useEffect(() => {
    zoomRef.current = ZOOMS[zoomIdx]
    const osmd = osmdRef.current
    if (osmd && status === 'ready') {
      api.current.refresh(osmd)
    }
  }, [zoomIdx, status])

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
        <button
          type="button"
          onClick={togglePlay}
          disabled={status !== 'ready' || !timeline.notes.length || playState === 'loading'}
          className="rounded bg-sky-600 px-3 py-1 font-medium text-white hover:bg-sky-700 disabled:opacity-40"
          data-testid="play-toggle"
          data-state={playState}
        >
          {playState === 'loading'
            ? t.panel.loading
            : playState === 'playing'
              ? `⏸ ${t.panel.pause}`
              : playState === 'paused'
                ? `▶ ${t.panel.resume}`
                : `▶ ${t.panel.play}`}
        </button>
        <button
          type="button"
          onClick={stopPlay}
          disabled={playState === 'stopped'}
          className="rounded border border-slate-700 px-3 py-1 disabled:opacity-40"
          data-testid="play-stop"
        >
          ■ {t.panel.stop}
        </button>
        <label className="flex items-center gap-1 text-xs text-slate-400">
          {t.panel.speed}
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            disabled={playState !== 'stopped'}
            className="rounded border border-slate-700 bg-slate-950 px-1.5 py-1 text-sm text-slate-100 disabled:opacity-50"
            data-testid="play-speed"
          >
            {SPEEDS.map((v) => (
              <option key={v} value={v}>
                {v}×
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1 text-xs text-slate-400">
          {t.panel.timbre}
          <select
            value={timbre}
            onChange={(e) => {
              const next = e.target.value as TimbreId
              setTimbre(next)
              saveTimbre(next)
            }}
            disabled={playState !== 'stopped'}
            className="rounded border border-slate-700 bg-slate-950 px-1.5 py-1 text-sm text-slate-100 disabled:opacity-50"
            data-testid="play-timbre"
          >
            {TIMBRE_IDS.map((id) => (
              <option key={id} value={id}>
                {t.panel.timbres[id]}
              </option>
            ))}
          </select>
        </label>
        <span className="tabular-nums text-xs text-slate-400" data-testid="play-time">
          {formatClock(pos)} / {formatClock(timeline.totalSeconds)}
        </span>
        <span className="mx-1 hidden h-5 w-px bg-slate-700 sm:inline-block" aria-hidden="true" />
        <button
          type="button"
          disabled={zoomIdx === 0}
          onClick={() => setZoomIdx((i) => i - 1)}
          className="rounded border border-slate-700 px-2.5 py-1 disabled:opacity-40"
          aria-label={t.panel.zoomOut}
          data-testid="zoom-out"
        >
          −
        </button>
        <span className="w-14 text-center tabular-nums" data-testid="zoom-label">
          {Math.round(ZOOMS[zoomIdx] * 100)}%
        </span>
        <button
          type="button"
          disabled={zoomIdx === ZOOMS.length - 1}
          onClick={() => setZoomIdx((i) => i + 1)}
          className="rounded border border-slate-700 px-2.5 py-1 disabled:opacity-40"
          aria-label={t.panel.zoomIn}
          data-testid="zoom-in"
        >
          +
        </button>
        {status === 'loading' && <span className="text-slate-400">{t.panel.drawing}</span>}
      </div>
      {(playState === 'playing' || playState === 'paused') && (
        <p className="mb-2 text-xs text-emerald-300" data-testid="drag-hint">
          {t.panel.dragHint}
        </p>
      )}
      {notice && (
        <p className="mb-2 text-xs text-amber-300" role="status" data-testid="play-notice">
          {notice}
        </p>
      )}
      {status === 'error' && (
        <p className="rounded-lg bg-rose-950/60 px-3 py-2 text-sm text-rose-200" role="alert" data-testid="view-error">
          {t.errors.viewFailed(error)}
        </p>
      )}
      <div
        ref={boxRef}
        className={`overflow-auto rounded-lg border border-slate-800 bg-slate-900 p-2 ${
          status === 'ready' ? 'cursor-pointer' : ''
        }`}
        style={{ maxHeight: '75vh' }}
        // 악보를 누르면 그 위치부터 재생, 초록 막대를 누르면 일시정지·이어서 재생, 막대를 끌면 위치를 옮긴다
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={onScoreDown}
        onPointerMove={onScoreMove}
        onPointerUp={onScoreUp}
        onPointerCancel={() => {
          dragRef.current = null
          setGrabbing(false)
        }}
        data-testid="score-box"
      >
        <div ref={hostRef} data-testid="score-view" />
      </div>
      <p className="mt-2 text-center text-xs text-slate-400" data-testid="score-rights">
        {t.nonCommercial.notice}
      </p>
    </div>
  )
}
