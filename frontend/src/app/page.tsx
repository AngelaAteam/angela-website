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
          <a href="#about" style={{ color: '#0A0A0A', textDecoration: 'none' }}>About</a>
          <a href="#contact" style={{ color: '#0A0A0A', textDecoration: 'none' }}>Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '8rem 3rem 5rem',
        background: 'linear-gradient(160deg, #E0F2F1 0%, #ffffff 60%)',
        position: 'relative',
      }}>
        <div style={{ maxWidth: '800px' }}>
          <p style={{
            fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#00796B', marginBottom: '1.5rem', fontWeight: 400,
          }}>
            Growth Operations & AI — Berlin, Remote, Global
          </p>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            fontWeight: 300, lineHeight: 1.05,
            color: '#0A0A0A', marginBottom: '2rem',
          }}>
            Go in.<br />
            Understand.<br />
            <em style={{ color: '#00796B' }}>Scale it.</em>
          </h1>
          <p style={{
            fontSize: '1.05rem', fontWeight: 300, lineHeight: 1.8,
            color: '#444', maxWidth: '580px', marginBottom: '1rem',
          }}>
            Want to move faster, but the current setup won&apos;t let you?
          </p>
          <p style={{
            fontSize: '1.05rem', fontWeight: 300, lineHeight: 1.8,
            color: '#555', maxWidth: '580px', marginBottom: '1rem',
          }}>
            Too busy? Team stuck in day-to-day business? The relevant knowledge is missing?
            You need a nudge to tap into the AI productivity gain?
          </p>
          <p style={{
            fontSize: '1.05rem', fontWeight: 300, lineHeight: 1.8,
            color: '#555', maxWidth: '580px', marginBottom: '3rem',
          }}>
            That&apos;s when I come in. Together with your team — in workshops, hands-on, or on site —
            I analyse what&apos;s going on and develop a clear path forward. Goal: get to results faster.
            AI is a massive lever. But people still work together — so let&apos;s figure out the best setup and make it happen.
          </p>
          <a href="#contact" style={{
            display: 'inline-block',
            padding: '1rem 2.5rem',
            background: '#00796B', color: '#fff',
            textDecoration: 'none', fontSize: '0.8rem',
            letterSpacing: '0.15em', textTransform: 'uppercase',
          }}>
            Let&apos;s talk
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

      {/* Photo strip */}
      <div style={{ height: '50vh', overflow: 'hidden' }}>
        <img
          src="/working.jpeg"
          alt="Angela Bauer"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }}
        />
      </div>

      {/* Social Proof */}
      <section style={{
        padding: '2.5rem 3rem',
        borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '3rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#bbb', whiteSpace: 'nowrap', paddingTop: '0.5rem' }}>
            Experience from
          </span>
          <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
            {[
              { file: 'Audible_Logo.png', alt: 'Audible', height: 28 },
              { file: 'Compado_Logo.png', alt: 'Compado', height: 24 },
              { file: 'Taxfix_Logo.png', alt: 'Taxfix', height: 24 },
              { file: 'DocMorris_Logo.jpeg', alt: 'DocMorris', height: 26 },
              { file: 'Bundestag.png', alt: 'Bundestag', height: 32 },
              { file: 'Kitchenstories_Logo.png', alt: 'Kitchen Stories', height: 24 },
              { file: 'Awin_Logo.png', alt: 'Awin', height: 24 },
              { file: 'Coke_Logo.png', alt: 'Coca-Cola', height: 36 },
              { file: 'Adikteev_Logo.jpeg', alt: 'Adikteev', height: 22 },
            ].map(item => (
              <div key={item.alt} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', width: '70px' }}>
                <div style={{ height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src={`/${item.file}`}
                    alt={item.alt}
                    style={{ maxHeight: item.height, maxWidth: '70px', width: 'auto', objectFit: 'contain', filter: 'grayscale(100%)', opacity: 0.55 }}
                  />
                </div>
                <span style={{ fontSize: '0.6rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#bbb', textAlign: 'center', lineHeight: 1.3 }}>
                  {item.alt}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting */}
      <section id="consulting" style={{ padding: '8rem 3rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
            What I offer
          </p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 300, marginBottom: '1.5rem', lineHeight: 1.1,
          }}>
            The same process —
          </h2>
          <p style={{ fontSize: '1rem', color: '#555', fontWeight: 300, marginBottom: '5rem', maxWidth: '600px', lineHeight: 1.7 }}>
            across Marketing, Sales, Operations, and AI Automation.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem' }}>
            {[
              {
                nr: '01',
                title: 'Analysis',
                text: 'I look at how your organisation actually works today. What\'s running well, where things stall, where there\'s leverage. No generic frameworks — only what fits your specific context.',
              },
              {
                nr: '02',
                title: 'Tailored Recommendations',
                text: 'Based on the analysis, I develop clear, actionable recommendations: what to do, in what order, at what cost — and what you can realistically expect.',
              },
              {
                nr: '03',
                title: 'Execution',
                text: 'I don\'t stop at recommendations. I work with your team to apply them — and take an active role in implementation when that\'s what you need.',
              },
              {
                nr: '04',
                title: 'Teams & Leadership',
                text: 'Change rarely fails because of strategy or tools. It fails because people aren\'t brought along. I help leaders prepare their organisations and keep teams aligned throughout.',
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

      {/* About */}
      <section id="about" style={{ padding: '8rem 3rem', background: '#F7F7F7' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
              About
            </p>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
              fontWeight: 300, lineHeight: 1.15, marginBottom: '2rem',
            }}>
              No prescribed path.<br />
              <em>Just results.</em>
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', marginBottom: '1.5rem', fontWeight: 300 }}>
              You know your business. What you might need is an outside perspective and the capacity
              to act on it. I work with your team to sharpen the levers — and deliver value where it counts,
              whether that&apos;s reducing CACs, growing your funnel, or building the structure that makes your team work.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', marginBottom: '1.5rem', fontWeight: 300 }}>
              I worked my way up from marketing manager into top positions across account management, sales,
              and marketing. Seven years at Amazon and Audible, building and scaling digital channels internationally —
              from the German market to leading mobile marketing across global teams, including an international
              assignment in New York.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', marginBottom: '1.5rem', fontWeight: 300 }}>
              As Chief Revenue Officer at Compado, I built the revenue structure from scratch in a global,
              remote-first company. As Co-Founder of Daylista, I built a company from the ground up.
              As a strategic advisor, I&apos;ve worked with scale-ups like Taxfix and DocMorris, and with
              members of the German Bundestag.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', fontWeight: 300 }}>
              International environments shaped how I work — from Canada, Paraguay, Argentina and Switzerland
              to Berlin and New York. The drive has always been the same: come in, understand how it works,
              and make it bigger.
            </p>
          </div>
          <div style={{ aspectRatio: '3/4', overflow: 'hidden' }}>
            <img
              src="/portrait.jpeg"
              alt="Angela Bauer"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section style={{ padding: '8rem 3rem', background: '#0A0A0A' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '5rem', textAlign: 'center' }}>
            What others say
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
                  <p style={{ color: '#666', fontSize: '0.8rem', fontWeight: 300 }}>Member of the German Bundestag</p>
                </div>
              </div>
            </div>
            {[
              {
                quote: "Angela was a tremendous asset to the Audible US team. From day one, she integrated quickly and seamlessly as if she had been a part of it for years, not days and months. Her ability to analyse the mobile marketing space and take actions on tracking infrastructure led to improved efficiency and growth in user acquisition.",
                name: "Brian Brassil",
                title: "Senior Director Digital Marketing, Audible US",
              },
              {
                quote: "Angela led an internal assignment at Audible US, managing 3rd party media. By scrutinising campaign activities, she was able to drive efficiency, reducing the SAC and improving metrics. She integrates seamlessly with the broader US Marketing team and was an excellent collaborator across agency partners and internal stakeholders. She levelled up the work in the US and brought new perspective and learning to the team.",
                name: "Danielle Smith",
                title: "Audible US",
              },
              {
                quote: "Angela's leadership was marked by her exceptional ability to drive business development and online marketing to new heights. Her strategic prowess and unwavering dedication made her an invaluable asset to our team, and her impressive track record speaks volumes about her capabilities as a leader.",
                name: "Emanuel Hoch",
                title: "Compado",
              },
              {
                quote: "Angela was very effective at getting us to results quickly across a range of marketing obstacles — from scoping the challenges, upgrading our media planning and buying, auditing our ad tech infrastructure and reporting, to guiding us to the right hires. It is always recommended working with Angela if you need to raise your standards.",
                name: "Alexander Beresford",
                title: "Client",
              },
            ].map((item, i) => (
              <div key={i} style={{ borderTop: '1px solid #222', paddingTop: '5rem' }}>
                <p style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                  fontWeight: 300, lineHeight: 1.6,
                  color: '#fff', fontStyle: 'italic', marginBottom: '2rem',
                }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '1px', height: '2rem', background: '#00796B' }} />
                  <div>
                    <p style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 400 }}>{item.name}</p>
                    <p style={{ color: '#666', fontSize: '0.8rem', fontWeight: 300 }}>{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daylista */}
      <section style={{ padding: '8rem 3rem', borderBottom: '1px solid #f0f0f0' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '6rem', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
                Venture
              </p>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}>
                Daylista
              </h2>
            </div>
            <div>
              <p style={{ fontSize: '1rem', lineHeight: 1.8, color: '#444', fontWeight: 300, marginBottom: '1.5rem' }}>
                As Co-Founder of Daylista, we built a D2C women&apos;s health company from scratch on an AI-first setup —
                from product concept to brand. My focus: marketing, brand, P&amp;L, and the digital assessment tool
                that guides women through their health journey.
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

      {/* Beyond Business */}
      <section style={{ padding: '8rem 3rem', background: '#E0F2F1' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <div style={{ background: '#fff', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img
              src="/sport.jpg"
              alt="Angela Bauer — Yoga & Marathon"
              style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
            />
          </div>
          <div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
              Beyond business
            </p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300, marginBottom: '1.5rem' }}>
              <em>Lift. Sweat. Smile. Repeat.</em>
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', fontWeight: 300, marginBottom: '1.5rem' }}>
              I&apos;m a certified yoga teacher and teach occasionally at retreats. Marathon running gives me
              structure and the kind of challenge I keep coming back to. I recently picked up calisthenics —
              being a beginner again keeps me grounded.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#444', fontWeight: 300 }}>
              None of this is metaphor. It&apos;s how I train clear thinking, the long game, and consistent execution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: '8rem 3rem' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00796B', marginBottom: '1rem' }}>
            Contact
          </p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Let&apos;s talk.
          </h2>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: '#555', fontWeight: 300, maxWidth: '480px', margin: '0 auto 3rem' }}>
            Whether you have a concrete project, need a second opinion, or want to figure out where
            the next leverage is — I&apos;m directly reachable. I believe in bottom-up processes and
            execution that gets you to the goal. Let&apos;s see how AI can contribute to an efficient setup.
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
