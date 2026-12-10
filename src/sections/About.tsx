import { Button, Card, Icon, Section } from '../components';
import { demandante, project } from '../data/content';

const facts = [
  { icon: 'location_on', label: 'Local', value: project.venue },
  { icon: 'schedule', label: 'Carga horária', value: project.workload },
  { icon: 'school', label: 'Realização', value: `Estudantes de ${project.course} do ${project.institution}` },
  { icon: 'edit_note', label: 'Autoria', value: project.author },
];

export function About() {
  return (
    <Section
      id="sobre"
      eyebrow="O projeto"
      eyebrowIcon="volunteer_activism"
      title="Construindo conhecimento de forma leve e interativa"
      tone="container"
      description={
        <>
          O projeto de extensão, de autoria de <strong className="text-on-surface">{project.author}</strong>, nasceu para
          aproximar a universidade da comunidade: estudantes do IFSP Guarulhos prepararam apostilas, uma palestra e um
          quiz para que pessoas da terceira idade usem a internet com confiança, falem com a família e resolvam a vida no
          celular sem cair em golpes.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card variant="filled" className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <h3 className="flex items-center gap-2 text-headline-sm font-semibold">
              <Icon name="favorite" filled className="text-primary" />O lado bom da internet
            </h3>
            <p className="mt-4 text-body-lg text-on-surface-variant">
              Graças ao celular é possível fazer chamadas de vídeo com quem mora longe, receber fotos dos netos, ouvir as
              músicas da juventude e evitar filas para pagar contas. É independência!
            </p>
            <p className="mt-4 text-body-lg text-on-surface-variant">
              <strong className="text-on-surface">Perguntar não ofende e não quebra o aparelho.</strong> Usar o celular é
              como atravessar uma rua movimentada: não precisamos ter medo, só os cuidados certos.
            </p>
          </div>
          <div className="mt-8 border-t border-outline-variant/60 pt-6">
            <p className="mb-3 text-label-lg font-medium text-on-surface">
              Esta oficina integra o projeto <strong>{demandante.projectTitle}</strong> ({demandante.period}), conduzido
              pela {demandante.name}.
            </p>
            <Button href={demandante.pageHref} variant="tonal" icon="smart_display" trailingIcon="arrow_forward">
              Conhecer a demandante e ver depoimento
            </Button>
          </div>
        </Card>
        <ul className="grid gap-3">
          {facts.map((fact) => (
            <Card as="li" key={fact.label} variant="outlined" className="flex items-start gap-4 p-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                <Icon name={fact.icon} />
              </span>
              <span>
                <span className="block text-label-md font-medium text-on-surface-variant uppercase">{fact.label}</span>
                <span className="block text-title-md font-semibold">{fact.value}</span>
              </span>
            </Card>
          ))}
        </ul>
      </div>
    </Section>
  );
}
