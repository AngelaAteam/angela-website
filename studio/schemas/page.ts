import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'page',
  title: 'Homepage',
  type: 'document',
  groups: [
    { name: 'hero', title: '① Hero' },
    { name: 'consulting', title: '② Consulting' },
    { name: 'about', title: '③ Über mich' },
    { name: 'testimonials', title: '④ Testimonials' },
    { name: 'contact', title: '⑤ Kontakt' },
  ],
  fields: [
    // ── HERO ──────────────────────────────────────────────
    defineField({
      name: 'heroTagline',
      title: 'Tagline (kleine Zeile über der Überschrift)',
      type: 'string',
      group: 'hero',
      description: 'z.B. "Growth Operations & AI — Berlin, Remote, Global"',
      initialValue: 'Growth Operations & AI — Berlin, Remote, Global',
    }),
    defineField({
      name: 'heroPara1',
      title: 'Hero Text — Satz 1',
      type: 'text',
      rows: 2,
      group: 'hero',
      initialValue: 'Want to move faster, but the current setup won\'t let you?',
    }),
    defineField({
      name: 'heroPara2',
      title: 'Hero Text — Satz 2',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue: 'Too busy? Team stuck in day-to-day business? The relevant knowledge is missing? You need a nudge to tap into the AI productivity gain?',
    }),
    defineField({
      name: 'heroPara3',
      title: 'Hero Text — Satz 3',
      type: 'text',
      rows: 4,
      group: 'hero',
      initialValue: 'That\'s when I come in. Together with your team — in workshops, hands-on, or on site — I analyse what\'s going on and develop a clear path forward. Goal: get to results faster. AI is a massive lever. But people still work together — so let\'s figure out the best setup and make it happen.',
    }),

    // ── CONSULTING ────────────────────────────────────────
    defineField({
      name: 'services',
      title: 'Consulting — 4 Leistungen',
      type: 'array',
      group: 'consulting',
      of: [
        {
          type: 'object',
          preview: {
            select: { title: 'title' },
          },
          fields: [
            { name: 'nr', title: 'Nummer (z.B. 01)', type: 'string' },
            { name: 'title', title: 'Titel', type: 'string' },
            { name: 'text', title: 'Beschreibung', type: 'text', rows: 4 },
          ],
        },
      ],
      initialValue: [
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
      ],
    }),

    // ── ABOUT ─────────────────────────────────────────────
    defineField({
      name: 'aboutPara1',
      title: 'Über mich — Absatz 1',
      type: 'text',
      rows: 4,
      group: 'about',
      initialValue: 'You know your business. What you might need is an outside perspective and the capacity to act on it. I work with your team to sharpen the levers — and deliver value where it counts, whether that\'s reducing CACs, growing your funnel, or building the structure that makes your team work.',
    }),
    defineField({
      name: 'aboutPara2',
      title: 'Über mich — Absatz 2',
      type: 'text',
      rows: 4,
      group: 'about',
      initialValue: 'I worked my way up from marketing manager into top positions across account management, sales, and marketing. Seven years at Amazon and Audible, building and scaling digital channels internationally — from the German market to leading mobile marketing across global teams, including an international assignment in New York.',
    }),
    defineField({
      name: 'aboutPara3',
      title: 'Über mich — Absatz 3',
      type: 'text',
      rows: 4,
      group: 'about',
      initialValue: 'As Chief Revenue Officer at Compado, I built the revenue structure from scratch in a global, remote-first company. As Co-Founder of Daylista, I built a company from the ground up. As a strategic advisor, I\'ve worked with scale-ups like Taxfix and DocMorris, and with members of the German Bundestag.',
    }),
    defineField({
      name: 'aboutPara4',
      title: 'Über mich — Absatz 4',
      type: 'text',
      rows: 4,
      group: 'about',
      initialValue: 'International environments shaped how I work — from Canada, Paraguay, Argentina and Switzerland to Berlin and New York. The drive has always been the same: come in, understand how it works, and make it bigger.',
    }),

    // ── TESTIMONIALS ──────────────────────────────────────
    defineField({
      name: 'testimonials',
      title: 'Testimonials — Zitate',
      type: 'array',
      group: 'testimonials',
      of: [
        {
          type: 'object',
          preview: {
            select: { title: 'name', subtitle: 'jobTitle' },
          },
          fields: [
            { name: 'quote', title: 'Zitat', type: 'text', rows: 5 },
            { name: 'name', title: 'Name', type: 'string' },
            { name: 'jobTitle', title: 'Position / Unternehmen', type: 'string' },
          ],
        },
      ],
      initialValue: [
        {
          quote: 'Angela led our team through a defining workshop, charting the course for our future strategic initiatives. Her ability to foster collaboration and turn challenges into opportunities has significantly elevated our team\'s performance and synergy.',
          name: 'Verena Hubertz',
          jobTitle: 'Member of the German Bundestag',
        },
        {
          quote: 'Angela was a tremendous asset to the Audible US team. From day one, she integrated quickly and seamlessly as if she had been a part of it for years, not days and months. Her ability to analyse the mobile marketing space and take actions on tracking infrastructure led to improved efficiency and growth in user acquisition.',
          name: 'Brian Brassil',
          jobTitle: 'Senior Director Digital Marketing, Audible US',
        },
        {
          quote: 'Angela led an internal assignment at Audible US, managing 3rd party media. By scrutinising campaign activities, she was able to drive efficiency, reducing the SAC and improving metrics. She integrates seamlessly with the broader US Marketing team and was an excellent collaborator across agency partners and internal stakeholders.',
          name: 'Danielle Smith',
          jobTitle: 'Audible US',
        },
        {
          quote: 'Angela\'s leadership was marked by her exceptional ability to drive business development and online marketing to new heights. Her strategic prowess and unwavering dedication made her an invaluable asset to our team, and her impressive track record speaks volumes about her capabilities as a leader.',
          name: 'Emanuel Hoch',
          jobTitle: 'Compado',
        },
        {
          quote: 'Angela was very effective at getting us to results quickly across a range of marketing obstacles — from scoping the challenges, upgrading our media planning and buying, auditing our ad tech infrastructure and reporting, to guiding us to the right hires. It is always recommended working with Angela if you need to raise your standards.',
          name: 'Alexander Beresford',
          jobTitle: 'Client',
        },
      ],
    }),

    // ── CONTACT ───────────────────────────────────────────
    defineField({
      name: 'contactEmail',
      title: 'Kontakt — E-Mail',
      type: 'string',
      group: 'contact',
      initialValue: 'angela@ateam.berlin',
    }),
    defineField({
      name: 'contactPhone',
      title: 'Kontakt — Telefon',
      type: 'string',
      group: 'contact',
      initialValue: '+49 179 1432311',
    }),
  ],
})
