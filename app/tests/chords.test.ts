import { describe, expect, it } from 'vitest'
import { chordName, estimateChords, harmonyXml, pickChord } from '../src/score/chords'
import type { PartModel } from '../src/score/types'
import type { MeasureSpec } from '../src/midi/quantize'

const weights = (...pcs: number[]) => {
  const w = new Array<number>(12).fill(0)
  for (const p of pcs) w[p] += 4
  return w
}
const SCALE = new Set([0, 2, 4, 5, 7, 9, 11])
const name = (w: number[], bass: number | null = null, fifths = 0) => {
  const c = pickChord(w, bass, SCALE)
  return c ? chordName(c, fifths) : null
}

describe('코드 추정', () => {
  it('3화음과 7화음을 알아본다', () => {
    expect(name(weights(0, 4, 7))).toBe('C')
    expect(name(weights(9, 0, 4))).toBe('Am')
    expect(name(weights(7, 11, 2, 5))).toBe('G7')
    expect(name(weights(0, 4, 7, 11))).toBe('Cmaj7')
    expect(name(weights(2, 5, 9, 0))).toBe('Dm7')
    expect(name(weights(11, 2, 5))).toBe('Bdim')
  })
  it('음이 한 가지뿐이면 코드를 적지 않는다', () => {
    expect(name(weights(0, 0, 0))).toBeNull()
  })
  it('같은 음이면 가장 낮은 음(베이스)이 으뜸음인 쪽을 고른다', () => {
    // C E G A 는 C6 또는 Am7 — 베이스가 A면 Am7
    expect(name(weights(0, 4, 7, 9), 9)).toBe('Am7')
  })
  it('조표가 플랫이면 플랫으로 적는다', () => {
    expect(chordName({ root: 10, kind: 'maj' }, -2)).toBe('B♭')
    expect(chordName({ root: 10, kind: 'maj' }, 2)).toBe('A♯')
  })
  it('MusicXML harmony 요소', () => {
    expect(harmonyXml({ measure: 0, step: 0, root: 1, kind: 'min7' }, 3, 4)).toBe(
      '<harmony placement="above"><root><root-step>C</root-step><root-alter>1</root-alter></root><kind>minor-seventh</kind><offset>4</offset></harmony>',
    )
  })
})

describe('악보 전체 코드', () => {
  const spec = (i: number): MeasureSpec => ({ startStep: i * 16, length: 16, numerator: 4, denominator: 4 })
  const piece = (midis: number[], duration: number) => ({ duration, midis, tieStart: false, tieStop: false })
  const part = (measures: number[][][]): PartModel => ({
    id: 'P1',
    name: 'p',
    instrumentName: 'p',
    channel: 1,
    program: 0,
    staves: [
      {
        clef: 'G',
        layout: measures.map((pieces) => [{ voice: 1, wholeRest: false, pieces: pieces.map((m) => piece(m, 8)) }]),
      },
    ],
  })
  it('2박마다 추정하고 앞과 같은 코드는 다시 적지 않는다', () => {
    const p = part([
      [
        [48, 52, 55],
        [48, 52, 55],
      ], // C, C
      [
        [53, 57, 60],
        [55, 59, 62],
      ], // F, G
    ])
    const marks = estimateChords([p], [spec(0), spec(1)], { fifths: 0, mode: 'major' })
    expect(marks.map((m) => [m.measure, m.step, chordName(m, 0)])).toEqual([
      [0, 0, 'C'],
      [1, 0, 'F'],
      [1, 8, 'G'],
    ])
  })
  it('타악기 파트는 쓰지 않는다', () => {
    const p = { ...part([[[36, 40, 43]]]), percussion: true }
    expect(estimateChords([p], [spec(0)], { fifths: 0, mode: 'major' })).toEqual([])
  })
})
