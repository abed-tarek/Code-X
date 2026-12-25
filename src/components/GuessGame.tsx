import { useState } from 'react';
import { useI18n } from '../i18n';
import { runCode } from '../runner/run';

const MAX = 100;
const pick = () => Math.floor(Math.random() * MAX) + 1;

/** The finished project: every answer in this game comes from the student's own function. */
export function GuessGame({ code }: { code: string }) {
  const { t } = useI18n();
  const [secret, setSecret] = useState(pick);
  const [guess, setGuess] = useState('');
  const [turns, setTurns] = useState<{ guess: number; answer: string }[]>([]);
  const won = turns.at(-1)?.guess === secret;

  const play = async () => {
    const number = Number(guess);
    const { probes } = await runCode(code, [`answer(${number}, ${secret})`]);
    setTurns([...turns, { guess: number, answer: probes[0]?.text ?? '' }]);
    setGuess('');
  };

  return (
    <div className="game">
      <h3>{t('gameTitle')}</h3>
      <p>{t('gameText', { max: MAX })}</p>
      <ol aria-live="polite">
        {turns.map((turn, i) => (
          <li key={i}><strong>{turn.guess}</strong> <span dir="auto">{turn.answer}</span></li>
        ))}
      </ol>
      {won ? (
        <>
          <p className="good">{t('gameWon', { n: turns.length })}</p>
          <button
            type="button"
            className="button"
            onClick={() => {
              setSecret(pick());
              setTurns([]);
            }}
          >
            {t('gameAgain')}
          </button>
        </>
      ) : (
        <form
          className="path-form"
          onSubmit={(event) => {
            event.preventDefault();
            void play();
          }}
        >
          <label htmlFor="guess">{t('gameGuess')}</label>
          <input id="guess" type="number" inputMode="numeric" min={1} max={MAX} step={1} required dir="ltr" value={guess} onChange={(event) => setGuess(event.target.value)} />
          <button type="submit" className="button">{t('gameTry')}</button>
        </form>
      )}
    </div>
  );
}
