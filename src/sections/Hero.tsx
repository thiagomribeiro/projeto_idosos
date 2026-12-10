import { Button, Icon } from '../components';
import { asset, demandante, project } from '../data/content';

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 md:px-6 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-label-lg font-medium text-on-primary-container">
            <Icon name="school" className="text-[1.25rem]" />
            Projeto de extensão · IFSP Guarulhos
          </p>
          <h1 className="text-display-sm font-extrabold text-on-surface md:text-display-md lg:text-display-lg">
            Tecnologia com <span className="text-primary">segurança</span> e autonomia na terceira idade
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-on-surface-variant md:text-title-lg md:font-normal">
            A <strong className="text-on-surface">{project.title}</strong> levou estudantes de {project.course} até
            idosos de Guarulhos para ensinar, com calma e na prática, como aproveitar o celular e se proteger dos golpes.
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-body-lg text-on-surface-variant">
            <Icon name="edit_note" className="text-primary" />
            <span>
              Projeto de autoria de{' '}
              <a
                href={demandante.pageHref}
                className="font-semibold text-primary underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
              >
                {project.author}
              </a>
            </span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#golpes" icon="shield">
              Conhecer os golpes
            </Button>
            <Button href="#quiz" variant="tonal" icon="quiz">
              Fazer o quiz
            </Button>
            <Button href={demandante.pageHref} variant="outlined" icon="person">
              Sobre a demandante
            </Button>
          </div>
        </div>

        <div className="relative">
          <img
            src={asset('images/oficina-3.jpg')}
            alt="Idosos sentados em mesas assistem à oficina no salão da UAPIG enquanto uma estudante explica o conteúdo."
            className="aspect-[4/3] w-full rounded-xl object-cover shadow-elevation-2"
          />
          <div className="absolute -bottom-6 left-4 right-4 rounded-lg bg-tertiary-container p-4 text-on-tertiary-container shadow-elevation-2 md:left-auto md:-right-4 md:max-w-xs">
            <p className="flex items-start gap-3 text-title-md font-semibold">
              <Icon name="emoji_objects" filled className="mt-0.5" />
              Regra de ouro: {project.goldenRule}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
