import { Carousel, Section } from '../components';
import { gallery } from '../data/content';

export function Gallery() {
  return (
    <Section
      id="galeria"
      eyebrow="Como foi"
      eyebrowIcon="photo_library"
      title="O dia da oficina presencial"
      description="Palestra, dúvidas tiradas no próprio celular de cada participante e muita conversa. Use as setas para ver as fotos."
    >
      <Carousel items={gallery} label="Fotos da oficina" className="mx-auto max-w-5xl" />
    </Section>
  );
}
