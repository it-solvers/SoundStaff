/**
 * 코드(화음 이름) 추정: 악보에 적힌 음에서 마디(또는 2박)마다 어울리는 코드를 고른다.
 * 타악기는 제외하고 모든 음높이 파트의 음을 합친다. 정답이 하나가 아닌 추정이므로 참고용이다.
 */
import { beatSteps, type MeasureSpec } from '../midi/quantize'
import type { PartModel } from './types'

export type ChordKind = 'maj' | 'min' | 'dom7' | 'maj7' | 'min7' | 'dim' | 'sus4' | 'm7b5'

export interface ChordMark {
  /** 마디 번호(0부터) */
  measure: number
  /** 마디 안 위치 (16분음표 칸) */
  step: number
  /** 으뜸음의 음이름 번호 (0=C … 11=B) */
  root: number
  kind: ChordKind
}

/** 코드 종류: 음이름 번호(으뜸음 기준), 이름 뒤에 붙는 기호, MusicXML kind 값 */
const KINDS: Record<ChordKind, { tones: number[]; symbol: string; xml: string }> = {
  maj: { tones: [0, 4, 7], symbol: '', xml: 'major' },
  min: { tones: [0, 3, 7], symbol: 'm', xml: 'minor' },
  dom7: { tones: [0, 4, 7, 10], symbol: '7', xml: 'dominant' },
  maj7: { tones: [0, 4, 7, 11], symbol: 'maj7', xml: 'major-seventh' },
  min7: { tones: [0, 3, 7, 10], symbol: 'm7', xml: 'minor-seventh' },
  dim: { tones: [0, 3, 6], symbol: 'dim', xml: 'diminished' },
  sus4: { tones: [0, 5, 7], symbol: 'sus4', xml: 'suspended-fourth' },
  m7b5: { tones: [0, 3, 6, 10], symbol: 'm7♭5', xml: 'half-diminished' },
}

const SHARP_ROOTS: [string, number][] = [
  ['C', 0],
  ['C', 1],
  ['D', 0],
  ['D', 1],
  ['E', 0],
  ['F', 0],
  ['F', 1],
  ['G', 0],
  ['G', 1],
  ['A', 0],
  ['A', 1],
  ['B', 0],
]
const FLAT_ROOTS: [string, number][] = [
  ['C', 0],
  ['D', -1],
  ['D', 0],
  ['E', -1],
  ['E', 0],
  ['F', 0],
  ['G', -1],
  ['G', 0],
  ['A', -1],
  ['A', 0],
  ['B', -1],
  ['B', 0],
]

const rootOf = (root: number, fifths: number) => (fifths < 0 ? FLAT_ROOTS : SHARP_ROOTS)[root]

/** 화면·시험용 이름 (예: C, F♯m7) */
export function chordName(c: Pick<ChordMark, 'root' | 'kind'>, fifths: number): string {
  const [step, alter] = rootOf(c.root, fifths)
  return `${step}${alter > 0 ? '♯' : alter < 0 ? '♭' : ''}${KINDS[c.kind].symbol}`
}

/** MusicXML <harmony> 요소. offset은 현재 위치에서 떨어진 거리(divisions) */
export function harmonyXml(c: ChordMark, fifths: number, offset = 0): string {
  const [step, alter] = rootOf(c.root, fifths)
  return (
    `<harmony placement="above"><root><root-step>${step}</root-step>${alter ? `<root-alter>${alter}</root-alter>` : ''}</root>` +
    `<kind>${KINDS[c.kind].xml}</kind>${offset ? `<offset>${offset}</offset>` : ''}</harmony>`
  )
}

/** 으뜸음이 조성의 음계음이면 조금 가산 */
const MAJOR_SCALE = new Set([0, 2, 4, 5, 7, 9, 11])
const tonicOf = (fifths: number, mode: 'major' | 'minor') => {
  const major = (((fifths * 7) % 12) + 12) % 12
  return mode === 'major' ? major : (major + 9) % 12
}

interface Sounding {
  pos: number
  end: number
  midi: number
}

/** 높은 음은 멜로디일 가능성이 커서 코드 판단에 덜 반영한다 (경과음·장식음이 7화음으로 읽히는 것을 줄임) */
const registerWeight = (midi: number) => (midi < 60 ? 1 : midi < 72 ? 0.8 : 0.55)

/** 구간 하나의 음(길이 가중치)으로 가장 어울리는 코드를 고른다. 없으면 null */
export function pickChord(
  weights: number[],
  bass: number | null,
  scale: Set<number>,
): { root: number; kind: ChordKind } | null {
  const total = weights.reduce((a, b) => a + b, 0)
  if (weights.filter((w) => w > total * 0.05).length < 2) return null
  let best: { root: number; kind: ChordKind; score: number } | null = null
  for (let root = 0; root < 12; root++) {
    for (const kind of Object.keys(KINDS) as ChordKind[]) {
      const tones = KINDS[kind].tones.map((x) => (root + x) % 12)
      const set = new Set(tones)
      let inside = 0
      for (let pc = 0; pc < 12; pc++) if (set.has(pc)) inside += weights[pc]
      const outside = total - inside
      // 으뜸음과 3음(또는 4음)·5음이 없으면 감점. 7음은 있어야만 7화음으로 인정한다
      const missing = tones.slice(0, 3).filter((pc) => weights[pc] <= total * 0.03).length
      const seventh = tones.length === 4 ? weights[tones[3]] : 1
      if (tones.length === 4 && seventh <= total * 0.12) continue
      if (weights[tones[0]] <= 0) continue
      let score = inside / total - 0.7 * (outside / total) - 0.12 * missing - (tones.length === 4 ? 0.06 : 0)
      if (bass === root) score += 0.15
      if (scale.has(root)) score += 0.04
      if (!best || score > best.score) best = { root, kind, score }
    }
  }
  return best && best.score >= 0.45 ? { root: best.root, kind: best.kind } : null
}

/**
 * 악보 전체의 코드 표시를 만든다. 4박 이상 마디는 2박씩, 그보다 짧은 마디는 마디마다 한 번 추정하고
 * 바로 앞에 적은 코드와 같으면 다시 적지 않는다.
 */
export function estimateChords(
  parts: PartModel[],
  grid: MeasureSpec[],
  key: { fifths: number; mode: 'major' | 'minor' },
): ChordMark[] {
  const tonic = tonicOf(key.fifths, key.mode)
  const scale = new Set([...MAJOR_SCALE].map((x) => (tonic + (key.mode === 'major' ? x : x - 9 + 12)) % 12))
  // 마디별로 울리는 음을 모은다 (마디 안 위치 기준)
  const byMeasure: Sounding[][] = grid.map(() => [])
  for (const part of parts) {
    if (part.percussion) continue
    for (const staff of part.staves) {
      staff.layout.forEach((voices, mi) => {
        for (const v of voices) {
          let pos = 0
          for (const p of v.pieces) {
            for (const midi of p.midis) byMeasure[mi]?.push({ pos, end: pos + p.duration, midi })
            pos += p.duration
          }
        }
      })
    }
  }
  const marks: ChordMark[] = []
  let last: string | null = null
  grid.forEach((spec, mi) => {
    const beat = beatSteps(spec.numerator, spec.denominator)
    const seg = spec.length / beat >= 4 ? beat * 2 : spec.length
    for (let s = 0; s < spec.length; s += seg) {
      const e = Math.min(s + seg, spec.length)
      const weights = new Array<number>(12).fill(0)
      let lowest: Sounding | null = null
      for (const n of byMeasure[mi]) {
        const overlap = Math.min(n.end, e) - Math.max(n.pos, s)
        if (overlap <= 0) continue
        weights[n.midi % 12] += overlap * registerWeight(n.midi)
        if (overlap >= (e - s) / 4 && (!lowest || n.midi < lowest.midi)) lowest = n
      }
      const c = pickChord(weights, lowest ? lowest.midi % 12 : null, scale)
      if (!c) continue
      const id = `${c.root}:${c.kind}`
      if (id === last) continue
      last = id
      marks.push({ measure: mi, step: s, ...c })
    }
  })
  return marks
}
