import { Button, Icon } from '../components';
import { emergencySteps, project } from '../data/content';

export function Emergency() {
  return (
    <section id="emergencia" aria-labelledby="emergencia-title" className="bg-primary py-16 text-on-primary md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-label-lg font-semibold tracking-wide uppercase opacity-90">
              <Icon name="kitchen" className="text-[1.25rem]" />
              Para colar na geladeira
            </p>
            <h2 id="emergencia-title" className="text-headline-lg font-bold md:text-display-sm">
              Guia de emergência: os 4 passos de ouro
            </h2>
            <p className="mt-4 text-body-lg opacity-90">Desconfiou de uma mensagem, ligação ou cobrança? Siga estes passos.</p>
          </div>
          <Button
            variant="elevated"
            icon="print"
            onClick={() => window.print()}
            className="no-print self-start md:self-auto"
          >
            Imprimir o guia
          </Button>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {emergencySteps.map((s, i) => (
            <li key={s.title} className="rounded-xl bg-primary-container p-6 text-on-primary-container">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary text-title-lg font-bold text-on-primary">
                  {i + 1}
                </span>
                <Icon name={s.icon} className="text-[2rem]" />
              </div>
              <h3 className="mt-4 text-title-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-body-lg">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center text-title-lg font-medium">
          Você não está sozinho(a)! Na dúvida, não clique, não responda e não repasse. {project.goldenRule}
        </p>
      </div>
    </section>
  );
}
