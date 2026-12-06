import { Icon } from '../components';

const linkClass =
  'state-layer -ml-3 mt-1 inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-label-lg font-medium text-inverse-primary';
import { project } from '../data/content';

export function Footer() {
  return (
    <footer className="no-print bg-inverse-surface text-inverse-on-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <p className="flex items-center gap-2 text-title-lg font-semibold">
            <Icon name="shield_lock" filled className="text-inverse-primary" />
            {project.title}
          </p>
          <p className="mt-3 text-body-md opacity-80">
            Projeto de extensão realizado por estudantes de {project.course} do {project.institution}.
          </p>
        </div>
        <div>
          <p className="text-label-lg font-semibold uppercase opacity-80">Autoria</p>
          <p className="mt-2 text-title-md">{project.author}</p>
          <p className="mt-4 text-label-lg font-semibold uppercase opacity-80">Local da oficina</p>
          <p className="mt-2 text-body-md">{project.venue}</p>
        </div>
        <div>
          <p className="text-label-lg font-semibold uppercase opacity-80">Mais informações</p>
          <div className="flex flex-col items-start">
            <a href={project.phoneHref} className={linkClass}>
              <Icon name="call" className="text-[1.25rem]" />
              {project.phone}
            </a>
            <a href="#inicio" className={linkClass}>
              <Icon name="arrow_upward" className="text-[1.25rem]" />
              Voltar ao topo
            </a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-6 text-center text-label-md opacity-70">
        © {new Date().getFullYear()} {project.title} · Autoria: {project.author} · IFSP Guarulhos
      </p>
    </footer>
  );
}
