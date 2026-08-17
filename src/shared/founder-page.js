import { founders } from "./founder-data.js";
import { createHyperframe } from "./hyperframe.js";
import { initMotionSystem } from "./motion-system.js";
import { calibrateKaramPortraits } from "./portrait-calibration.js";

const founderKey = document.body.dataset.founder;
const founder = founders[founderKey];

if (!founder) throw new Error("Unknown founder page.");

const firstName = founder.name.split(" ")[0];
const esc = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);

const arrowIcon = (direction = "up-right") => {
  const d = direction === "down-right" ? "M7 7 17 17M17 9v8H9" : "M7 17 17 7M9 7h8v8";
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" /></svg>`;
};

const skillGroups = founder.skillGroups.map((group) => `
  <article class="skill-group" data-stagger-item>
    <h3>${esc(group.title)}</h3>
    <div class="chip-list">${group.items.map((item) => `<span>${esc(item)}</span>`).join("")}</div>
  </article>
`).join("");

const projectCards = founder.projects.map((project, index) => `
  <article class="project-card" data-stagger-item>
    <div class="project-visual">${createHyperframe(project.visualType, { ...project, figure: String(index + 1).padStart(2, "0") })}</div>
    <div class="project-copy">
      <span class="project-tag">${String(index + 1).padStart(2, "0")} · ${esc(project.tag)}</span>
      <h3>${esc(project.title)}</h3>
      <p>${esc(project.description)}</p>
      <p class="contribution"><strong>Contribution:</strong> ${esc(project.contribution)}</p>
    </div>
  </article>
`).join("");

const credentials = founder.credentials ? `
  <div class="credential-list">${founder.credentials.map((credential) => `<span class="credential-chip">${esc(credential)}</span>`).join("")}</div>
` : "";

const contactLinks = `
  <div class="contact-links" data-cta-copy aria-label="${esc(firstName)} contact details">
    <a class="contact-link" href="${esc(founder.contact.phoneHref)}">
      <span class="contact-link__label">Call ${esc(firstName)}</span>
      <strong>${esc(founder.contact.phone)}</strong>
      <span class="contact-link__arrow" aria-hidden="true">${arrowIcon("up-right")}</span>
    </a>
    <a class="contact-link" href="mailto:${esc(founder.contact.email)}">
      <span class="contact-link__label">Email ${esc(firstName)}</span>
      <strong>${esc(founder.contact.email)}</strong>
      <span class="contact-link__arrow" aria-hidden="true">${arrowIcon("up-right")}</span>
    </a>
  </div>
`;

const portraitImage = `<img src="${founder.portrait}" alt="${esc(founder.portraitAlt)}" width="2400" height="3000" loading="eager" fetchpriority="high" decoding="async">`;
const portraitSubject = founderKey === "karam"
  ? `<div class="karam-subject-stage" data-karam-subject-stage data-portrait-context="personal" data-calibrated="false">${portraitImage}</div>`
  : portraitImage;

document.getElementById("founder-page").innerHTML = `
  <a class="skip-link" href="#content">Skip to content</a>
  <div class="page-progress" aria-hidden="true"><span class="page-progress__bar"></span></div>
  <div class="page-shell">
    <aside class="side-rail side-rail--left" aria-hidden="true"><span>Karam Alhams · Portfolio · 2026</span></aside>
    <aside class="side-rail side-rail--right" aria-hidden="true"><span>${esc(founder.method)}</span></aside>

    <div class="topline"><div class="container"><span>Personal portfolio</span><span>Palestine · 2026</span></div></div>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#top" aria-label="Karam Alhams — home"><span class="brand-mark" aria-hidden="true">KA</span><span>Karam Alhams</span></a>
        <nav aria-label="Primary navigation">
          <a href="#skills">Skills</a>
          <a href="#projects">Work</a>
          <a class="header-cta" href="#contact">Get in Touch</a>
        </nav>
      </div>
    </header>

    <main id="content" class="founder-main">
      <div class="container founder-layout">
        <section class="founder-intro" aria-labelledby="founder-name">
          <p class="eyebrow" data-intro>Portfolio · Palestine · 2026</p>
          <p class="method-label" data-intro>${esc(founder.method)}</p>
          <h1 id="founder-name" data-intro>${esc(founder.name)}<span class="accent-dot">.</span></h1>
          <p class="credential-badge" data-intro>${esc(founder.role)}</p>
          <p class="hero-subtitle" data-intro>${esc(founder.subtitle)}</p>
          <div class="hero-actions" data-intro>
            <a class="button button--primary" href="#projects">Explore projects <span class="button-arrow" aria-hidden="true">${arrowIcon("down-right")}</span></a>
            <a class="button button--secondary" href="#contact">Get in touch</a>
          </div>
        </section>

        <aside class="founder-portrait-column" aria-label="${esc(founder.name)} portrait">
          <figure class="portrait-stage">
            <div class="portrait-card-head">
              <span>FIG. 01</span>
              <span>PORTRAIT · 2026</span>
            </div>
            <div class="portrait-image-area" data-portrait-media>
              <div class="portrait-grid" aria-hidden="true"></div>
              ${portraitSubject}
            </div>
            <figcaption class="portrait-card-foot">
              <span class="portrait-identity"><strong>${esc(founder.name)}</strong><span>${esc(founder.role)}</span></span>
              <span class="portrait-method">${esc(founder.method)}</span>
            </figcaption>
          </figure>
        </aside>

        <div class="founder-story">
          <section id="about" class="story-section story-section--rule" data-motion-section>
            <div class="section-intro" data-reveal><p class="eyebrow">01 / Profile</p><h2>Founder profile, <em>in practice.</em></h2></div>
            <div class="prose-stack" data-reveal><p class="lead">${esc(founder.profile)}</p><div class="editorial-note"><span>Role at Crowdix</span><p>${esc(founder.crowdixRole)}</p></div></div>
          </section>

          <section id="skills" class="story-section story-section--soft" data-motion-section>
            <div class="section-heading" data-reveal><p class="eyebrow">02 / Capabilities</p><h2>Skills with a <em>working</em> point of view.</h2><p>Grouped for clarity, with natural-height cards that let each practice area breathe.</p></div>
            <div class="skills-grid">${skillGroups}</div>
          </section>

          <section id="projects" class="story-section story-section--rule" data-motion-section>
            <div class="section-heading" data-reveal><p class="eyebrow">03 / Selected work</p><h2>${esc(firstName)}-led <em>projects.</em></h2><p>A focused archive of practical systems, digital products, and delivery work.</p></div>
            <div class="project-grid">${projectCards}</div>
          </section>

          <section class="story-section story-section--soft" aria-labelledby="experience-title" data-motion-section>
            <div class="section-intro" data-reveal><p class="eyebrow">04 / Practice</p><h2 id="experience-title">${esc(founder.experienceTitle)}</h2></div>
            <div class="experience-content" data-reveal><p class="lead">${esc(founder.experienceLead)}</p>${credentials}<ol class="practice-list">${founder.experienceItems.map((item, index) => `<li><span>0${index + 1}</span>${esc(item)}</li>`).join("")}</ol></div>
          </section>

          <section id="community" class="story-section story-section--rule" data-motion-section>
            <div class="section-intro" data-reveal><p class="eyebrow">05 / Community</p><h2>Practical AI, <em>shared responsibly.</em></h2></div>
            <div class="prose-stack" data-reveal><p class="lead">Karam helps people understand AI tools correctly and use them responsibly and practically in work, study, websites, content creation, and automation.</p><div class="volunteer-list"><span>AI awareness</span><span>Digital education</span><span>Practical technology support</span><span>Community learning</span></div></div>
          </section>

          <section id="contact" class="story-section contact-section" data-motion-section>
            <div class="contact-card" data-kinetic-cta>
              <div class="contact-card__layers" aria-hidden="true"><span></span><span></span><strong>KA</strong></div>
              <div class="contact-card__field" aria-hidden="true">
                <svg viewBox="0 0 640 180" preserveAspectRatio="none"><path class="cta-system-path" pathLength="1" d="M76 90 C170 90 196 42 284 90 S430 138 564 90"></path><circle class="cta-signal" r="5"><animateMotion dur="3.8s" repeatCount="indefinite" path="M76 90 C170 90 196 42 284 90 S430 138 564 90"></animateMotion></circle></svg>
                <span class="cta-node cta-node--idea" data-cta-step>IDEA</span>
                <span class="cta-node cta-node--system" data-cta-step>SYSTEM</span>
                <span class="cta-node cta-node--delivery" data-cta-step>DELIVERY</span>
              </div>
              <div class="contact-card__content">
                <span class="sr-only">Process: IDEA to SYSTEM to DELIVERY.</span>
                <p class="eyebrow" data-cta-copy>06 / Contact · Plate 03</p>
                <h2><span data-cta-word>Let's</span> <span data-cta-word>build</span> <span data-cta-word>something</span> <em><span data-cta-word>together.</span></em></h2>
                <p data-cta-copy>Bring the idea — I'll help turn it into a clear, practical digital plan.</p>
                ${contactLinks}
                <a class="button button--light" href="mailto:${esc(founder.contact.email)}" data-cta-copy>Email ${esc(firstName)} <span class="button-arrow" aria-hidden="true">${arrowIcon("up-right")}</span></a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>

    <footer><div class="container footer-inner"><a class="brand" href="#top"><span class="brand-mark" aria-hidden="true">KA</span><span>Karam Alhams</span></a><span>Karam Alhams · Palestine · 2026</span></div></footer>
  </div>
`;

calibrateKaramPortraits();
document.fonts?.ready.then(() => calibrateKaramPortraits());
initMotionSystem();
