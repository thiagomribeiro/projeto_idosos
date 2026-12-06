import { Button, Card, Icon, Section } from '../components';
import { shields } from '../data/content';

export function Shields() {
  return (
    <Section
      id="escudos"
      eyebrow="Ferramentas de proteção"
      eyebrowIcon="shield"
      title="Seus escudos digitais"
      tone="container"
      description="Assim como chaves e cadeados protegem a casa, algumas ferramentas simples protegem o celular."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {shields.map((s) => (
          <Card as="li" key={s.title} variant="elevated" className="flex gap-4 p-6">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-tertiary-container text-on-tertiary-container">
              <Icon name={s.icon} className="text-[1.75rem]" />
            </span>
            <div className="min-w-0">
              <h3 className="text-title-lg font-semibold">{s.title}</h3>
              <p className="text-label-lg text-tertiary">{s.subtitle}</p>
              <p className="mt-3 text-body-md text-on-surface-variant">{s.text}</p>
              {s.steps && (
                <ol className="mt-4 flex flex-wrap items-center gap-1 text-label-md font-medium" aria-label="Como ligar">
                  {s.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-1">
                      <span className="rounded-sm bg-surface-container-highest px-2 py-1">{step}</span>
                      {i < s.steps.length - 1 && <Icon name="chevron_right" className="text-[1.125rem] text-outline" />}
                    </li>
                  ))}
                </ol>
              )}
              {s.href && (
                <Button href={s.href} target="_blank" rel="noreferrer" variant="text" trailingIcon="open_in_new" className="mt-3 -ml-4">
                  Acessar o site oficial
                </Button>
              )}
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
