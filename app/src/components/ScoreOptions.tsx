import { defaultAudioMode } from '../score/audioInfo'
import type { MidiFileInfo } from '../midi/types'
import type { SettingsOverride } from '../score/settings'
import { t } from '../text'

interface Props {
  info: MidiFileInfo
  override: SettingsOverride
  /** patch의 값이 undefined이면 기본값으로 되돌린다. null이면 모두 되돌린다. */
  onChange: (patch: SettingsOverride | null) => void
}

/** 악보 모양을 정하는 옵션 묶음 (코드 이름 표기, 악보 방식, 정리 옵션). 악보 미리보기 도구 줄 위에 둔다. */
export default function ScoreOptions({ info, override, onChange }: Props) {
  return (
    <div className="mb-3" data-testid="score-options">
      <label className="mt-2 flex cursor-pointer items-start gap-2 text-sm" data-testid="chords-label">
        <input
          type="checkbox"
          className="mt-1"
          checked={override.chords ?? true}
          onChange={(e) => onChange({ chords: e.target.checked ? undefined : false })}
          data-testid="chords"
        />
        <span>
          <span className="font-medium">{t.settings.chords.label}</span>
          <span className="ml-1 text-xs text-slate-300">{t.settings.chords.desc}</span>
        </span>
      </label>

      {info.source === 'audio' && (
        <fieldset className="mt-3" data-testid="audio-mode">
          <legend className="text-xs text-slate-400">{t.audio.mode.legend}</legend>
          <div className="mt-1 grid gap-2 sm:grid-cols-2">
            {(['full', 'melody'] as const).map((m) => {
              const on = (override.audioMode ?? defaultAudioMode(info)) === m
              return (
                <label
                  key={m}
                  className={`flex cursor-pointer gap-3 rounded-lg border p-3 text-sm ${
                    on ? 'border-sky-500 bg-sky-950' : 'border-slate-700 bg-slate-800/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="audio-mode"
                    className="mt-1"
                    checked={on}
                    onChange={() =>
                      // 방식을 바꾸면 악보의 단이 달라지므로 악기 설정(순서·소리 끄기·빼기)은 처음으로 돌린다
                      onChange({
                        audioMode: m,
                        trackOrder: undefined,
                        excludedTracks: undefined,
                        mutedTracks: undefined,
                      })
                    }
                    data-testid={`audio-mode-${m}`}
                  />
                  <span>
                    <span className="block font-medium">{t.audio.mode[m].label}</span>
                    <span className="mt-0.5 block text-xs text-slate-300">{t.audio.mode[m].desc}</span>
                  </span>
                </label>
              )
            })}
          </div>
          {(override.audioMode ?? defaultAudioMode(info)) === 'full' && (override.audioSimplify ?? false) && (
            <label className="mt-2 flex cursor-pointer items-start gap-2 text-sm" data-testid="audio-edit-label">
              <input
                type="checkbox"
                className="mt-1"
                checked={override.audioEdit ?? false}
                onChange={(e) => onChange({ audioEdit: e.target.checked ? true : undefined })}
                data-testid="audio-edit"
              />
              <span>
                <span className="font-medium">{t.audio.edit.label}</span>
                <span className="ml-1 text-xs text-slate-300">{t.audio.edit.desc}</span>
              </span>
            </label>
          )}
          {(override.audioMode ?? defaultAudioMode(info)) === 'full' &&
            !((override.audioEdit ?? false) && (override.audioSimplify ?? false)) && (
              <label className="mt-2 flex cursor-pointer items-start gap-2 text-sm" data-testid="audio-emphasis-label">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={override.audioEmphasis ?? false}
                  onChange={(e) => onChange({ audioEmphasis: e.target.checked ? true : undefined })}
                  data-testid="audio-emphasis"
                />
                <span>
                  <span className="font-medium">{t.audio.emphasis.label}</span>
                  <span className="ml-1 text-xs text-slate-300">{t.audio.emphasis.desc}</span>
                </span>
              </label>
            )}
          <label className="mt-2 flex cursor-pointer items-start gap-2 text-sm" data-testid="audio-merge-label">
            <input
              type="checkbox"
              className="mt-1"
              checked={override.audioMerge ?? false}
              onChange={(e) =>
                onChange({
                  audioMerge: e.target.checked ? true : undefined,
                })
              }
              data-testid="audio-merge"
            />
            <span>
              <span className="font-medium">{t.audio.merge.label}</span>
              <span className="ml-1 text-xs text-slate-300">{t.audio.merge.desc}</span>
            </span>
          </label>

          {(override.audioMode ?? defaultAudioMode(info)) === 'full' && (
            <label className="mt-2 flex cursor-pointer items-start gap-2 text-sm" data-testid="audio-simplify-label">
              <input
                type="checkbox"
                className="mt-1"
                checked={override.audioSimplify ?? false}
                onChange={(e) => onChange({ audioSimplify: e.target.checked ? true : undefined })}
                data-testid="audio-simplify"
              />
              <span>
                <span className="font-medium">{t.audio.simplify.label}</span>
                <span className="ml-1 text-xs text-slate-300">{t.audio.simplify.desc}</span>
              </span>
            </label>
          )}
        </fieldset>
      )}

      {info.source !== 'audio' && (
        <label className="mt-2 flex cursor-pointer items-start gap-2 text-sm" data-testid="midi-tidy-label">
          <input
            type="checkbox"
            className="mt-1"
            checked={override.midiTidy ?? false}
            onChange={(e) => onChange({ midiTidy: e.target.checked ? true : undefined })}
            data-testid="midi-tidy"
          />
          <span>
            <span className="font-medium">{t.settings.tidy.label}</span>
            <span className="ml-1 text-xs text-slate-300">{t.settings.tidy.desc}</span>
          </span>
        </label>
      )}
    </div>
  )
}
