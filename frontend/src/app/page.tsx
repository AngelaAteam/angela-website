import { client } from '@/lib/sanity'

// Fetch content from Sanity — falls back to hardcoded defaults if unavailable
async function getPageData() {
  if (!client) {
    return {}
  }

  try {
    const data = await client.fetch(
      `*[_type == "page"][0]{
        heroTagline, heroPara1, heroPara2, heroPara3,
        services[]{nr, title, text},
        aboutPara1, aboutPara2, aboutPara3, aboutPara4,
        testimonials[]{quote, name, jobTitle},
        contactEmail, contactPhone
      }`,
      {},
      { next: { revalidate: 3600 } }
    )
    return data || {}
  } catch {
    return {}
  }
}

export default async function Home() {
  const d = await getPageData()

  // ── Fallbacks ───────────────────────────────────────────────────────────
  const heroTagline = d.heroTagline ?? 'Growth Operations & AI — Berlin, Remote, Global'
  const heroPara1   = d.heroPara1   ?? "Want to move faster, but the current setup won't let you?"
  const heroPara2   = d.heroPara2   ?? "Too busy? Team stuck in day-to-day business? The relevant knowledge is missing? You need a nudge to tap into the AI productivity gain?"
  const heroPara3   = d.heroPara3   ?? "That's when I come in. Together with your team — in workshops, hands-on, or on site — I analyse what's going on and develop a clear path forward. Goal: get to results faster. AI is a massive lever. But people still work together — so let's figure out the best setup and make it happen."

  const services = d.services ?? [
    { nr: '01', title: 'Analysis', text: "I look at how your organisation actually works today. What's running well, where things stall, where there's leverage. No generic frameworks — only what fits your specific context." },
    { nr: '02', title: 'Tailored Recommendations', text: "Based on the analysis, I develop clear, actionable recommendations: what to do, in what order, at what cost — and what you can realistically expect." },
    { nr: '03', title: 'Execution', text: "I don't stop at recommendations. I work with your team to apply them — and take an active role in implementation when that's what you need." },
    { nr: '04', title: 'Teams & Leadership', text: "Change rarely fails because of strategy or tools. It fails because people aren't brought along. I help leaders prepare their organisations and keep teams aligned throughout." },
  ]

  const aboutPara1 = d.aboutPara1 ?? "You know your business. What you might need is an outside perspective and the capacity to act on it. I work with your team to sharpen the levers — and deliver value where it counts, whether that's reducing CACs, growing your funnel, or building the structure that makes your team work."
  const aboutPara2 = d.aboutPara2 ?? "I worked my way up from marketing manager into top positions across account management, sales, and marketing. Seven years at Amazon and Audible, building and scaling digital channels internationally — from the German market to leading mobile marketing across global teams, including an international assignment in New York."
  const aboutPara3 = d.aboutPara3 ?? "As Chief Revenue Officer at Compado, I built the revenue structure from scratch in a global, remote-first company. As Co-Founder of Daylista, I built a company from the ground up. As a strategic advisor, I've worked with scale-ups like Taxfix and DocMorris, and with members of the German Bundestag."
  const aboutPara4 = d.aboutPara4 ?? "International environments shaped how I work — from Canada, Paraguay, Argentina and Switzerland to Berlin and New York. The drive has always been the same: come in, understand how it works, and make it bigger."

  const testimonials = d.testimonials ?? [
    { quote: "Angela led our team through a defining workshop, charting the course for our future strategic initiatives. Her ability to foster collaboration and turn challenges into opportunities has significantly elevated our team's performance and synergy.", name: 'Verena Hubertz', jobTitle: 'Member of the German Bundestag' },
    { quote: "Angela was a tremendous asset to the Audible US team. From day one, she integrated quickly and seamlessly as if she had been a part of it for years, not days and months. Her ability to analyse the mobile marketing space and take actions on tracking infrastructure led to improved efficiency and growth in user acquisition.", name: 'Brian Brassil', jobTitle: 'Senior Director Digital Marketing, Audible US' },
    { quote: "Angela led an internal assignment at Audible US, managing 3rd party media. By scrutinising campaign activities, she was able to drive efficiency, reducing the SAC and improving metrics. She integrates seamlessly with the broader US Marketing team and was an excellent collaborator across agency partners and internal stakeholders.", name: 'Danielle Smith', jobTitle: 'Audible US' },
    { quote: "Angela's leadership was marked by her exceptional ability to drive business development and online marketing to new heights. Her strategic prowess and unwavering dedication made her an invaluable asset to our team, and her impressive track record speaks volumes about her capabilities as a leader.", name: 'Emanuel Hoch', jobTitle: 'Compado' },
    { quote: "Angela was very effective at getting us to results quickly across a range of marketing obstacles — from scoping the challenges, upgrading our media planning and buying, auditing our ad tech infrastructure and reporting, to guiding us to the right hires. It is always recommended working with Angela if you need to raise your standards.", name: 'Alexander Beresford', jobTitle: 'Client' },
  ]

  const contactEmail = d.contactEmail ?? 'angela@ateam.berlin'
  const contactPhone = d.contactPhone ?? '+49 179 1432311'

  return (
    <main>
      {/* Navigation */}
      <nav className="site-nav">
        <span className="site-nav__brand">Angela Bauer</span>
        <div className="site-nav__links">
          <a href="#consulting">Consulting</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">{heroTagline}</p>
          <h1 className="hero__title">
            Go in.<br />
            Understand.<br />
            <em className="hero__highlight">Scale it.</em>
          </h1>
          <p className="hero__text">{heroPara1}</p>
          <p className="hero__text">{heroPara2}</p>
          <p className="hero__text" style={{ marginBottom: '3rem' }}>{heroPara3}</p>
          <a href="#contact" className="hero__cta">Let&apos;s talk</a>
        </div>
        <div className="hero__scroll">Scroll</div>
      </section>

      {/* Photo strip */}
      <div className="photo-strip">
        <img
          src="/office.JPG"
          alt="Angela Bauer"
          className="photo-strip__image"
        />
      </div>

      {/* Social Proof */}
      <section className="section section--border">
        <div className="section__container">
          <div className="logo-section__row">
            <span className="section-heading" style={{ color: '#bbb', fontSize: '0.65rem', whiteSpace: 'nowrap', paddingTop: '0.5rem' }}>
              Experience from
            </span>
            <div className="logo-section__logos">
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
                <div key={item.alt} className="logo-card">
                  <div className="logo-card__image">
                    <img
                      src={`/${item.file}`}
                      alt={item.alt}
                    />
                  </div>
                  <span className="logo-card__label">{item.alt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consulting */}
      <section id="consulting" className="section">
        <div className="section__container">
          <p className="section-heading">What I offer</p>
          <h2 className="section-title">The same process —</h2>
          <p className="section-text">across Marketing, Sales, Operations, and AI Automation.</p>
          <div className="services-grid">
            {services.map((item: { nr: string; title: string; text: string }) => (
              <div key={item.nr} className="service-card">
                <span className="section-heading" style={{ marginBottom: '0.75rem', fontSize: '0.7rem' }}>{item.nr}</span>
                <h3 className="service-title">{item.title}</h3>
                <p className="service-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section" style={{ background: '#F7F7F7' }}>
        <div className="section__container about-grid">
          <div>
            <p className="section-heading">About</p>
            <h2 className="section-title">
              No prescribed path.<br />
              <em className="hero__highlight">Just results.</em>
            </h2>
            {[aboutPara1, aboutPara2, aboutPara3, aboutPara4].map((para, i) => (
              <p className="about-paragraph" key={i}>{para}</p>
            ))}
          </div>
          <div className="about-image">
            <img
              src="/portrait.jpeg"
              alt="Angela Bauer"
            />
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="section" style={{ background: '#0A0A0A' }}>
        <div className="section__container" style={{ maxWidth: '900px' }}>
          <p className="section-heading" style={{ color: '#00796B', marginBottom: '5rem', textAlign: 'center' }}>
            What others say
          </p>
          <div className="testimonial-list">
            {testimonials.map((item: { quote: string; name: string; jobTitle: string }, i: number) => (
              <div key={i} className="testimonial-item">
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <div className="testimonial-meta">
                  <div className="testimonial-meta__line" />
                  <div className="testimonial-meta__text">
                    <p>{item.name}</p>
                    <p>{item.jobTitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daylista */}
      <section className="section section--border">
        <div className="section__container">
          <div className="two-column">
            <div>
              <p className="section-heading">Venture</p>
              <h2 className="section-title">Daylista</h2>
            </div>
            <div>
              <p className="about-paragraph">
                As Co-Founder of Daylista, we built a D2C women&apos;s health company from scratch on an AI-first setup —
                from product concept to brand. My focus: marketing, brand, P&amp;L, and the digital assessment tool
                that guides women through their health journey.
              </p>
              <a href="https://daylista.com" target="_blank" rel="noopener noreferrer" className="contact-section__cta" style={{ background: 'transparent', color: 'var(--petrol)', borderBottom: '1px solid var(--petrol)', paddingBottom: '2px', display: 'inline-block' }}>
                daylista.com →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond Business */}
      <section className="section" style={{ background: '#E0F2F1' }}>
        <div className="section__container two-column">
          <div className="feature-image">
            <img
              src="/sport.jpg"
              alt="Angela Bauer — Yoga & Marathon"
            />
          </div>
          <div>
            <p className="section-heading">Beyond business</p>
            <h2 className="section-title"><em>Lift. Sweat. Smile. Repeat.</em></h2>
            <p className="about-paragraph">
              I&apos;m a certified yoga teacher and teach occasionally at retreats. Marathon running gives me
              structure and the kind of challenge I keep coming back to. I recently picked up calisthenics —
              being a beginner again keeps me grounded.
            </p>
            <p className="about-paragraph">
              None of this is metaphor. It&apos;s how I train clear thinking, the long game, and consistent execution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="contact-section__inner">
          <p className="section-heading">Contact</p>
          <h2 className="section-title">Let&apos;s talk.</h2>
          <p className="section-text">
            Whether you have a concrete project, need a second opinion, or want to figure out where
            the next leverage is — I&apos;m directly reachable. I believe in bottom-up processes and
            execution that gets you to the goal. Let&apos;s see how AI can contribute to an efficient setup.
          </p>
          <a href={`mailto:${contactEmail}`} className="contact-section__cta">{contactEmail}</a>
          <span className="contact-section__meta">{contactPhone} · Berlin</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <span>© 2025 Angela Bauer</span>
        <span>Berlin</span>
      </footer>
    </main>
  )
}
