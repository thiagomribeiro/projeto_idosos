import { useState } from 'react';
import { Card, Icon, Section, cn } from '../components';
import { aiScamWarning, aiSteps, aiUses, promptTips } from '../data/content';

const tabs = [
  { id: 'dia-a-dia', label: 'IA no dia a dia', icon: 'smart_toy' },
  { id: 'passo-a-passo', label: 'Passo a passo', icon: 'checklist' },
  { id: 'perguntas', label: 'Boas perguntas', icon: 'edit' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export function ArtificialIntelligence() {
  const [tab, setTab] = useState<TabId>('dia-a-dia');

  return (
    <Section
      id="ia"
      eyebrow="Inteligência Artificial"
      eyebrowIcon="auto_awesome"
      title="A IA já está no seu celular"
      description="A Inteligência Artificial não é mais coisa do futuro: ela já ajuda a pesquisar, planejar e tirar dúvidas. Veja como usar, e como fazer boas perguntas."
    >
      {/* M3 primary tabs */}
      <div role="tablist" aria-label="Conteúdo sobre IA" className="flex overflow-x-auto border-b border-outline-variant">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={cn(
              'state-layer relative flex min-h-16 min-w-36 flex-1 flex-col items-center justify-center gap-1 px-4 text-label-lg font-medium',
              tab === t.id ? 'text-primary' : 'text-on-surface-variant',
            )}
          >
            <Icon name={t.icon} filled={tab === t.id} />
            {t.label}
            <span
              className={cn(
                'absolute bottom-0 h-[3px] w-12 rounded-t-full bg-primary transition-opacity',
                tab === t.id ? 'opacity-100' : 'opacity-0',
              )}
            />
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="pt-8">
        {tab === 'dia-a-dia' && (
          <ul className="grid gap-4 md:grid-cols-3">
            {aiUses.map((u) => (
              <Card as="li" key={u.title} variant="outlined" className="p-6">
                <Icon name={u.icon} className="text-[2rem] text-primary" />
                <h3 className="mt-3 text-title-lg font-semibold">{u.title}</h3>
                <p className="mt-2 text-body-md text-on-surface-variant">{u.text}</p>
              </Card>
            ))}
          </ul>
        )}

        {tab === 'passo-a-passo' && (
          <ol className="grid gap-4 md:grid-cols-2">
            {aiSteps.map((step, i) => (
              <Card as="li" key={step} variant="filled" className="flex items-start gap-4 p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-title-md font-bold text-on-primary">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-body-lg">{step}</p>
              </Card>
            ))}
          </ol>
        )}

        {tab === 'perguntas' && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promptTips.map((tip) => (
              <Card as="li" key={tip.title} variant="outlined" className="p-5">
                <Icon name={tip.icon} className="text-[2rem] text-tertiary" />
                <h3 className="mt-3 text-title-md font-semibold">{tip.title}</h3>
                <p className="mt-2 text-body-md text-on-surface-variant">{tip.text}</p>
              </Card>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-10 flex flex-col gap-4 rounded-md bg-error-container p-6 text-on-error-container md:flex-row md:items-center">
        <Icon name="record_voice_over" filled className="text-[2.5rem]" />
        <div>
          <h3 className="text-title-lg font-semibold">Atenção: golpes com IA</h3>
          <p className="mt-1 text-body-lg">{aiScamWarning}</p>
        </div>
      </div>
    </Section>
  );
}
