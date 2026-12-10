import { Button, Card, Section } from '../components';
import { demandante, project } from '../data/content';

export function DemandanteVideo() {
  const { video } = demandante;

  return (
    <>
      <Section
        id="depoimento"
        eyebrow="Relato em vídeo"
        eyebrowIcon="smart_display"
        title={video.title}
        tone="container"
        description={video.description}
      >
        <Card variant="elevated" className="mx-auto max-w-4xl overflow-hidden">
          <div className="aspect-video w-full bg-black">
            {video.localSrc ? (
              <video
                id="video-depoimento"
                controls
                preload="metadata"
                className="h-full w-full object-contain"
              >
                <source src={video.localSrc} type="video/mp4" />
                Seu navegador não suporta a reprodução de vídeo.
              </video>
            ) : (
              <iframe
                id="iframe-depoimento"
                src={video.embedUrl}
                title={video.title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="h-full w-full border-0"
              />
            )}
          </div>

          <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center md:p-6">
            <div>
              <p className="text-title-md font-semibold text-on-surface">
                Depoimento — Professora {demandante.shortName}
              </p>
              <p className="mt-1 text-body-md text-on-surface-variant">
                Projeto {demandante.projectTitle} ({demandante.period})
              </p>
            </div>
            <Button
              id="btn-abrir-depoimento-drive"
              href={video.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              icon="open_in_new"
              className="shrink-0"
            >
              Assistir no Google Drive
            </Button>
          </div>
        </Card>
      </Section>

      <Section
        id="oficina"
        eyebrow="Na prática"
        eyebrowIcon="shield_lock"
        title="Acesse o site principal da oficina"
        description={`Explore os conteúdos práticos preparados pelos estudantes de ${project.course} a partir da demanda da Professora ${demandante.shortName}: guia de golpes, escudos de proteção, Inteligência Artificial, quiz interativo e apostilas para download.`}
      >
        <Card variant="filled" className="flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center md:p-8">
          <div className="max-w-2xl">
            <h3 className="text-headline-sm font-semibold text-on-surface">{project.title}</h3>
            <p className="mt-2 text-body-lg text-on-surface-variant">
              Realizada na {project.venue}, com materiais gratuitos pensados especialmente para leitura fácil e
              consulta no dia a dia.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button id="btn-cta-ir-index" href={demandante.homeHref} icon="shield_lock" trailingIcon="arrow_forward">
              Ir para a página principal
            </Button>
            <Button id="btn-cta-materiais" href={`${demandante.homeHref}#materiais`} variant="tonal" icon="download">
              Ver apostilas
            </Button>
          </div>
        </Card>
      </Section>
    </>
  );
}
