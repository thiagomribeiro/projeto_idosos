import { Card, Icon, Section } from '../components';
import { pillars, warningSigns } from '../data/content';

export function Pillars() {
  return (
    <Section
      id="pilares"
      eyebrow="Para começar"
      eyebrowIcon="foundation"
      title="Os 3 pilares da segurança digital"
      tone="container"
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Card as="li" key={p.title} variant="elevated" className="flex flex-col gap-4 p-6">
            <span className="flex size-14 items-center justify-center rounded-lg bg-primary text-on-primary">
              <Icon name={p.icon} className="text-[2rem]" />
            </span>
            <h3 className="text-title-lg font-semibold">
              <span className="text-primary">{i + 1}.</span> {p.title}
            </h3>
            <p className="text-body-lg text-on-surface-variant">{p.text}</p>
          </Card>
        ))}
      </ul>

      <h3 className="mt-14 mb-6 flex items-center gap-2 text-headline-sm font-semibold">
        <Icon name="warning" filled className="text-error" />
        Sinais de alerta em mensagens
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {warningSigns.map((s) => (
          <Card as="li" key={s.title} variant="outlined" className="p-5">
            <Icon name={s.icon} className="text-[2rem] text-error" />
            <h4 className="mt-3 text-title-md font-semibold">{s.title}</h4>
            <p className="mt-2 text-body-md text-on-surface-variant">{s.text}</p>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
