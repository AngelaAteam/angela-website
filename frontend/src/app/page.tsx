export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1.5rem 3rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #f0f0f0',
      }}>
        <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', fontWeight: 300, letterSpacing: '0.05em' }}>
          Angela Bauer
        </span>
        <div style={{ display: 'flex', gap: '2.5rem', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          <a href="#consulting" style={{ color: '#0A0A0A', textDecoration: 'none' }}>Consulting</a>
          <a href="#about" style={{ color: '#0A0A0A', textDecoration: 'none' }}>Über mich</a>
          <a href="#contact" style={{ color: '#0A0A0A', textDecoration: 'none' }}>Kontakt</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '0 3rem 5rem',
        background: 'linear-gradient(160deg, #E0F2F1 0%, #ffffff 60%)',
        position: 'relative',
      }}>
        <div style={{ maxWidth: '800px' }}>
          <p style={{
            fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#00796B', marginBottom: '1.5rem', fontWeight: 400,
          }}>
            AI Consultant · Berlin
          </p>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            fontWeight: 300, lineHeight: 1.05,
            color: '#0A0A0A', marginBottom: '2rem',
          }}>
            Reingehen.<br />
            Verstehen.<br />
            <em style={{ color: '#00796B' }}>Größer machen.</em>
          </h1>
          <p style={{
            fontSize: '1.1rem', fontWeight: 300, lineHeight: 1.7,
            color: '#444', maxWidth: '540px', marginBottom: '3rem',
          }}>
            Ich analysiere wie KI konkret in Ihre Prozesse passt — und entwickle
            maßgeschneiderte Empfehlungen, die sich umsetzen lassen.
            Kein Buzzword-Bingo. Kein Copy-Paste-Framework.
          </p>
          <a href="#contact" style={{
            display: 'inline-block',
            padding: '1rem 2.5rem',
            background: '#00796B', color: '#fff',
            textDecoration: 'none', fontSize: '0.8rem',
            letterSpacing: '0.15em', textTransform: 'uppercase',
          }}>
            Gespräch vereinbaren
          </a>
        </div>
        <div style={{
          position: 'absolute', right: '3rem', bottom: '5rem',
          fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase',
          color: '#999', writingMode: 'vertical-rl',
        }}>
          Scroll
        </div>
      </section>

      {/* Social Proof */}
      <section style={{
        padding: '2rem 3rem',
        borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0',
        display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap',
      }}>
        <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#999', whiteSpace: 'nowrap' }}>
          Erfahrung aus
        </span>
        <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {['Amazon · Audible', 'Compado', 'Daylista', 'Taxfix', 'DocMorris', 'Bundestag'].map(name => (
            <span key={name} style={{ fontSize: '0.85rem', fontWeight: 400, color: '#555', letterSpacing: '0.05em' }}>
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* AI Consulting */}
      <section id="consulting" style={{ padding: '8rem 3rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
            Was ich anbiete
          </p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 300, marginBottom: '5rem', lineHeight: 1.1,
          }}>
            AI Consulting
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
            {[
              {
                nr: '01',
                title: 'Prozessanalyse',
                text: 'Ich schaue mir an, wie Ihr Unternehmen heute arbeitet — und zeige konkret, wo KI echten Unterschied macht. Keine generischen Use Cases, sondern was für Sie und Ihren Kontext passt.',
              },
              {
                nr: '02',
                title: 'Maßgeschneiderte Empfehlungen',
                text: 'Auf Basis der Analyse entwickle ich klare Handlungsempfehlungen: Welche Tools, welche Reihenfolge, welcher Aufwand — und was Sie davon realistisch erwarten können.',
              },
              {
                nr: '03',
                title: 'Team & Führung',
                text: 'KI-Einführung scheitert selten an der Technologie. Ich begleite Gründer und Führungsteams dabei, ihre Organisationen auf Veränderung vorzubereiten und Menschen mitzunehmen.',
              },
            ].map(item => (
              <div key={item.nr} style={{ borderTop: '1px solid #e0e0e0', paddingTop: '2rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#00796B', letterSpacing: '0.1em' }}>{item.nr}</span>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.8rem', fontWeight: 300,
                  margin: '0.75rem 0 1rem',
                }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: '#555', fontWeight: 300 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Über mich */}
      <section id="about" style={{ padding: '8rem 3rem', background: '#F7F7F7' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
              Über mich
            </p>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
              fontWeight: 300, lineHeight: 1.15, marginBottom: '2rem',
            }}>
              Kein vorgezeichneter<br />
              <em>Weg. Nur Ergebnisse.</em>
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', marginBottom: '1.5rem', fontWeight: 300 }}>
              Ich habe mit 16 die Schule verlassen und mir alles selbst erarbeitet —
              über Stationen in Kanada, Paraguay, Argentinien und der Schweiz bis zu
              Amazon und Audible, wo ich sieben Jahre lang digitale Kanäle aufgebaut
              und international skaliert habe.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', marginBottom: '1.5rem', fontWeight: 300 }}>
              Als Chief Revenue Officer bei Compado habe ich Revenue-Strukturen
              aufgebaut und als Co-Founderin von Daylista ein eigenes Unternehmen
              von Grund auf entwickelt. Mein Antrieb ist derselbe geblieben:
              reingehen, verstehen wie es läuft — und größer machen.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', fontWeight: 300 }}>
              Heute kombiniere ich diese operative Erfahrung mit KI — für
              Gründer, Corporate-Teams und Institutionen, die das Thema
              ernstnehmen und konkret angehen wollen.
            </p>
          </div>
          <div style={{
            background: '#E0F2F1',
            aspectRatio: '3/4',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#999', fontSize: '0.8rem', letterSpacing: '0.1em',
          }}>
            Foto folgt
          </div>
        </div>
      </section>

      {/* Referenzen */}
      <section style={{ padding: '8rem 3rem', background: '#0A0A0A' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '5rem', textAlign: 'center' }}>
            Was andere sagen
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
            <div>
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                fontWeight: 300, lineHeight: 1.6,
                color: '#fff', fontStyle: 'italic', marginBottom: '2rem',
              }}>
                &ldquo;Angela led our team through a defining workshop, charting the course for our future strategic initiatives.
                Her ability to foster collaboration and turn challenges into opportunities has significantly
                elevated our team&apos;s performance and synergy.&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '1px', height: '2rem', background: '#00796B' }} />
                <div>
                  <p style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 400 }}>Verena Hubertz</p>
                  <p style={{ color: '#666', fontSize: '0.8rem', fontWeight: 300 }}>MdB, Mitglied des Bundestages</p>
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid #222', paddingTop: '5rem' }}>
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                fontWeight: 300, lineHeight: 1.6,
                color: '#fff', fontStyle: 'italic', marginBottom: '2rem',
              }}>
                &ldquo;Angela was a tremendous asset to the Audible US team. From day one, Angela integrated quickly and seamlessly
                as if she had been a part of it for years, not days and months. Her ability to analyze the mobile marketing
                space and take actions on tracking infrastructure led to improved efficiency and growth in user acquisition.&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '1px', height: '2rem', background: '#00796B' }} />
                <div>
                  <p style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 400 }}>Brian Brassil</p>
                  <p style={{ color: '#666', fontSize: '0.8rem', fontWeight: 300 }}>Senior Director Digital Marketing, Audible US</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daylista */}
      <section style={{ padding: '8rem 3rem', borderBottom: '1px solid #f0f0f0' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '6rem', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
                Projekt
              </p>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}>
                Daylista
              </h2>
            </div>
            <div>
              <p style={{ fontSize: '1rem', lineHeight: 1.8, color: '#444', fontWeight: 300, marginBottom: '1.5rem' }}>
                Als Co-Founderin von Daylista habe ich ein D2C Women&apos;s Health Unternehmen
                von Grund auf aufgebaut — von der Produktidee bis zum skalierten Brand.
              </p>
              <a href="https://daylista.com" target="_blank" rel="noopener noreferrer" style={{
                fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#00796B', textDecoration: 'none', borderBottom: '1px solid #00796B', paddingBottom: '2px',
              }}>
                daylista.com →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Yoga */}
      <section style={{ padding: '8rem 3rem', background: '#E0F2F1' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <div style={{
            background: '#fff',
            aspectRatio: '4/3',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#999', fontSize: '0.8rem', letterSpacing: '0.1em',
          }}>
            Foto folgt
          </div>
          <div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
              Mehr als Business
            </p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300, marginBottom: '1.5rem' }}>
              <em>Yoga & Marathon.</em>
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', fontWeight: 300 }}>
              Ich bin ausgebildete Yoga-Lehrerin und Marathonläuferin.
              Ausdauer ist für mich keine Metapher — sie ist eine Eigenschaft,
              die ich im Sport genauso trainiere wie im Beruf.
              Klarer Kopf, langer Atem, konsequente Ausführung.
            </p>
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="contact" style={{ padding: '8rem 3rem' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
            Kontakt
          </p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Reden wir.
          </h2>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#555', marginBottom: '3rem', fontWeight: 300, maxWidth: '460px', margin: '0 auto 3rem' }}>
            Ob Sie wissen wollen wo KI bei Ihnen ansetzt, ob Sie ein konkretes
            Projekt haben oder einfach eine zweite Meinung brauchen —
            ich bin direkt erreichbar.
          </p>
          <a href="mailto:angela@ateam.berlin" style={{
            display: 'inline-block', padding: '1rem 2.5rem',
            background: '#00796B', color: '#fff',
            textDecoration: 'none', fontSize: '0.8rem',
            letterSpacing: '0.15em', textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}>
            angela@ateam.berlin
          </a>
          <br />
          <span style={{ fontSize: '0.85rem', color: '#999', fontWeight: 300 }}>
            +49 179 1432311 · Berlin
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '2rem 3rem',
        borderTop: '1px solid #f0f0f0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: '0.75rem', color: '#999', letterSpacing: '0.05em',
      }}>
        <span>© 2025 Angela Bauer</span>
        <span>Berlin</span>
      </footer>
    </main>
  );
}
