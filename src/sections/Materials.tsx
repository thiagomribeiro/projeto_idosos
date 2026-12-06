import { Button, Card, Icon, Section, Tag } from '../components';
import { materials } from '../data/content';

export function Materials() {
  return (
    <Section
      id="materiais"
      eyebrow="Para levar para casa"
      eyebrowIcon="download"
      title="Materiais da oficina"
      description="Baixe as apostilas e o quiz para estudar com calma, imprimir ou compartilhar com quem você gosta."
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {materials.map((m) => (
          <Card as="li" key={m.title} variant="outlined" className="flex flex-col p-6">
            <div className="flex items-start justify-between">
              <Icon name={m.icon} className="text-[2.5rem] text-primary" />
              <Tag label={m.format} icon="description" />
            </div>
            <h3 className="mt-4 text-title-lg font-semibold">{m.title}</h3>
            <p className="mt-2 flex-1 text-body-md text-on-surface-variant">{m.text}</p>
            <Button href={m.href} download variant="outlined" icon="download" className="mt-6 self-start">
              Baixar
            </Button>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
