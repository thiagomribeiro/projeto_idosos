import { Button, Icon, Tag } from '../components';
import { asset, demandante, project } from '../data/content';

export function DemandanteHero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 md:px-6 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Tag label="2018 - em andamento" icon="calendar_month" />
            <Tag
              label={`Situação: ${demandante.status.toLowerCase()}`}
              icon="autorenew"
              className="bg-primary-container text-on-primary-container"
            />
          </div>

          <h1 className="text-display-sm font-extrabold text-on-surface md:text-display-md lg:text-display-lg">
            Introdução às <span className="text-primary">Tecnologias</span> para Idosos
          </h1>

          <p className="mt-6 max-w-xl text-body-lg text-on-surface-variant md:text-title-lg md:font-normal">
            Conheça a iniciativa idealizada pela demandante{' '}
            <strong className="text-on-surface">Professora {demandante.shortName}</strong>, voltada à alfabetização
            digital para que pessoas idosas conquistem liberdade, comunicação e autonomia no uso das tecnologias do dia
            a dia.
          </p>

          <p className="mt-4 flex items-center gap-2 text-body-lg text-on-surface-variant">
            <Icon name="school" className="text-primary" />
            <span>{project.institution}</span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button id="btn-hero-depoimento" href="#depoimento" icon="play_circle">
              Assistir ao depoimento
            </Button>
            <Button id="btn-hero-sobre-projeto" href="#sobre-demandante" variant="tonal" icon="article">
              Ler sobre o projeto
            </Button>
            <Button id="btn-hero-voltar-index" href={demandante.homeHref} variant="outlined" icon="arrow_back">
              Voltar à oficina principal
            </Button>
          </div>
        </div>

        <div className="relative">
          <img
            src={asset('images/oficina-1.jpg')}
            alt="Atendimento individualizado aos participantes da terceira idade durante oficina de tecnologia."
            className="aspect-[4/3] w-full rounded-xl object-cover shadow-elevation-2"
          />
          <div className="mt-4 rounded-lg bg-tertiary-container p-4 text-on-tertiary-container shadow-elevation-2 md:absolute md:-right-4 md:-bottom-6 md:mt-0 md:max-w-sm">
            <p className="flex items-start gap-3 text-title-md font-semibold">
              <Icon name="person" filled className="mt-0.5" />
              <span>
                Demandante: Professora {demandante.shortName} · Projeto ativo desde {demandante.startYear}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
