import { useEffect } from 'react';
import { rubyParts } from '../data/kanji';
import type { DailyItem } from '../data/daily';
import { dailyPick, nextCountdown, spokenLine, type DailyKind } from '../engine/daily';
import { useStore } from '../state/store';
import { SpeakButton } from './ui';

const KICKER: Record<DailyKind, string> = {
  event: 'Hoy en Japón',
  season: 'De temporada',
  phrase: 'Frase del día',
};

/** Japonés con la lectura de los kanji encima: 大晦日{おおみそか}. */
function Ruby({ src }: { src: string }) {
  return (
    <>
      {rubyParts(src).map((p, i) =>
        p.ruby ? (
          <ruby key={i}>
            {p.text}
            <rt>{p.ruby}</rt>
          </ruby>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

/** Lo nuevo de cada día en la portada: una fiesta, algo de temporada o la frase del día. */
export function DailyCard({ today, onShown }: { today?: string; onShown?: () => void }) {
  const { progress } = useStore();
  // Avisa cuando ya ocupa su sitio (la portada espera a eso para centrar la estación actual).
  useEffect(() => onShown?.(), []);
  const { item, kind } = dailyPick(today);
  const countdown = nextCountdown(today);
  const romaji = progress.settings.romaji;
  return (
    <section className="daily" aria-label={KICKER[kind]}>
      <div className="daily-kicker">
        <span aria-hidden="true">{item.emoji}</span> {KICKER[kind]}
      </div>
      <DailyWord item={item} romaji={romaji} />
      <p className="daily-note">{item.note}</p>
      {item.say && (
        <div className="daily-say">
          <small>Se dice</small>
          <div className="daily-say-row">
            <span className="grow">
              <b lang="ja">
                <Ruby src={item.say.jp} />
              </b>
              {romaji && <span className="daily-ro">{item.say.ro}</span>}
              <span className="daily-es">{item.say.es}</span>
            </span>
            <SpeakButton line={spokenLine(item.say)} small />
          </div>
        </div>
      )}
      {countdown && countdown.item.id !== item.id && (
        <p className="daily-countdown">
          <span aria-hidden="true">{countdown.item.emoji}</span>{' '}
          {countdown.days === 1 ? 'Mañana' : `Dentro de ${countdown.days} días`}:{' '}
          <b lang="ja">
            <Ruby src={countdown.item.jp} />
          </b>{' '}
          ({countdown.item.es})
        </p>
      )}
    </section>
  );
}

function DailyWord({ item, romaji }: { item: DailyItem; romaji: boolean }) {
  return (
    <div className="daily-word">
      <span className="grow">
        <span className="daily-jp" lang="ja">
          <Ruby src={item.jp} />
        </span>
        {romaji && <span className="daily-ro">{item.ro}</span>}
        <span className="daily-es">{item.es}</span>
      </span>
      <SpeakButton line={spokenLine(item)} />
    </div>
  );
}
