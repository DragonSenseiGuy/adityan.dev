import { Document } from '../components/layout.jsx';
import { Hero, SectionHead, WorkList, Closing } from '../components/sections.jsx';
import { ArrowRightIcon } from '../components/icons.jsx';
import { site, person, organization, keywords, url } from '../data/site.js';
import { featured } from '../data/projects.js';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': url('/#website'),
      name: site.brand,
      alternateName: ['adityan', site.name, 'DragonSenseiGuy', 'Dragon Sensei Guy'],
      url: url('/'),
      keywords,
      publisher: { '@id': person['@id'] },
    },
    person,
    { ...organization, '@id': url('/#organization') },
  ],
};

export const path = '/';

export const og = { title: site.name, meta: 'Developer · Boston' };

export const element = (
  <Document
    path={path}
    title={`${site.name} — Developer Portfolio | ${site.brand}`}
    description={`${person.description} Explore Aditya's open-source projects and writing.`}
    ogImageAlt={`${site.brand} card for ${site.name}, developer`}
    jsonLd={jsonLd}
  >
    <main class="container">
      <Hero variant="hero" title={site.name}>
        <p class="lede">I'm {site.name}, a developer in Boston known online as DragonSenseiGuy. I build robots, Slack bots, and websites with <a href="https://hackclub.com">Hack Club</a>, mostly in Python and JavaScript. In my spare time, I tinker with servers and build projects for fun.</p>
        <div class="hero-actions">
          <a class="btn btn-solid" href="/projects">See my projects <ArrowRightIcon /></a>
          <a class="btn btn-ghost" href="/contact">Get in touch</a>
        </div>
      </Hero>

      <section aria-labelledby="featured-title">
        <SectionHead id="featured-title" title="Projects i've made">
          <p>Three projects i'm most proud of. The full list is on the <a href="/projects">projects page</a>.</p>
        </SectionHead>
        <WorkList items={featured} />
      </section>

      <section aria-labelledby="about-title">
        <div class="split">
          <div>
            <h2 class="section-title" id="about-title">About</h2>
          </div>
          <div class="prose">
            <p>i also go by dragon or dsg. most of what i make exists because something annoyed me enough that i figured it would be cheaper for me to build it myself.</p>
            <p>i spend a lot of time in the hack club community, building things alongside other makers. away from all that, i run a homelab and agent servers off old laptops i have.</p>
            <p><a href="/about">More about {site.name}</a></p>
          </div>
        </div>
      </section>

      <Closing title="Let's build something">
        <p>Have an idea, a project, or just want to talk? My inbox is open.</p>
        <a class="btn btn-solid" href={`mailto:${site.email}`}>{site.email}</a>
      </Closing>
    </main>
  </Document>
);
