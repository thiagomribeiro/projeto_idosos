import { TopAppBar, type NavItem } from './components';
import { demandante } from './data/content';
import { DemandanteHero } from './sections/DemandanteHero';
import { DemandanteProject } from './sections/DemandanteProject';
import { DemandanteVideo } from './sections/DemandanteVideo';
import { Footer } from './sections/Footer';

const nav: NavItem[] = [
  { href: '#sobre-demandante', label: 'O projeto', icon: 'history_edu' },
  { href: '#eixos', label: 'No dia a dia', icon: 'devices' },
  { href: '#depoimento', label: 'Depoimento', icon: 'smart_display' },
  { href: '#oficina', label: 'A oficina', icon: 'volunteer_activism' },
  { href: './index.html', label: 'Site Principal', icon: 'arrow_back', featured: true },
];

export default function DemandanteApp() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-primary px-6 py-3 text-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <TopAppBar title={demandante.shortName} brandIcon="school" items={nav} />
      <main id="conteudo">
        <DemandanteHero />
        <DemandanteProject />
        <DemandanteVideo />
      </main>
      <Footer currentPage="demandante" />
    </>
  );
}
