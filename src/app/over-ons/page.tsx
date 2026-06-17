import type { Metadata } from 'next';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export const metadata: Metadata = {
  title: 'Over MEAT STANDARD',
  description: 'Ontdek het verhaal achter MEAT STANDARD. Moderne digitale slager met eigen verwerking en slagerskwaliteit aan huis.',
};

const values = [
  {
    nr: '01',
    titel: 'Eigen verwerking',
    tekst: 'Al het vlees wordt in onze eigen slagerij verwerkt. Geen tussenhandel — direct van de producent naar onze snijbanken, naar uw deur.',
  },
  {
    nr: '02',
    titel: 'Transparante herkomst',
    tekst: 'Wij werken uitsluitend met geselecteerde producenten waarvan wij de werkwijze kennen en waarderen. Geen verrassingen in de keten.',
  },
  {
    nr: '03',
    titel: 'Vakmanschap',
    tekst: 'Jaren slagerservaring, per stuk geselecteerde producten en ambachtelijke verwerking. Dat proeft u in elk stuk vlees.',
  },
  {
    nr: '04',
    titel: 'Gekoeld thuisbezorgd',
    tekst: 'Uw bestelling wordt vakkundig verpakt op temperatuur en bezorgd op woensdag en vrijdag. Vers en betrouwbaar, elke keer.',
  },
];

export default function OverOnsPage() {
  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>

      {/* Hero */}
      <section className="py-28" style={{ backgroundColor: 'var(--charcoal)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="section-label mb-6">Over ons</p>
          <h1
            className="font-bold max-w-2xl mb-8 leading-tight"
            style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            De moderne digitale slager
          </h1>
          <div className="w-14 h-px mb-8" style={{ backgroundColor: 'var(--brass)' }} />
          <p
            className="text-lg leading-relaxed max-w-xl"
            style={{ color: 'rgba(242,234,217,0.6)', fontFamily: 'var(--font-manrope)' }}
          >
            MEAT STANDARD combineert de ambacht van de traditionele slager met het gemak van moderne e-commerce. Goed vlees. Duidelijk verhaal. Direct thuisbezorgd.
          </p>
        </div>
      </section>

      {/* Verhaal */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <p className="section-label mb-5">Het verhaal</p>
              <h2
                className="font-bold mb-6 leading-tight"
                style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)' }}
              >
                Wat is MEAT STANDARD?
              </h2>
              <div className="w-10 h-px mb-7" style={{ backgroundColor: 'var(--brass)' }} />
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: 'rgba(26,22,20,0.65)', fontFamily: 'var(--font-manrope)' }}
              >
                MEAT STANDARD is ontstaan vanuit een simpele overtuiging: goed vlees zou voor iedereen toegankelijk moeten zijn. Niet alleen voor wie toevallig naast een goede slager woont, maar voor iedereen die waarde hecht aan kwaliteit.
              </p>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: 'rgba(26,22,20,0.65)', fontFamily: 'var(--font-manrope)' }}
              >
                Wij zijn een moderne digitale slager — maar met dezelfde vakkennis, hetzelfde oog voor detail en dezelfde toewijding als de traditionele ambachtsman. Elk stuk vlees wordt persoonlijk geselecteerd en vakkundig verwerkt in onze eigen faciliteit.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: 'rgba(26,22,20,0.65)', fontFamily: 'var(--font-manrope)' }}
              >
                Van ribeye tot vleesbox, van grillworsten tot kip — ons assortiment omvat alles wat de vleesgenieter zoekt, samengesteld met kennis van zaken en geleverd met zorg.
              </p>
            </FadeIn>

            <FadeIn delay={150}>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { titel: 'Eigen slagerij', tekst: 'Alle verwerking in eigen handen. Geen tussenpartijen, volle controle over kwaliteit.' },
                  { titel: 'Geselecteerde producenten', tekst: 'Wij werken alleen met producenten waarvan wij de herkomst en werkwijze kennen.' },
                  { titel: 'Gekoeld transport', tekst: 'Vakkundig verpakt op de juiste temperatuur, bezorgd woensdag en vrijdag.' },
                ].map((item) => (
                  <div
                    key={item.titel}
                    className="p-7"
                    style={{ backgroundColor: 'var(--linnen)', borderLeft: '2px solid var(--brass)' }}
                  >
                    <h3
                      className="font-bold text-base mb-2"
                      style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)' }}
                    >
                      {item.titel}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(26,22,20,0.6)', fontFamily: 'var(--font-manrope)' }}>
                      {item.tekst}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Waarden */}
      <section className="py-24" style={{ backgroundColor: 'var(--charcoal)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="mb-14">
            <p className="section-label mb-4">Waarden</p>
            <h2
              className="font-bold"
              style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Waar wij voor staan
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ backgroundColor: 'rgba(242,234,217,0.07)' }}>
            {values.map((v) => (
              <FadeIn key={v.nr} className="p-10" style={{ backgroundColor: 'var(--charcoal)' }}>
                <p className="section-label mb-6" style={{ color: 'rgba(176,129,71,0.5)' }}>{v.nr}</p>
                <h3
                  className="font-bold text-xl mb-4"
                  style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)' }}
                >
                  {v.titel}
                </h3>
                <div className="w-8 h-px mb-4" style={{ backgroundColor: 'rgba(176,129,71,0.35)' }} />
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(242,234,217,0.5)', fontFamily: 'var(--font-manrope)' }}>
                  {v.tekst}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-8">
          <FadeIn>
            <h2
              className="font-bold max-w-md"
              style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Klaar om premium vlees te ontdekken?
            </h2>
          </FadeIn>
          <FadeIn delay={100} className="flex gap-4 flex-wrap">
            <Link href="/collecties" className="btn-primary">Bekijk assortiment</Link>
            <Link href="/contact" className="btn-outline-dark">Neem contact op</Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
