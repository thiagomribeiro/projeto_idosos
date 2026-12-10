import { TopAppBar, type NavItem } from './components';
import { project } from './data/content';
import { About } from './sections/About';
import { ArtificialIntelligence } from './sections/ArtificialIntelligence';
import { Emergency } from './sections/Emergency';
import { Footer } from './sections/Footer';
import { Gallery } from './sections/Gallery';
import { Hero } from './sections/Hero';
import { Materials } from './sections/Materials';
import { Pillars } from './sections/Pillars';
import { Quiz } from './sections/Quiz';
import { Scams } from './sections/Scams';
import { Shields } from './sections/Shields';

const nav: NavItem[] = [
  { href: '#sobre', label: 'O projeto', icon: 'volunteer_activism' },
  { href: '#galeria', label: 'Fotos', icon: 'photo_library' },
  { href: '#golpes', label: 'Golpes', icon: 'policy' },
  { href: '#escudos', label: 'Proteção', icon: 'shield' },
  { href: '#ia', label: 'IA', icon: 'auto_awesome' },
  { href: '#quiz', label: 'Quiz', icon: 'quiz' },
  { href: '#materiais', label: 'Materiais', icon: 'download' },
  { href: './demandante.html', label: 'Demandante', icon: 'person', featured: true },
];

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-primary px-6 py-3 text-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <TopAppBar title={project.shortTitle} items={nav} />
      <main id="conteudo">
        <Hero />
        <About />
        <Gallery />
        <Pillars />
        <Scams />
        <Shields />
        <ArtificialIntelligence />
        <Quiz />
        <Emergency />
        <Materials />
      </main>
      <Footer />
    </>
  );
}
