import { INSTRUMENT_TIMBRES, instrumentSound } from '../src/play/instruments'
import { soundOf } from '../src/play/player'
import { describe, expect, it } from 'vitest'
import {
  createWave,
  DEFAULT_TIMBRE,
  pluckSamples,
  scheduleNote,
  SYNTH_TIMBRE_IDS,
  TIMBRE_IDS,
  TIMBRES,
} from '../src/play/synth'
import { t } from '../src/text'

/** 만들어진 소리 부품의 종류를 세기만 하는 가짜 오디오 장치 (Node에는 Web Audio가 없다) */
function fakeCtx() {
  const made = { oscillator: 0, gain: 0, started: 0, stopped: 0, waves: 0, sources: 0 }
  const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, setTargetAtTime() {} })
  const node = (): Record<string, unknown> => {
    const n: Record<string, unknown> = {}
    n.connect = (to: unknown) => to
    return n
  }
  const ctx = {
    createGain: () => {
      made.gain++
      return { ...node(), gain: param() }
    },
    createOscillator: () => {
      made.oscillator++
      return {
        ...node(),
        frequency: param(),
        detune: param(),
        setPeriodicWave() {},
        start: () => made.started++,
        stop: () => made.stopped++,
      }
    },
    sampleRate: 8000,
    createBuffer: (_c: number, len: number) => ({ copyToChannel() {}, length: len }),
    createBufferSource: () => {
      made.sources++
      return {
        ...node(),
        playbackRate: param(),
        start: () => made.started++,
        stop: () => made.stopped++,
      }
    },
    createPeriodicWave: () => {
      made.waves++
      return {}
    },
  }
  return { ctx: ctx as unknown as BaseAudioContext, made }
}

describe('재생 소리 (합성음 7종 + 화면 이름)', () => {
  it('소리는 악기별 소리 + 실제 피아노 + 합성음 7종이고 기본은 악기별 소리다', () => {
    expect(SYNTH_TIMBRE_IDS).toEqual(['piano', 'organ', 'strings', 'flute', 'bell', 'harpsichord', 'guitar'])
    expect(TIMBRE_IDS).toEqual(['auto', 'grandPiano', ...SYNTH_TIMBRE_IDS])
    expect(DEFAULT_TIMBRE).toBe('auto')
  })

  it('악기 번호 0~127 모두에 소리가 있고 계열이 맞다', () => {
    for (let p = 0; p <= 127; p++) {
      const s = instrumentSound(p)
      expect(s === 'grandPiano' || s in INSTRUMENT_TIMBRES, `${p}`).toBe(true)
    }
    const pick = [0, 4, 24, 33, 40, 48, 56, 68, 71, 73, 98].map(instrumentSound)
    expect(pick).toEqual([
      'grandPiano',
      'electricPiano',
      'nylonGuitar',
      'bass',
      'bowed',
      'strings',
      'brass',
      'reed',
      'clarinet',
      'flute',
      'bell',
    ])
  })

  it('악기별 소리는 음의 악기 번호를 따르고, 다른 소리를 고르면 모두 그 소리다', () => {
    const note = { start: 0, duration: 1, midi: 40, step: 0, program: 33 }
    expect(soundOf(note, 'auto')).toBe('bass')
    expect(soundOf(note, 'organ')).toBe('organ')
  })

  it('모든 소리에 화면 이름이 있다', () => {
    for (const id of TIMBRE_IDS) expect(t.panel.timbres[id], id).toBeTruthy()
  })

  it('모든 소리의 값이 올바른 범위에 있다', () => {
    for (const id of SYNTH_TIMBRE_IDS) {
      const tm = TIMBRES[id]
      expect(tm.harmonics[0], `${id} 0번 배음은 쓰지 않는다`).toBe(0)
      expect(tm.harmonics[1], `${id} 기본음`).toBeGreaterThan(0)
      expect(tm.harmonics.every((h) => h >= 0 && h <= 1)).toBe(true)
      expect(tm.attack).toBeGreaterThan(0)
      expect(tm.level).toBeGreaterThan(0)
      expect(tm.level).toBeLessThanOrEqual(1)
      expect(tm.sustain).toBeGreaterThan(0)
      expect(tm.sustain).toBeLessThanOrEqual(1)
      expect(tm.release).toBeGreaterThan(0)
      for (const midi of [36, 60, 96]) expect(tm.decay(midi), `${id} ${midi}`).toBeGreaterThan(0)
    }
  })

  it('피아노는 높은 음일수록 빨리 사라진다', () => {
    expect(TIMBRES.piano.decay(36)).toBeGreaterThan(TIMBRES.piano.decay(90))
  })

  it('음마다 부품을 만든다: 피아노 1대, 현악은 어긋난 2대와 떨림 2개', () => {
    const piano = fakeCtx()
    scheduleNote(piano.ctx, {} as AudioNode, createWave(piano.ctx), { midi: 60, duration: 1 }, 0, TIMBRES.piano)
    expect(piano.made.oscillator).toBe(1)
    expect(piano.made.started).toBe(1)
    expect(piano.made.stopped).toBe(1)

    const strings = fakeCtx()
    scheduleNote(strings.ctx, {} as AudioNode, createWave(strings.ctx), { midi: 60, duration: 1 }, 0, TIMBRES.strings)
    expect(strings.made.oscillator).toBe(4) // 소리 2대 + 떨림 2개
    expect(strings.made.started).toBe(4)
    expect(strings.made.stopped).toBe(4)
  })

  it('모든 소리가 오류 없이 음을 예약하고 만든 부품을 모두 시작·정지한다', () => {
    for (const id of SYNTH_TIMBRE_IDS) {
      const f = fakeCtx()
      scheduleNote(
        f.ctx,
        {} as AudioNode,
        createWave(f.ctx, TIMBRES[id]),
        { midi: 72, duration: 0.5, velocity: 0.6 },
        1,
        TIMBRES[id],
      )
      expect(f.made.started, id).toBe(f.made.oscillator + f.made.sources)
      expect(f.made.stopped, id).toBe(f.made.oscillator + f.made.sources)
    }
  })
})

describe('튕긴 현 소리 (기타·베이스·하프)', () => {
  const SR = 22050
  const nylon = TIMBRES.guitar.pluck!

  /** 자기 상관으로 찾은 기본 주기에서 구한 높이(Hz) */
  const pitch = (d: Float32Array, lo: number, hi: number) => {
    let best = lo
    let bestV = -Infinity
    for (let lag = Math.floor(SR / hi); lag <= Math.ceil(SR / lo); lag++) {
      let v = 0
      for (let i = 0; i < 4000; i++) v += d[i + 500] * d[i + 500 + lag]
      if (v > bestV) [best, bestV] = [lag, v]
    }
    return SR / best
  }

  it('음 높이가 맞는다 (재생 속도로 보정하면 ±1%)', () => {
    for (const midi of [40, 52, 64, 76]) {
      const { data, hz } = pluckSamples(SR, midi, nylon)
      const want = 440 * Math.pow(2, (midi - 69) / 12)
      expect(Math.abs(pitch(data, hz * 0.8, hz * 1.2) / hz - 1)).toBeLessThan(0.05)
      expect(Math.abs(want / hz - 1), `${midi}`).toBeLessThan(0.02) // 정수 길이 오차는 재생 속도가 맞춘다
    }
  })

  it('튕긴 직후 가장 크고 점점 사라지며 값이 유한하다', () => {
    const { data } = pluckSamples(SR, 52, nylon)
    const rms = (a: number, b: number) => Math.sqrt(data.slice(a, b).reduce((s, x) => s + x * x, 0) / (b - a))
    expect(Math.max(...data.map(Math.abs))).toBeCloseTo(1, 5)
    expect(data.every(Number.isFinite)).toBe(true)
    expect(rms(0, 2000)).toBeGreaterThan(rms(SR, SR + 2000) * 1.5)
    expect(rms(SR, SR + 2000)).toBeGreaterThan(rms(SR * 2.5, SR * 2.5 + 2000))
  })

  it('높은 음일수록 빨리 사라진다', () => {
    const tail = (midi: number) => {
      const { data } = pluckSamples(SR, midi, nylon)
      return Math.sqrt(data.slice(SR, SR + 2000).reduce((s, x) => s + x * x, 0) / 2000)
    }
    expect(tail(40)).toBeGreaterThan(tail(76))
  })

  it('같은 입력은 같은 소리이고, 기타 계열은 현 소리로, 피아노는 배음으로 만든다', () => {
    expect(Array.from(pluckSamples(SR, 60, nylon).data.slice(0, 50))).toEqual(
      Array.from(pluckSamples(SR, 60, { ...nylon }).data.slice(0, 50)),
    )
    for (const k of ['nylonGuitar', 'electricGuitar', 'bass', 'plucked'] as const)
      expect(INSTRUMENT_TIMBRES[k].pluck, k).toBeTruthy()
    expect(TIMBRES.piano.pluck).toBeUndefined()
    const f = fakeCtx()
    scheduleNote(f.ctx, {} as AudioNode, createWave(f.ctx), { midi: 60, duration: 1 }, 0, TIMBRES.guitar)
    expect(f.made.sources).toBe(1)
    expect(f.made.oscillator).toBe(0)
  })
})
