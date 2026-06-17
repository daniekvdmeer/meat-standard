import type { Metadata } from 'next';
import FadeIn from '@/components/FadeIn';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Neem contact op met MEAT STANDARD. Voor vragen over bestellingen, producten of samenwerking.',
};

export default function ContactPage() {
  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>

      {/* Hero */}
      <section className="py-24" style={{ backgroundColor: 'var(--charcoal)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="section-label mb-5">Contact</p>
          <h1
            className="font-bold max-w-xl leading-tight"
            style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Neem contact op
          </h1>
          <div className="w-12 h-px mt-7" style={{ backgroundColor: 'var(--brass)' }} />
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Formulier */}
            <FadeIn>
              <p className="section-label mb-6">Stuur een bericht</p>
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className="block text-xs tracking-[0.15em] uppercase mb-2"
                      style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}
                    >
                      Naam
                    </label>
                    <input
                      type="text"
                      placeholder="Uw naam"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs tracking-[0.15em] uppercase mb-2"
                      style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}
                    >
                      Telefoonnummer
                    </label>
                    <input
                      type="tel"
                      placeholder="+31 6 00 00 00 00"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-xs tracking-[0.15em] uppercase mb-2"
                    style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}
                  >
                    E-mailadres
                  </label>
                  <input
                    type="email"
                    placeholder="uw@emailadres.nl"
                    className="form-input"
                  />
                </div>

                <div>
                  <label
                    className="block text-xs tracking-[0.15em] uppercase mb-2"
                    style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}
                  >
                    Onderwerp
                  </label>
                  <select className="form-input" defaultValue="">
                    <option value="" disabled>Kies een onderwerp</option>
                    <option value="bestelling">Vraag over bestelling</option>
                    <option value="product">Vraag over product</option>
                    <option value="bezorging">Bezorging</option>
                    <option value="samenwerking">Samenwerking</option>
                    <option value="overig">Overig</option>
                  </select>
                </div>

                <div>
                  <label
                    className="block text-xs tracking-[0.15em] uppercase mb-2"
                    style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}
                  >
                    Bericht
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Uw bericht..."
                    className="form-input resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary self-start">
                  Verstuur bericht
                </button>
              </form>
            </FadeIn>

            {/* Contact info */}
            <FadeIn delay={150}>
              <p className="section-label mb-6">Directe contactgegevens</p>

              <div className="flex flex-col gap-8">
                <div
                  className="p-7"
                  style={{ backgroundColor: 'var(--linnen)', borderLeft: '2px solid var(--brass)' }}
                >
                  <p
                    className="font-bold mb-1"
                    style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)' }}
                  >
                    E-mail
                  </p>
                  <a
                    href="mailto:info@vandermeervleeswaren.nl"
                    className="text-sm"
                    style={{ color: 'var(--brass)', fontFamily: 'var(--font-manrope)' }}
                  >
                    info@vandermeervleeswaren.nl
                  </a>
                </div>

                <div
                  className="p-7"
                  style={{ backgroundColor: 'var(--linnen)', borderLeft: '2px solid var(--brass)' }}
                >
                  <p
                    className="font-bold mb-1"
                    style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)' }}
                  >
                    Bezorging
                  </p>
                  <p className="text-sm" style={{ color: 'rgba(26,22,20,0.6)', fontFamily: 'var(--font-manrope)' }}>
                    Woensdag & vrijdag<br />
                    Besteldeadline: maandag 12:00
                  </p>
                </div>

                <div
                  className="p-7"
                  style={{ backgroundColor: 'var(--linnen)', borderLeft: '2px solid var(--brass)' }}
                >
                  <p
                    className="font-bold mb-3"
                    style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)' }}
                  >
                    Veelgestelde vragen
                  </p>
                  <div className="flex flex-col gap-3">
                    {[
                      'Hoe lang duurt bezorging?',
                      'Kan ik een bestelling wijzigen?',
                      'Zijn er minimale afnamehoeveelheden?',
                    ].map((q) => (
                      <p
                        key={q}
                        className="text-sm"
                        style={{ color: 'rgba(26,22,20,0.6)', fontFamily: 'var(--font-manrope)' }}
                      >
                        → {q}
                      </p>
                    ))}
                  </div>
                </div>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}
                >
                  Wij streven ernaar uw bericht binnen 1 werkdag te beantwoorden. Voor dringende vragen over een lopende bestelling, neem direct contact op via e-mail.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
