import { Card, Icon, Section } from '../components';
import { demandante, project } from '../data/content';

const projectFacts = [
  { icon: 'person', label: 'Demandante', value: `Professora ${demandante.shortName}` },
  { icon: 'menu_book', label: 'Projeto', value: demandante.projectTitle },
  { icon: 'calendar_month', label: 'Período', value: '2018 - em andamento' },
  { icon: 'check_circle', label: 'Situação', value: 'Em andamento' },
  { icon: 'account_balance', label: 'Instituição parceira', value: project.institution },
];

export function DemandanteProject() {
  return (
    <>
      <Section
        id="sobre-demandante"
        eyebrow="A demandante e seu projeto"
        eyebrowIcon="history_edu"
        title="Alfabetização digital para autonomia, segurança e liberdade"
        tone="container"
        description={
          <>
            Idealizado e acompanhado pela <strong className="text-on-surface">Professora {demandante.shortName}</strong>{' '}
            desde {demandante.startYear}, o projeto <strong className="text-on-surface">{demandante.projectTitle}</strong>{' '}
            oportuniza o aprendizado acolhedor e contínuo para pessoas da terceira idade.
          </>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
          <Card as="article" variant="elevated" className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/60 pb-4">
              <h3 className="flex items-center gap-2 text-headline-sm font-semibold text-on-surface">
                <Icon name="menu_book" filled className="text-primary" />
                {demandante.projectTitle}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3.5 py-1 text-label-md font-semibold text-on-primary-container">
                <Icon name="schedule" className="text-[1rem]" />
                2018 - em andamento
              </span>
            </div>

            <div className="mt-6 space-y-5 text-body-lg leading-relaxed text-on-surface-variant">
              {demandante.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === demandante.paragraphs.length - 1 ? 'font-medium text-on-surface' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-outline-variant/60 pt-5 text-label-lg">
              <Icon name="autorenew" className="text-primary" />
              <span className="text-on-surface-variant">Situação:</span>
              <strong className="text-on-surface">em andamento</strong>
            </div>
          </Card>

          <ul className="grid content-start gap-3">
            {projectFacts.map((fact) => (
              <Card as="li" key={fact.label} variant="outlined" className="flex items-start gap-4 p-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                  <Icon name={fact.icon} />
                </span>
                <span>
                  <span className="block text-label-md font-medium text-on-surface-variant uppercase">{fact.label}</span>
                  <span className="block text-title-md font-semibold text-on-surface">{fact.value}</span>
                </span>
              </Card>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="eixos"
        eyebrow="Frentes do projeto"
        eyebrowIcon="devices"
        title="A tecnologia presente em toda a rotina"
        description="A proposta reconhece que o mundo digital faz parte das decisões e tarefas diárias — muito além da tela do computador."
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {demandante.highlights.map((item) => (
            <Card as="li" key={item.title} variant="outlined" className="flex flex-col gap-3 p-6">
              <span className="flex size-12 items-center justify-center rounded-lg bg-primary-container text-on-primary-container">
                <Icon name={item.icon} />
              </span>
              <h3 className="text-title-lg font-semibold text-on-surface">{item.title}</h3>
              <p className="text-body-lg text-on-surface-variant">{item.text}</p>
            </Card>
          ))}
        </ul>
      </Section>
    </>
  );
}
