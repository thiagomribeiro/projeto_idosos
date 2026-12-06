import { useState } from 'react';
import { Button, Card, Icon, LinearProgress, Section, Tag, cn } from '../components';
import { quiz } from '../data/content';

const letters = ['A', 'B', 'C', 'D'];

export function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = quiz[current];
  const answered = selected !== null;

  const choose = (i: number) => {
    if (answered) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 >= quiz.length) {
      setFinished(true);
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <Section
      id="quiz"
      eyebrow="Teste seus conhecimentos"
      eyebrowIcon="quiz"
      title="Quiz do Detetive Digital"
      tone="container"
      description="As mesmas 10 perguntas da dinâmica feita na oficina. Pense com calma antes de responder: aqui ninguém tem pressa!"
    >
      <Card variant="elevated" className="mx-auto max-w-3xl p-6 md:p-8">
        {finished ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center" aria-live="polite">
            <Icon name="workspace_premium" filled className="text-[4rem] text-primary" />
            <h3 className="text-headline-md font-bold">
              Você acertou {score} de {quiz.length}!
            </h3>
            <p className="max-w-lg text-body-lg text-on-surface-variant">
              {score >= 8
                ? 'Parabéns, você é um Detetive Digital! Compartilhe o que aprendeu com a família e os amigos.'
                : 'Muito bem por chegar até o fim! Releia os golpes e as dicas acima e tente de novo quando quiser.'}
            </p>
            <Button icon="replay" onClick={restart}>
              Recomeçar o quiz
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 text-label-lg text-on-surface-variant">
                <span>
                  Pergunta {current + 1} de {quiz.length}
                </span>
                <Tag label={q.kind === 'vf' ? 'Verdadeiro ou falso' : 'Múltipla escolha'} />
              </div>
              <LinearProgress value={current + (answered ? 1 : 0)} max={quiz.length} label="Progresso do quiz" />
            </div>

            <fieldset>
              <legend className="mb-6 text-title-lg font-semibold">{q.question}</legend>
              <div className="flex flex-col gap-3">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.answer;
                  const isChosen = i === selected;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(i)}
                      disabled={answered}
                      aria-pressed={isChosen}
                      className={cn(
                        'state-layer flex min-h-14 items-center gap-4 rounded-lg border-2 px-4 py-3 text-left text-body-lg transition-colors',
                        !answered && 'border-outline-variant hover:border-primary',
                        answered && isCorrect && 'border-primary bg-primary-container text-on-primary-container',
                        answered && isChosen && !isCorrect && 'border-error bg-error-container text-on-error-container',
                        answered && !isCorrect && !isChosen && 'border-outline-variant opacity-60',
                      )}
                    >
                      <span
                        className={cn(
                          'flex size-9 shrink-0 items-center justify-center rounded-full text-label-lg font-bold',
                          answered && isCorrect ? 'bg-primary text-on-primary' : 'bg-surface-container-highest',
                        )}
                      >
                        {answered && isCorrect ? <Icon name="check" /> : answered && isChosen ? <Icon name="close" /> : letters[i]}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {answered && (
              <div className="mt-6 flex flex-col gap-4" aria-live="polite">
                <p
                  className={cn(
                    'flex items-start gap-3 rounded-md p-4 text-body-lg',
                    selected === q.answer ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container-highest',
                  )}
                >
                  <Icon name={selected === q.answer ? 'celebration' : 'lightbulb'} filled className="mt-0.5" />
                  <span>
                    <strong>{selected === q.answer ? 'Isso mesmo! ' : 'Quase! '}</strong>
                    {q.explanation}
                  </span>
                </p>
                <Button className="self-end" trailingIcon={current + 1 >= quiz.length ? 'flag' : 'arrow_forward'} onClick={next}>
                  {current + 1 >= quiz.length ? 'Ver resultado' : 'Próxima pergunta'}
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </Section>
  );
}
