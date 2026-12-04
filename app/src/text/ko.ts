/**
 * 화면에 보이는 모든 문구 (한국어). 기획서 2.1장: 언어를 추가하기 쉽도록 문구는 text/ 폴더에만 둔다.
 * 문구를 더하거나 바꾸면 같은 모양의 en.ts(영어)도 함께 고친다. 어느 것을 쓸지는 index.ts가 정한다.
 */
export const ko = {
  appName: 'SoundStaff',
  /** 다른 언어 페이지로 가는 링크. href는 지금 페이지 기준 상대 경로 */
  language: { label: 'English', lang: 'en', href: './en/' },
  // 음원 분석(M6)이 동작하기 전에는 "음원이나"를 뺀다 (없는 기능을 소개하지 않기 위해, 기획서 2.1장)
  tagline: 'MIDI 파일이나 음원을 악보로 바꿔 줍니다. 파일은 내 컴퓨터를 떠나지 않습니다.',
  /** PC: 음원 분석이 어떤 곡에서 잘 맞는지 알린다 (시험곡 결과 기준, 정확한 수치가 아니라 경향) */
  fitGuide: {
    heading: '음원 파일은 어디까지 되나요?',
    items: [
      {
        label: '쓸 만함',
        text: '악기 하나 또는 목소리의 한 줄 선율 (반주가 있는 노래는 [노래: 목소리만 분리해서 만들기]를 켜세요)',
      },
      { label: '어려움', text: '양손 피아노처럼 여러 음이 겹치는 연주' },
      { label: '매우 어려움', text: '합창·밴드·관현악처럼 여러 소리가 섞인 곡' },
      { label: '불가능', text: '악기별·성부별로 나눈 파트 악보' },
    ],
    note: '음원 악보는 틀리거나 빠진 음이 있어 고쳐 써야 하는 초안입니다. 정확한 악보나 파트 악보가 필요하면 MIDI 파일을 쓰세요.',
  },
  /** 폰·태블릿: 음원 분석을 제공하지 않으므로 MIDI만 소개한다 */
  taglineMidiOnly: 'MIDI 파일을 악보로 바꿔 줍니다. 파일은 내 기기를 떠나지 않습니다.',

  /** 만든 악보의 화면 아래·PDF 아래에 적는 문구 */
  nonCommercial: {
    notice: '이 앱으로 만든 악보는 상업적 용도(판매, 유료 배포 등)로 사용하면 안 됩니다.',
  },

  /** 기획서 11.1장: 항상 표시하는 안내 문구 3종 */
  notices: [
    '자동 변환 결과이며 정확하지 않을 수 있습니다. 악보 편집 프로그램에서 수정하세요.',
    '사용 권한이 있는 파일만 사용하세요. 무료 요금제로 만든 곡은 비상업적 용도로만 쓸 수 있는 경우가 있습니다.',
    '이 앱으로 만든 악보는 상업적 용도(판매, 유료 배포 등)로 사용하면 안 됩니다.',
    '파일은 서버로 전송되지 않고 이 기기에서만 처리됩니다.',
  ],

  guide: {
    title: '사용 방법',
    steps: [
      {
        title: 'MIDI 또는 음원 첨부',
        desc: '파일을 끌어다 놓거나 [파일 선택]을 누르면 악보가 만들어집니다. 음원(mp3, wav 등)은 PC에서만 됩니다.',
      },
      {
        title: '악보 다듬기 (선택)',
        desc: '출력 단위, 악기 순서·소리·빼기, 제목·템포·박자·조성을 고치면 악보가 바로 다시 만들어집니다.',
      },
      { title: '확인하고 저장', desc: '악보를 재생해 듣고 확대·축소해 보고 PDF, MusicXML, 피아노 MIDI로 저장합니다.' },
      {
        title: '악보 프로그램에서 고치기 (선택)',
        desc: 'PC의 악보 프로그램(무료인 MuseScore, 또는 Finale 등)에서 MusicXML을 열어 고칩니다.',
      },
    ],
    /** 위쪽에 고정되는 단계 막대의 짧은 이름 (steps와 같은 순서) */
    short: ['첨부', '다듬기', '저장', '편집'],
    barLabel: (title: string, desc: string) => `${title}: ${desc}`,
    footer:
      '폰·태블릿에서는 MIDI 변환만 쓸 수 있고, 음원 분석은 PC에서 이용해 주세요. 악보를 고치려면 폰에서 받은 파일을 PC로 옮겨 악보 프로그램에서 여세요.',
  },

  upload: {
    drop: 'MIDI 또는 음원 파일을 끌어다 놓거나 아래 버튼으로 선택하세요',
    dropMidiOnly: 'MIDI 파일을 끌어다 놓거나 아래 버튼으로 선택하세요',
    hint: '여러 파일을 한 번에 첨부할 수 있습니다 (MIDI: .mid, .midi 파일당 최대 5MB / 음원: 최대 50MB, 10분)',
    hintMidiOnly: '여러 파일을 한 번에 첨부할 수 있습니다 (.mid, .midi · 파일당 최대 5MB)',
    button: '파일 선택',
    reading: 'MIDI 파일을 읽는 중…',
  },

  /** 음원(mp3, wav 등) 분석 — 기획서 8.5장 */
  theme: {
    label: '화면 색',
    auto: '자동',
    light: '밝게',
    dark: '어둡게',
  },

  audio: {
    heading: '음원 파일 분석',
    pcOnly: 'PC 전용',
    button: '음원 파일 선택',
    hint: '.mp3, .wav, .m4a, .ogg, .flac · 최대 50MB, 10분 · MIDI가 없을 때 쓰세요',
    /** 멜로디만 방식 */
    warning: '음원에서 주 멜로디만 악보로 만들었습니다. 화음과 반주는 작곡가가 편곡으로 채워 주세요.',
    /** 들리는 대로 방식 (기본) */
    warningFull:
      '음원에서 들리는 음을 악보로 옮겼습니다. 악기는 구분하지 못해서 가온 도 기준으로 높은 음·낮은 음 두 단으로 나눴습니다.',
    /** 분석 전에 보여 주는 공통 안내 */
    warningGeneric:
      '음원은 소리만으로 음을 찾기 때문에 여러 악기가 섞인 곡은 틀린 음이 많고 악기도 구분하지 못합니다. 음원은 초안용으로 쓰고, 가능하면 MIDI를 사용하세요.',
    warningMore: '자동 분석 결과는 오류가 있을 수 있습니다. 가능하면 MIDI를 사용하세요.',
    vocalHint: '보컬만 분리된 파일(보컬 스템)을 올리면 훨씬 정확합니다.',
    vocals: {
      label: '노래: 목소리만 분리해서 만들기',
      desc: '파일을 고르기 전에 켜 두세요. 목소리 선율이 훨씬 잘 들립니다. 처음 한 번 약 30MB를 내려받고, 시간과 메모리(약 1GB)가 더 듭니다. 합창의 성부는 나누지 못하며, 연주곡에는 켜지 마세요.',
      used: '분리한 목소리로 악보를 만들었습니다([멜로디만]). 빠르기는 원곡에서 읽었습니다.',
      notFound: '목소리가 거의 들리지 않아 노래가 아닌 것으로 보고 원곡으로 악보를 만들었습니다.',
    },
    edit: {
      label: '고치기 쉽게 (악보 프로그램 편집용)',
      desc: '같은 음은 끊지 않고 하나로 이어 붙이고, 한 보표에 한 성부(화음)로 단순하게 만듭니다. 아주 짧은 음과 겹쳐 이어지는 음은 빠질 수 있지만 악보 프로그램에서 고치기 훨씬 쉽습니다. 끄면 이전처럼 음을 최대한 살립니다.',
    },
    emphasis: {
      label: '주된 음 돋보이게',
      desc: '소리가 크고 오래 이어지는 음은 검게, 작고 짧은 음은 회색으로 흐리게 그립니다. 음은 지우지 않습니다. (악보 미리보기·PDF에서 보이며 다른 악보 프로그램에서는 색이 안 보일 수 있습니다)',
    },
    merge: {
      label: '같은 음 이어 붙이기',
      desc: '같은 높이의 음이 이어지면 하나의 긴 음표로 적어 악보가 잘게 쪼개지지 않게 합니다. 끄면 AI가 나눈 그대로 적어, 같은 음을 다시 부른 곳이 따로 보입니다.',
    },
    simplify: {
      label: '읽기 쉽게 정리하기',
      desc: '같은 때 4음을 넘는 음과 겹쳐 이어지는 음을 정리해 악보를 단순하게 만듭니다. 일부 음이 빠집니다. 끄면 음을 더 많이 남기지만 악보가 빽빽해지고, 오른손·왼손 두 줄에 담지 못하는 약한 음은 뺍니다.',
    },
    mode: {
      legend: '악보 방식',
      full: {
        label: '들리는 대로',
        desc: '들리는 음을 악보로 옮깁니다. 높은 음·낮은 음 두 단으로 나누고 같은 때의 음은 화음으로 묶습니다.',
      },
      melody: {
        label: '멜로디만',
        desc: '가장 두드러진 선율 한 줄만 만듭니다. 곡에 따라 엉뚱한 음이 골라질 수 있습니다.',
      },
    },
    phone: '음원 분석은 PC에서 이용해 주세요.',
    separateNote: '음원 분석 결과는 출력 단위와 상관없이 파일마다 따로 악보를 만듭니다.',
    trackName: 'Melody',
    trackRight: '오른손 (높은 음)',
    trackLeft: '왼손 (낮은 음)',
    trackSingle: 'Piano',
    estimated: '추정',
    stages: {
      decode: '음원을 읽는 중',
      resample: '분석용으로 변환하는 중',
      separate: '목소리를 분리하는 중',
      ai: 'AI가 음표를 찾는 중',
      finish: '음표를 정리하는 중',
    },
    cancel: '취소',
    analyzing: (name: string) => `분석 중: ${name}`,
    cancelled: '분석을 취소했습니다.',
    summary: (found: number, all: number, melody: number, backend: string, sec: number) =>
      `AI가 음표 ${found}개를 찾았고, 거른 ${all}개를 악보에 옮겼습니다. (멜로디만 고르면 ${melody}개) (${backend}, ${sec}초)`,
    refined: (added: number, removed: number) =>
      `소리의 주파수를 다시 살펴 AI가 놓친 음 ${added}개를 채우고 근거 없는 음 ${removed}개를 뺐습니다. 채운 음은 세기를 낮게 줘서 대개 회색(덜 주된 음)이 됩니다.`,
    guessed: '템포·박자·조성은 추정값입니다. 틀리면 [악보 설정]에서 고치세요.',
  },

  files: {
    heading: (n: number) => `읽은 정보 (${n}개 파일)`,
    clearAll: '모두 지우기',
    failedHeading: '읽지 못한 파일',
    tempo: '템포',
    timeSignature: '박자',
    key: '조성',
    notInFile: '파일에 없음',
    noKey: '정보 없음',
    changes: (n: number) => ` (변화 ${n}회)`,
    columns: { track: '트랙 이름', instrument: '악기', channel: '채널', notes: '음표 수', range: '음역', kind: '구분' },
    unnamed: '(이름 없음)',
    drumInstrument: '드럼/타악기',
    drum: '드럼',
    drumSet: 'Drum Set',
    percussion: 'Percussion',
    trackNumber: (n: number) => `트랙 ${n}`,
    andMore: (first: string, n: number) => `${first} 외 ${n}개`,
    kind: { drum: '타악기', empty: '음표 없음', pitched: '음높이 악기' },
    meta: (size: string, dur: string, ppq: number) => `${size} · 길이 ${dur} · 해상도 ${ppq} PPQ`,
    metaAudio: (size: string, dur: string) => `음원 · ${size} · 길이 ${dur}`,
  },

  keys: {
    name: (tonic: string, minor: boolean) => `${tonic} ${minor ? '단조' : '장조'}`,
    noSignature: '조표 없음',
    noAccidentals: '♯♭ 없음',
    flats: (n: number) => `♭${n}개`,
    sharps: (n: number) => `♯${n}개`,
  },

  options: {
    unitLegend: '출력 단위',
    unit: {
      merged: { label: '합쳐서 악보 하나', desc: '첨부한 모든 파일을 한 곡으로 모아 악보 한 개를 만듭니다.' },
      separate: { label: '파일별로 각각 악보', desc: '파일마다 악보를 따로 만들고 PDF·MusicXML도 파일별로 받습니다.' },
    },
  },

  trackOrder: {
    heading: '악기 설정',
    hint: '여러 개는 체크해서 한 번에 바꾸기 · 순서: 끌어서 옮기거나 ▲▼ 버튼 · 스피커 버튼: 재생할 때만 소리 끄기(악보에는 그대로) · ✕: 악보에서 빼기. 바꾸면 악보가 다시 만들어집니다.',
    hintFixed:
      '오른손(높은 음)은 위, 왼손(낮은 음)은 아래의 피아노 대보표라 순서는 바뀌지 않습니다. 스피커 버튼: 재생할 때만 소리 끄기(악보에는 그대로) · ✕: 악보에서 빼기.',
    up: '위로',
    down: '아래로',
    mute: '소리 끄기 (재생할 때만, 악보에는 그대로 있습니다)',
    unmute: '소리 켜기',
    mutedBadge: '소리 꺼짐',
    remove: '악보에서 빼기',
    keepOne: '악기를 하나 이상 남겨야 합니다',
    removedHeading: '악보에서 뺀 악기',
    restore: '다시 넣기',
    restoreAll: '모두 다시 넣기',
    select: '선택',
    selectAll: '모두 선택',
    selected: (n: number) => `${n}개 선택`,
    muteSelected: '소리 끄기',
    unmuteSelected: '소리 켜기',
    removeSelected: '악보에서 빼기',
    reset: '원래대로',
    handle: '끌어서 옮기기',
    track: '트랙',
    notes: (n: number) => `${n}음`,
  },

  settings: {
    heading: '악보 설정',
    fromFile: (v: string) => `MIDI 값: ${v}`,
    estimatedValue: (v: string) => `추정값: ${v}`,
    title: '제목',
    composer: '작곡자',
    tempo: '템포 (BPM)',
    tidy: {
      label: '읽기 쉽게 정리하기',
      desc: '보표마다 한 성부로 적고, 겹쳐 울리는 음은 다음 음이 시작할 때까지로 줄입니다. 흩어진 타악기 트랙은 드럼 세트와 손 타악기 보표로 모읍니다. 음은 빠지지 않지만 길게 울리던 음이 짧게 적히고 재생도 그렇게 들립니다. 끄면 원래 길이대로 적습니다.',
    },
    chords: {
      label: '코드 이름 표기',
      desc: '악보 맨 위 보표에 C, Am7 같은 코드 이름을 적습니다. 모든 악기의 음(타악기 제외)에서 2박(짧은 마디는 한 마디)마다 어울리는 코드를 추정한 참고용이며, 틀릴 수 있습니다. 음원 분석 결과는 음이 부정확해 코드도 흔들릴 수 있습니다.',
    },
    timeSignature: '박자',
    beatsTop: '박자 윗수',
    beatsBottom: '박자 아랫수',
    key: '조성',
    keyMajor: '장조',
    keyMinor: '단조',
    reset: 'MIDI 값으로 되돌리기',
    resetEstimated: '추정값으로 되돌리기',
    invalidTempo: '템포는 20~400 사이 숫자로 입력해 주세요.',
    tempoOctaveHint:
      '음원에서는 템포가 절반이나 두 배로 잡히는 일이 있습니다. 음표가 너무 빽빽하거나 성기면 눌러 보세요.',
    tempoChanges: (n: number) =>
      `빠르기가 ${n}곳에서 바뀝니다. 일정한 빠르기의 곡이라면 하나로 고정하세요. 되돌리려면 [추정값으로 되돌리기]를 누르세요.`,
    tempoFix: (bpm: number) => `템포 하나로 고정 (${bpm} BPM)`,
    tempoHalf: (bpm: number) => `절반 (${bpm} BPM)`,
    tempoDouble: (bpm: number) => `두 배 (${bpm} BPM)`,
    invalidBeats: '박자의 윗수는 1~32 사이 정수로 입력해 주세요.',
    changedHint: '값을 바꾸면 악보가 바로 다시 만들어집니다.',
  },

  result: {
    rebuilding: '악보를 다시 만드는 중입니다… 긴 곡은 몇 초 걸립니다.',
    warningsSummary: (n: number) => `알림 ${n}건 (눌러서 펼치기)`,
    done: (measures: number, parts: string) => `악보 생성 완료 · ${measures}마디 · ${parts}`,
    partsSummary: (list: string, n: number) => `파트 ${n}개 (${list})`,
    partItem: (name: string, notes: number) => `${name} ${notes}음`,
    error: (msg: string) => `악보를 만들지 못했습니다: ${msg}`,
  },

  /** 악보를 만드는 과정에서 나오는 경고 */
  warnings: {
    notesMerged: (n: number, total: number) =>
      `같은 높이로 이어진 음 ${n}개(AI가 찾은 ${total}개 중)를 앞 음에 이어 붙여 하나로 적었습니다. 소리가 울리는 구간은 그대로입니다.`,
    chordsDeduped: (n: number, total: number) =>
      `같은 칸에서 같은 높이로 겹친 음 ${n}개(전체 ${total}개 중)는 한 음으로 적었습니다. 소리는 같고 악보에 적힌 음에는 빠진 것이 없습니다.`,
    chordsTrimmed: (n: number, total: number) =>
      `읽기 쉽게 정리하면서 같은 칸에 겹친 같은 높이의 음, 한 번에 4음을 넘는 음, 성부 자리가 모자란 곳의 흐린(회색) 음 ${n}개(전체 ${total}개 중)를 뺐습니다.`,
    voicesDropped: (n: number, total: number) =>
      `두 손(오른손·왼손 두 줄)에 담을 수 없을 만큼 겹친 음 ${n}개(전체 ${total}개 중)는 약한 것부터 뺐습니다.`,
    offGrid: (pct: number) =>
      `음표의 ${pct}%가 16분음표 격자에서 크게 벗어나 있습니다. 5연음이나 16분 셋잇단음표처럼 지원하지 않는 리듬은 가까운 자리로 맞춰지므로 달라질 수 있습니다.`,
    unsupportedTimeSignature:
      '지원하지 않는 박자표(분모가 1·2·4·8·16이 아님)가 있어 해당 구간을 4/4로 처리했습니다. 박자는 [악보 설정]에서 고칠 수 있습니다.',
    snappedTempo: (n: number) => `마디 중간에 있는 템포 변화 ${n}개를 가장 가까운 마디 시작으로 옮겼습니다.`,
    drumsCombined: (tracks: number, staves: number) =>
      `타악기 트랙 ${tracks}개를 보표 ${staves}개(드럼 세트·손 타악기)로 모았습니다. [읽기 쉽게 정리하기]를 끄면 트랙마다 따로 적습니다.`,
    drumRolls: (n: number) => `아주 빠른 타악기 연타 ${n}곳을 롤(사선 표시)로 적었습니다.`,
    drumHands: (n: number) =>
      `드럼 세트에서 손으로 동시에 칠 수 없는 타격 ${n}개를 뺐습니다(하이햇·라이드부터). [읽기 쉽게 정리하기]를 끄면 모두 적습니다.`,
    unknownDrums: (n: number) => `어떤 타악기인지 알 수 없는 번호의 음 ${n}개는 악보에 넣지 않았습니다.`,
    voicesMerged: (max: number, n: number) =>
      `동시에 울리는 성부가 ${max}개를 넘어 일부 음 ${n}개를 화음으로 합쳤습니다.`,
    voicesTrimmed: (max: number, n: number) => `성부가 ${max}개를 넘어 일부 음 ${n}개의 길이를 줄였습니다.`,
    hand: (hand: string, msg: string) => `${hand}: ${msg}`,
    track: (name: string, msg: string) => `${name}: ${msg}`,
    merge: {
      tempo: (file: string, a: string, b: string) =>
        `${file}의 템포(${a})가 첫 번째 파일(${b})과 달라 첫 번째 파일 기준으로 맞췄습니다.`,
      timeSignature: (file: string, a: string, b: string) =>
        `${file}의 박자(${a})가 첫 번째 파일(${b})과 달라 첫 번째 파일 기준으로 맞췄습니다. 박자는 [악보 설정]에서 고칠 수 있습니다.`,
      key: (file: string, a: string, b: string) =>
        `${file}의 조성(${a})이 첫 번째 파일(${b})과 달라 첫 번째 파일 기준으로 맞췄습니다.`,
    },
  },

  panel: {
    heading: '악보 미리보기',
    pdf: 'PDF 다운로드',
    pdfBusy: 'PDF 만드는 중…',
    musicXml: 'MusicXML 다운로드',
    pianoMidi: '피아노 MIDI 다운로드',
    pianoMidiHint: '모든 음높이 악기를 피아노 소리로 통일한 MIDI입니다 (타악기 제외).',
    zip: '전체 ZIP 만들기',
    zipReady: (name: string) => `ZIP 저장 (${name})`,
    zipName: (app: string) => `${app} 악보.zip`,
    pianoMidiName: (base: string) => `${base} 피아노.mid`,
    partsZip: (n: number) => `파트보 ZIP 만들기 (악기 ${n}개)`,
    partsZipName: (base: string) => `${base} 파트보.zip`,
    partsHint: '파트보: 악기마다 따로 만든 PDF와 MusicXML입니다. 위의 PDF 설정을 따릅니다.',
    zipHint: '파일이 모두 만들어졌습니다. 아래 링크를 눌러 저장하세요.',
    zipBusy: (done: number, total: number) => `ZIP 만드는 중… (${done}/${total})`,
    play: '재생',
    pause: '일시정지',
    resume: '이어서 재생',
    stop: '정지',
    speed: '속도',
    timbre: '소리',
    timbres: {
      auto: '악기별 소리',
      grandPiano: '실제 피아노',
      piano: '합성 피아노',
      organ: '오르간',
      strings: '현악',
      flute: '플루트',
      bell: '종',
      harpsichord: '하프시코드',
      guitar: '기타',
    },
    playHint:
      '악보에 표시된 음을 고른 소리로 들려줍니다 (표시된 템포 기준). [악기별 소리]는 MIDI의 악기 번호에 따라 악기 계열별 소리를 냅니다. 피아노 녹음 소리 말고는 컴퓨터가 만든 소리라서 진짜 악기와는 다릅니다. 타악기는 고른 소리와 상관없이 컴퓨터가 만든 타악기 소리로 들립니다.',
    loading: '피아노 소리 불러오는 중…',
    dragHint:
      '초록 막대를 끌면 재생 위치를 옮길 수 있습니다. 악보의 다른 곳을 누르면 그 위치부터 재생하고, 막대를 누르면 일시정지·이어서 재생합니다.',
    dragTitle: '끌어서 재생 위치 옮기기',
    fallback: '실제 피아노 소리를 불러오지 못해 합성 피아노로 재생합니다.',
    zoomIn: '확대',
    zoomOut: '축소',
    drawing: '악보를 그리는 중…',
    pdfSettings: 'PDF 설정',
    orientation: '용지',
    portrait: 'A4 세로',
    landscape: 'A4 가로',
    size: '악보 크기',
    layout: '마디 배치',
    layouts: { four: '한 줄에 4마디', auto: '자동 (들어가는 만큼)' },
    sizes: { small: '작게', normal: '보통', large: '크게' },
    editorHelp:
      'MusicXML(뮤직엑스엠엘, 악보 교환용 표준 파일 형식)은 MuseScore(뮤즈스코어, 무료)·Finale 같은 악보 프로그램에서 파일 → 열기(또는 가져오기)로 불러옵니다. 폰에서 받았다면 PC로 옮겨서 여세요. 자동 변환 결과이므로 확인하고 고쳐 주세요. 프로그램마다 보이는 모습은 조금 다를 수 있습니다.',
  },

  changelog: { title: '변경 이력' },

  /** 화면 맨 아래 저작권 표시 (LICENSE의 표기와 같게) */
  footer: {
    copyright: '© 2026 아이티해결단',
    license: 'MIT 라이선스',
    credit:
      '피아노 소리: Salamander Grand Piano (Alexander Holm, CC BY 3.0) · 목소리 분리: Open-Unmix UMX-HQ (Inria, MIT 라이선스)',
  },

  /** 기획서 11.3장 오류 처리 목록 */
  errors: {
    unreadable: '파일을 읽을 수 없습니다. 다른 파일로 시도해 주세요.',
    unsupportedFormat: '지원하는 형식: mid, midi, mp3, wav, m4a, ogg, flac',
    separationFailed:
      '목소리 분리에 실패했습니다. [목소리만 분리해서 만들기]를 끄고 다시 시도하거나, 더 짧은 파일을 써 주세요.',
    analysisFailed: '음원 분석에 실패했습니다. 더 짧은 파일로 시도하거나 PC에서 이용해 주세요.',
    audioTooBig: (mb: string, maxMb: number) => `음원 파일이 너무 큽니다 (${mb}MB). 최대 ${maxMb}MB까지 지원합니다.`,
    audioTooLong: (maxMin: number) => `음원이 너무 깁니다. 최대 ${maxMin}분까지 지원합니다.`,
    noMemory: '브라우저 메모리가 부족할 수 있습니다. 더 짧은 파일로 시도하거나 PC에서 이용해 주세요.',
    phoneAudio: '음원 분석은 PC에서 이용해 주세요.',
    silent: '음원이 무음이거나 소리가 너무 작아 분석할 수 없습니다.',
    noDetected: '음을 찾지 못했습니다. 소리가 너무 작거나 잡음뿐인지 확인하고, 보컬 파일이나 MIDI로 시도해 주세요.',
    empty: '빈 파일입니다.',
    tooBig: (mb: string, maxMb: number) => `파일이 너무 큽니다 (${mb}MB). 최대 ${maxMb}MB까지 지원합니다.`,
    noNotes: '음표가 없는 파일입니다.',
    allRemoved: '악보에 넣을 악기가 없습니다. 악기를 하나 이상 남겨 주세요.',
    structure: (detail: string) => `악보 구조 검증에 실패했습니다: ${detail}`,
    validation: {
      staff: (part: string, n: number) => `${part} ${n}단`,
      length: (where: string, measure: number, voice: number, sum: number, len: number) =>
        `${where}: ${measure}마디 ${voice}성부 길이 ${sum} ≠ 마디 길이 ${len}`,
      tieNoStart: (where: string, measure: number, voice: number) =>
        `${where}: ${measure}마디 ${voice}성부 붙임줄 시작 없이 끝남`,
      openTie: (where: string) => `${where}: 끝나지 않은 붙임줄이 있습니다`,
      xml: (detail: string) => `XML 형식 오류: ${detail}`,
    },
    outline: '글자 윤곽선 좌표가 올바르지 않습니다.',
    retry: '다시 시도해 주세요.',
    pdfFailed: (msg: string) => `PDF를 만들지 못했습니다: ${msg} 다시 시도해 주세요.`,
    pdfFont: 'PDF용 한글 글꼴 파일을 불러오지 못했습니다.',
    pdfNoPages: '악보가 그려지지 않아 PDF를 만들 수 없습니다.',
    downloadFailed: (msg: string) => `파일을 만들지 못했습니다: ${msg} 다시 시도해 주세요.`,
    viewFailed: (msg: string) => `악보를 화면에 그리지 못했습니다: ${msg}`,
    unexpected: '문제가 생겼습니다. 페이지를 새로고침한 뒤 다시 시도해 주세요. 계속되면 다른 파일로 시도해 보세요.',
    unsupportedBrowser: '이 브라우저는 필요한 기능을 지원하지 않습니다. 최신 Chrome 또는 Edge에서 이용해 주세요.',
    reload: '새로고침',
  },
}

/** 모든 언어가 갖춰야 하는 문구의 모양 */
export type Messages = typeof ko
