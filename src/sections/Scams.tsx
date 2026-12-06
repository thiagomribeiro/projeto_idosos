import { useState } from 'react';
import { Button, Card, Dialog, Icon, Section, Tag } from '../components';
import { scams, type Scam } from '../data/content';

export function Scams() {
  const [open, setOpen] = useState<Scam | null>(null);

  return (
    <Section
      id="golpes"
      eyebrow="Conhecendo os truques"
      eyebrowIcon="policy"
      title="Os golpes mais comuns e como desarmar cada um"
      description="Golpistas não usam armas: usam conversa e pressão. Eles tentam deixar você assustado ou animado demais para decidir sem pensar."
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {scams.map((scam) => (
          <Card as="li" key={scam.id} variant="filled" className="flex flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="flex size-12 items-center justify-center rounded-md bg-error-container text-on-error-container">
                <Icon name={scam.icon} />
              </span>
              <Tag label={scam.channel} />
            </div>
            <h3 className="mt-4 text-title-lg font-semibold">{scam.title}</h3>
            <p className="mt-2 flex-1 text-body-md text-on-surface-variant">{scam.story}</p>
            <Button variant="tonal" icon="verified_user" className="mt-6 self-start" onClick={() => setOpen(scam)}>
              Como agir
            </Button>
          </Card>
        ))}
      </ul>

      <Dialog open={open !== null} onClose={() => setOpen(null)} title={open?.title ?? ''} icon={open?.icon}>
        {open && (
          <div className="flex flex-col gap-4">
            <div className="rounded-md bg-error-container p-4 text-on-error-container">
              <p className="mb-1 flex items-center gap-2 font-semibold">
                <Icon name="dangerous" filled className="text-[1.25rem]" />O perigo
              </p>
              <p>{open.danger}</p>
            </div>
            <div className="rounded-md bg-primary-container p-4 text-on-primary-container">
              <p className="mb-1 flex items-center gap-2 font-semibold">
                <Icon name="verified_user" filled className="text-[1.25rem]" />
                Como agir
              </p>
              <p>{open.howToAct}</p>
            </div>
          </div>
        )}
      </Dialog>
    </Section>
  );
}
