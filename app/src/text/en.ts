import type { Messages } from './ko'

/** "1 note", "2 notes" */
const count = (n: number, word: string) => `${n} ${n === 1 ? word : word === 'staff' ? 'staves' : `${word}s`}`

/** 화면에 보이는 모든 문구 (영어). 모양은 ko.ts와 같아야 한다 (다르면 타입 검사에서 걸린다). */
export const en: Messages = {
  appName: 'SoundStaff',
  language: { label: '한국어', lang: 'ko', href: '../' },
  tagline: 'Turn MIDI or audio files into sheet music. Your files never leave your computer.',
  fitGuide: {
    heading: 'How well does audio work?',
    items: [
      {
        label: 'Usable',
        text: 'A single melody line on one instrument or voice (for a song with accompaniment, turn on [Songs: use the separated voice only])',
      },
      { label: 'Difficult', text: 'Performances with several notes at once, such as two-hand piano' },
      { label: 'Very difficult', text: 'Choir, band, orchestra and other mixed sound' },
      { label: 'Not possible', text: 'Part scores split by instrument or voice part' },
    ],
    note: 'A score from audio is a draft with wrong or missing notes to correct. For an accurate score or part scores, use a MIDI file.',
  },
  taglineMidiOnly: 'Turn MIDI files into sheet music. Your files never leave your device.',

  /** 만든 악보의 화면 아래·PDF 아래에 적는 문구 */
  nonCommercial: {
    notice: 'Do not use scores made with this app for commercial purposes, such as selling or paid distribution.',
  },

  notices: [
    'Results are converted automatically and may be inaccurate. Please correct them in a notation editor.',
    'Only use files you have the right to use. Songs made on a free plan may be limited to non-commercial use.',
    'Do not use scores made with this app for commercial purposes, such as selling or paid distribution.',
    'Files are not sent to any server. They are processed only on this device.',
  ],

  guide: {
    title: 'How to use',
    steps: [
      {
        title: 'Add MIDI or audio',
        desc: 'Drop files or press [Choose files] and the score is made. Audio (mp3, wav, etc.) works on a computer only.',
      },
      {
        title: 'Refine the score (optional)',
        desc: 'Change the output unit, instrument order, sound or removal, title, tempo, time or key, and the score is rebuilt right away.',
      },
      { title: 'Check and save', desc: 'Play the score, zoom in or out, and save it as PDF, MusicXML or piano MIDI.' },
      {
        title: 'Edit in a notation program (optional)',
        desc: 'Open the MusicXML on a computer in a notation program such as MuseScore (free) or Finale and edit it.',
      },
    ],
    short: ['Add', 'Refine', 'Save', 'Edit'],
    barLabel: (title: string, desc: string) => `${title}: ${desc}`,
    footer:
      'Phones and tablets can only convert MIDI; please analyze audio on a computer. To edit a score, move files saved on a phone to a computer and open them in a notation program.',
  },

  upload: {
    drop: 'Drop MIDI or audio files here, or choose them with the button below',
    dropMidiOnly: 'Drop MIDI files here, or choose them with the button below',
    hint: 'You can add several files at once (MIDI: .mid, .midi up to 5MB each / audio: up to 50MB, 10 minutes)',
    hintMidiOnly: 'You can add several files at once (.mid, .midi · up to 5MB each)',
    button: 'Choose files',
    reading: 'Reading MIDI files…',
  },

  theme: {
    label: 'Color theme',
    auto: 'Auto',
    light: 'Light',
    dark: 'Dark',
  },

  audio: {
    heading: 'Audio analysis',
    pcOnly: 'Computer only',
    button: 'Choose audio files',
    hint: '.mp3, .wav, .m4a, .ogg, .flac · up to 50MB, 10 minutes · use when you have no MIDI',
    warning: 'Only the main melody was written from the audio. Add chords and accompaniment in your own arrangement.',
    warningFull:
      'The notes heard in the audio were written to the score. Instruments are not told apart, so they are split into a high and a low staff at middle C.',
    warningGeneric:
      'Notes are found from sound alone, so songs with mixed instruments have many wrong notes and instruments are not told apart. Treat audio results as a draft and use MIDI when you can.',
    warningMore: 'Automatic analysis can contain errors. Use MIDI when you can.',
    vocalHint: 'An isolated vocal file (vocal stem) gives much better results.',
    vocals: {
      label: 'Songs: use the separated voice only',
      desc: 'Turn on before choosing a file. The vocal melody comes through much better. About 30MB is downloaded the first time, and it needs more time and memory (about 1GB). It cannot split choir parts. Leave off for instrumental music.',
      used: 'The score was made from the separated voice ([Melody only]). The tempo was read from the original.',
      notFound: 'Hardly any voice was heard, so this was treated as instrumental and the original audio was used.',
    },
    edit: {
      label: 'Easy to edit (for notation programs)',
      desc: 'Joins repeated notes into one and keeps each staff to a single voice (chords). Very short and overlapping notes may be dropped, but the score is much easier to fix in a notation program. Turn off to keep as many notes as possible.',
    },
    emphasis: {
      label: 'Highlight main notes',
      desc: 'Loud, long notes are drawn in black and quiet, short ones in gray. No notes are removed. (Visible in the preview and PDF; other notation programs may not show the color.)',
    },
    merge: {
      label: 'Join repeated notes',
      desc: 'Writes consecutive notes of the same pitch as one long note so the score is not chopped up. Turn off to keep the notes as the AI split them, so repeated notes show separately.',
    },
    simplify: {
      label: 'Simplify for reading',
      desc: 'Thins out overlapping notes and more than 4 notes at once to make a simpler score. Some notes are dropped. Turn off to keep more notes in a denser score; weak notes that do not fit on the two hand staves are still removed.',
    },
    mode: {
      legend: 'Score style',
      full: {
        label: 'As heard',
        desc: 'Writes the notes that are heard, split into high and low staves, with simultaneous notes grouped as chords.',
      },
      melody: {
        label: 'Melody only',
        desc: 'Writes only the most prominent melody line. Depending on the song, wrong notes may be picked.',
      },
    },
    phone: 'Please analyze audio on a computer.',
    separateNote: 'Audio results always get one score per file, whatever the output unit is.',
    trackName: 'Melody',
    trackRight: 'Right hand (high)',
    trackLeft: 'Left hand (low)',
    trackSingle: 'Piano',
    estimated: 'estimated',
    stages: {
      decode: 'Reading the audio',
      resample: 'Preparing for analysis',
      separate: 'Separating the voice',
      ai: 'AI is finding notes',
      finish: 'Cleaning up notes',
    },
    cancel: 'Cancel',
    analyzing: (name: string) => `Analyzing: ${name}`,
    cancelled: 'Analysis canceled.',
    summary: (found: number, all: number, melody: number, backend: string, sec: number) =>
      `The AI found ${count(found, 'note')}; ${all} remained after filtering and were written to the score. (Melody only: ${melody}) (${backend}, ${sec}s)`,
    refined: (added: number, removed: number) =>
      `A second look at the sound frequencies added ${count(added, 'note')} the AI missed and removed ${removed} without support. Added notes are given low loudness, so they usually appear gray (less prominent).`,
    guessed: 'Tempo, time signature and key are estimates. Correct them in [Score settings] if needed.',
  },

  files: {
    heading: (n: number) => `File details (${count(n, 'file')})`,
    clearAll: 'Clear all',
    failedHeading: 'Files that could not be read',
    tempo: 'Tempo',
    timeSignature: 'Time',
    key: 'Key',
    notInFile: 'not in file',
    noKey: 'No information',
    changes: (n: number) => ` (${count(n, 'change')})`,
    columns: {
      track: 'Track name',
      instrument: 'Instrument',
      channel: 'Channel',
      notes: 'Notes',
      range: 'Range',
      kind: 'Type',
    },
    unnamed: '(unnamed)',
    drumInstrument: 'Drums/percussion',
    drum: 'Drums',
    drumSet: 'Drum Set',
    percussion: 'Percussion',
    trackNumber: (n: number) => `Track ${n}`,
    andMore: (first: string, n: number) => `${first} and ${n} more`,
    kind: { drum: 'Percussion', empty: 'No notes', pitched: 'Pitched' },
    meta: (size: string, dur: string, ppq: number) => `${size} · length ${dur} · resolution ${ppq} PPQ`,
    metaAudio: (size: string, dur: string) => `Audio · ${size} · length ${dur}`,
  },

  keys: {
    name: (tonic: string, minor: boolean) => `${tonic} ${minor ? 'minor' : 'major'}`,
    noSignature: 'no key signature',
    noAccidentals: 'no ♯♭',
    flats: (n: number) => `${n}♭`,
    sharps: (n: number) => `${n}♯`,
  },

  options: {
    unitLegend: 'Output unit',
    unit: {
      merged: { label: 'One combined score', desc: 'Puts all added files together as one piece in a single score.' },
      separate: { label: 'One score per file', desc: 'Makes a separate score, PDF and MusicXML for each file.' },
    },
  },

  trackOrder: {
    heading: 'Instruments',
    hint: 'Check several to change them at once · Order: drag or use ▲▼ · Speaker: mutes during playback only (stays in the score) · ✕: removes from the score. The score is rebuilt after changes.',
    hintFixed:
      'This is a piano grand staff with the right hand (high) on top and the left hand (low) below, so the order is fixed. Speaker: mutes during playback only (stays in the score) · ✕: removes from the score.',
    up: 'Move up',
    down: 'Move down',
    mute: 'Mute (playback only; stays in the score)',
    unmute: 'Unmute',
    mutedBadge: 'Muted',
    remove: 'Remove from score',
    keepOne: 'Keep at least one instrument',
    removedHeading: 'Removed instruments',
    restore: 'Restore',
    restoreAll: 'Restore all',
    select: 'Select',
    selectAll: 'Select all',
    selected: (n: number) => `${n} selected`,
    muteSelected: 'Mute',
    unmuteSelected: 'Unmute',
    removeSelected: 'Remove from score',
    reset: 'Reset',
    handle: 'Drag to move',
    track: 'Track',
    notes: (n: number) => count(n, 'note'),
  },

  settings: {
    heading: 'Score settings',
    fromFile: (v: string) => `From MIDI: ${v}`,
    estimatedValue: (v: string) => `Estimated: ${v}`,
    title: 'Title',
    composer: 'Composer',
    tempo: 'Tempo (BPM)',
    tidy: {
      label: 'Simplify for reading',
      desc: 'Writes each staff as a single voice and shortens overlapping notes to where the next note starts. Separate percussion tracks are combined into drum set and hand percussion staves. No notes are removed, but long ringing notes are written shorter and played that way. Turn off to keep the original lengths.',
    },
    chords: {
      label: 'Show chord names',
      desc: 'Writes chord names such as C or Am7 above the top staff. They are estimated from the notes of all pitched instruments for every two beats (every measure in short measures), so treat them as a guide. Notes from audio analysis are less accurate, so the chords may be off.',
    },
    timeSignature: 'Time signature',
    beatsTop: 'Time signature, top number',
    beatsBottom: 'Time signature, bottom number',
    key: 'Key',
    keyMajor: 'major',
    keyMinor: 'minor',
    reset: 'Reset to MIDI values',
    resetEstimated: 'Reset to estimates',
    invalidTempo: 'Enter a tempo between 20 and 400.',
    tempoOctaveHint:
      'With audio, the tempo is sometimes detected at half or double speed. Try these if the notes look too dense or too sparse.',
    tempoChanges: (n: number) =>
      `The tempo changes in ${n} ${n === 1 ? 'place' : 'places'}. If the song keeps a steady tempo, fix it to one value. Use [Reset to estimates] to undo.`,
    tempoFix: (bpm: number) => `Use one tempo (${bpm} BPM)`,
    tempoHalf: (bpm: number) => `Half (${bpm} BPM)`,
    tempoDouble: (bpm: number) => `Double (${bpm} BPM)`,
    invalidBeats: 'Enter a whole number between 1 and 32 for the top number.',
    changedHint: 'The score is rebuilt as soon as you change a value.',
  },

  result: {
    rebuilding: 'Rebuilding the score… long pieces take a few seconds.',
    warningsSummary: (n: number) => `${count(n, 'message')} (click to expand)`,
    done: (measures: number, parts: string) => `Score ready · ${count(measures, 'measure')} · ${parts}`,
    partsSummary: (list: string, n: number) => `${count(n, 'part')} (${list})`,
    partItem: (name: string, notes: number) => `${name}: ${count(notes, 'note')}`,
    error: (msg: string) => `Could not make the score: ${msg}`,
  },

  warnings: {
    notesMerged: (n: number, total: number) =>
      `Repeated notes of the same pitch were joined to the note before (${n} of ${total} found by the AI). The sounding time is unchanged.`,
    chordsDeduped: (n: number, total: number) =>
      `Notes of the same pitch overlapping in the same slot were written once (${n} of ${total}). Nothing is missing from the written pitches.`,
    chordsTrimmed: (n: number, total: number) =>
      `Simplifying removed ${n} of ${total} notes: duplicates in the same slot, notes beyond 4 at once, and gray notes with no free voice.`,
    voicesDropped: (n: number, total: number) =>
      `Notes overlapping more than two hand staves can hold were removed, weakest first (${n} of ${total}).`,
    offGrid: (pct: number) =>
      `${pct}% of notes are far off the 16th-note grid. Unsupported rhythms such as quintuplets or 16th-note triplets are moved to a nearby position, so they may differ.`,
    unsupportedTimeSignature:
      'An unsupported time signature (bottom number other than 1, 2, 4, 8 or 16) was treated as 4/4. You can change it in [Score settings].',
    snappedTempo: (n: number) =>
      `Tempo changes inside a measure were moved to the nearest measure start (${count(n, 'change')}).`,
    drumsCombined: (tracks: number, staves: number) =>
      `${count(tracks, 'percussion track')} combined into ${count(staves, 'staff')} (drum set and hand percussion). Turn off [Simplify for reading] to keep one staff per track.`,
    drumRolls: (n: number) => `Very fast repeated percussion hits were written as rolls (slashes): ${n}.`,
    drumHands: (n: number) =>
      `Drum set hits that two hands cannot play at once were removed, hi-hat and ride first (${count(n, 'hit')}). Turn off [Simplify for reading] to keep them all.`,
    unknownDrums: (n: number) =>
      `Notes with unknown percussion numbers were left out of the score (${count(n, 'note')}).`,
    voicesMerged: (max: number, n: number) =>
      `More than ${max} voices sounded at once, so some notes were merged into chords (${count(n, 'note')}).`,
    voicesTrimmed: (max: number, n: number) =>
      `More than ${max} voices sounded at once, so some notes were shortened (${count(n, 'note')}).`,
    hand: (hand: string, msg: string) => `${hand}: ${msg}`,
    track: (name: string, msg: string) => `${name}: ${msg}`,
    merge: {
      tempo: (file: string, a: string, b: string) =>
        `The tempo of ${file} (${a}) differs from the first file (${b}); the first file is used.`,
      timeSignature: (file: string, a: string, b: string) =>
        `The time signature of ${file} (${a}) differs from the first file (${b}); the first file is used. You can change it in [Score settings].`,
      key: (file: string, a: string, b: string) =>
        `The key of ${file} (${a}) differs from the first file (${b}); the first file is used.`,
    },
  },

  panel: {
    heading: 'Score preview',
    pdf: 'Download PDF',
    pdfBusy: 'Making PDF…',
    musicXml: 'Download MusicXML',
    pianoMidi: 'Download piano MIDI',
    pianoMidiHint: 'A MIDI file with every pitched instrument set to piano (percussion excluded).',
    zip: 'Make ZIP of everything',
    zipReady: (name: string) => `Save ZIP (${name})`,
    zipName: (app: string) => `${app} scores.zip`,
    pianoMidiName: (base: string) => `${base} piano.mid`,
    partsZip: (n: number) => `Make ZIP of parts (${n} instruments)`,
    partsZipName: (base: string) => `${base} parts.zip`,
    partsHint: 'Parts: a separate PDF and MusicXML for each instrument, using the PDF settings above.',
    zipHint: 'All files are ready. Click the link below to save them.',
    zipBusy: (done: number, total: number) => `Making ZIP… (${done}/${total})`,
    play: 'Play',
    pause: 'Pause',
    resume: 'Resume',
    stop: 'Stop',
    speed: 'Speed',
    timbre: 'Sound',
    timbres: {
      auto: 'By instrument',
      grandPiano: 'Real piano',
      piano: 'Synth piano',
      organ: 'Organ',
      strings: 'Strings',
      flute: 'Flute',
      bell: 'Bell',
      harpsichord: 'Harpsichord',
      guitar: 'Guitar',
    },
    playHint:
      'Plays the notes in the score with the chosen sound, at the written tempo. [By instrument] chooses a sound for each instrument family from the MIDI instrument number. Apart from the recorded piano, sounds are computer-generated and differ from real instruments. Percussion always uses computer-generated drum sounds, whatever sound you choose.',
    loading: 'Loading piano sounds…',
    dragHint:
      'Drag the green bar to move the playback position. Click elsewhere on the score to play from there, or click the bar to pause and resume.',
    dragTitle: 'Drag to move the playback position',
    fallback: 'Could not load the real piano sound, so the synth piano is used.',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    drawing: 'Drawing the score…',
    pdfSettings: 'PDF settings',
    orientation: 'Paper',
    portrait: 'A4 portrait',
    landscape: 'A4 landscape',
    size: 'Score size',
    layout: 'Measures',
    layouts: { four: '4 per line', auto: 'Automatic (as many as fit)' },
    sizes: { small: 'Small', normal: 'Normal', large: 'Large' },
    editorHelp:
      'Open MusicXML (a standard score exchange format) in a notation program such as MuseScore (free) or Finale with File → Open (or Import). Move files saved on a phone to a computer first. Results are converted automatically, so check and correct them. Each program may display the score a little differently.',
  },

  changelog: { title: 'Change log' },

  footer: {
    copyright: '© 2026 아이티해결단 (it-solvers)',
    license: 'MIT License',
    credit:
      'Piano sound: Salamander Grand Piano (Alexander Holm, CC BY 3.0) · Voice separation: Open-Unmix UMX-HQ (Inria, MIT license)',
  },

  errors: {
    unreadable: 'Could not read the file. Please try another one.',
    unsupportedFormat: 'Supported formats: mid, midi, mp3, wav, m4a, ogg, flac',
    separationFailed:
      'Voice separation failed. Turn off [use the separated voice only] and try again, or use a shorter file.',
    analysisFailed: 'Audio analysis failed. Try a shorter file or use a computer.',
    audioTooBig: (mb: string, maxMb: number) => `The audio file is too large (${mb}MB). The limit is ${maxMb}MB.`,
    audioTooLong: (maxMin: number) => `The audio is too long. The limit is ${maxMin} minutes.`,
    noMemory: 'The browser may run out of memory. Try a shorter file or use a computer.',
    phoneAudio: 'Please analyze audio on a computer.',
    silent: 'The audio is silent or too quiet to analyze.',
    noDetected:
      'No notes were found. Check that the audio is not too quiet or just noise, and try a vocal file or MIDI.',
    empty: 'The file is empty.',
    tooBig: (mb: string, maxMb: number) => `The file is too large (${mb}MB). The limit is ${maxMb}MB.`,
    noNotes: 'The file has no notes.',
    allRemoved: 'No instruments are left for the score. Keep at least one.',
    structure: (detail: string) => `The score failed its structure check: ${detail}`,
    validation: {
      staff: (part: string, n: number) => `${part} staff ${n}`,
      length: (where: string, measure: number, voice: number, sum: number, len: number) =>
        `${where}: measure ${measure}, voice ${voice} length ${sum} ≠ measure length ${len}`,
      tieNoStart: (where: string, measure: number, voice: number) =>
        `${where}: measure ${measure}, voice ${voice} has a tie ending without a start`,
      openTie: (where: string) => `${where}: a tie is never closed`,
      xml: (detail: string) => `XML format error: ${detail}`,
    },
    outline: 'Invalid glyph outline coordinates.',
    retry: 'Please try again.',
    pdfFailed: (msg: string) => `Could not make the PDF: ${msg} Please try again.`,
    pdfFont: 'Could not load the font file for the PDF.',
    pdfNoPages: 'The score was not drawn, so a PDF cannot be made.',
    downloadFailed: (msg: string) => `Could not make the file: ${msg} Please try again.`,
    viewFailed: (msg: string) => `Could not draw the score on screen: ${msg}`,
    unexpected: 'Something went wrong. Reload the page and try again. If it keeps happening, try another file.',
    unsupportedBrowser: 'This browser lacks required features. Please use a recent Chrome or Edge.',
    reload: 'Reload',
  },
}
