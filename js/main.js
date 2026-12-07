/* ==========================================================================
   Vexoo-Faithful Interactions, Kinetic Text, Scroll Reveal & Router
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const appRoot = document.getElementById("app-root");
  const navBrandLink = document.getElementById("nav-brand-link");
  const navBrandPrimary = document.getElementById("nav-brand-primary");
  const navBrandClone = document.getElementById("nav-brand-clone");
  const themeToggle = document.getElementById("theme-toggle");
  const clockCity = document.getElementById("clock-city");
  const clockTime = document.getElementById("clock-time");

  const ARROW_UP_RIGHT = `
    <svg class="bento-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 17L17 7"/>
      <path d="M8 7h9v9"/>
    </svg>
  `;

  /* ------------------------------------------------------------------------
     1. Theme Switcher (Dark / Light)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem("rishabh_portfolio_theme") || "dark";
    applyTheme(saved);

    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("rishabh_portfolio_theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", String(theme === "light"));
  }

  /* ------------------------------------------------------------------------
     2. Live Location & Clock (Noida / Local IST Time)
     ------------------------------------------------------------------------ */
  function initClock() {
    clockCity.textContent = DATA.profile.city;

    function updateClock() {
      const now = new Date();
      try {
        const formatted = now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        });
        clockTime.textContent = formatted;
      } catch (_) {
        clockTime.textContent = now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        });
      }
    }

    updateClock();
    setInterval(updateClock, 15000);
  }

  /* ------------------------------------------------------------------------
     3. Helpers: Kinetic Per-Letter Split, Rollup Labels & Shared Footer
     ------------------------------------------------------------------------ */
  function kineticCharsHtml(text, baseDelay = 0.028) {
    return Array.from(text)
      .map((ch, idx) => {
        if (ch === " ") {
          return `<span class="kinetic-space">&nbsp;</span>`;
        }
        const delay = (idx * baseDelay).toFixed(3);
        return `<span class="kinetic-char" style="animation-delay: ${delay}s">${escapeHtml(ch)}</span>`;
      })
      .join("");
  }

  function rollupLabelHtml(text, extraClass = "") {
    return `
      <span class="rollup-track ${extraClass}">
        <span class="rollup-text">${escapeHtml(text)}</span>
        <span class="rollup-text rollup-clone" aria-hidden="true">${escapeHtml(text)}</span>
      </span>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderFooter() {
    const p = DATA.profile;
    return `
      <footer class="site-footer reveal-item">
        <div class="footer-grid">
          <div class="footer-col">
            <div>
              <div class="footer-label">Email</div>
              <a class="footer-value" href="mailto:${p.email}">${p.email}</a>
            </div>
          </div>
          <div class="footer-col">
            <div>
              <div class="footer-label">Phone</div>
              <a class="footer-value" href="tel:${p.phone.replace(/[^+\d]/g, "")}">${p.phone}</a>
            </div>
            <div>
              <div class="footer-label">Medium</div>
              <a class="footer-value" href="${p.links.medium.url}" target="_blank" rel="noopener noreferrer">${p.links.medium.label}</a>
            </div>
          </div>
          <div class="footer-col">
            <div>
              <div class="footer-label">GitHub</div>
              <a class="footer-value" href="${p.links.github.url}" target="_blank" rel="noopener noreferrer">${p.links.github.label}</a>
            </div>
            <div>
              <div class="footer-label">LinkedIn</div>
              <a class="footer-value" href="${p.links.linkedin.url}" target="_blank" rel="noopener noreferrer">${p.links.linkedin.label}</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  /* ------------------------------------------------------------------------
     4. View Renderers
     ------------------------------------------------------------------------ */

  // A. Homepage (/) — Single-Viewport Kinetic Frosted-Glass Bento Dashboard
  function renderHome() {
    const stackTiles = DATA.stackIcons
      .map(
        (tool) => `
          <div class="stack-tile" title="${escapeHtml(tool.name)}" aria-label="${escapeHtml(tool.name)}">
            ${tool.svg}
          </div>
        `
      )
      .join("");

    appRoot.innerHTML = `
      <section class="home-stage view-shell" aria-label="Portfolio Overview">
        <div class="home-kinetic-backdrop" aria-hidden="true">
          <h1 class="home-kinetic-title" id="home-kinetic-title">${kineticCharsHtml(DATA.profile.name, 0.025)}</h1>
        </div>

        <div class="bento-grid">
          <div class="bento-row-1">
            <a href="#/about" class="bento-card" data-hover-title="About" data-hover-tilt="-1.5">
              <span class="bento-subtle-tag">Paytm · Growth &amp; AI</span>
              <div class="bento-card-footer">
                <span class="bento-label">${rollupLabelHtml("About")}</span>
                ${ARROW_UP_RIGHT}
              </div>
            </a>

            <a href="#/portfolio" class="bento-card" data-hover-title="Portfolio" data-hover-tilt="1.2">
              <span class="bento-subtle-tag">5 Selected Case Studies</span>
              <div class="bento-card-footer">
                <span class="bento-label">${rollupLabelHtml("Portfolio")}</span>
                ${ARROW_UP_RIGHT}
              </div>
            </a>
          </div>

          <div class="bento-row-2">
            <a href="#/contact" class="bento-card" data-hover-title="Contact" data-hover-tilt="-1">
              <span class="bento-subtle-tag">${DATA.profile.email}</span>
              <div class="bento-card-footer">
                <span class="bento-label">${rollupLabelHtml("Contact")}</span>
                ${ARROW_UP_RIGHT}
              </div>
            </a>

            <div class="bento-card bento-portrait" data-hover-title="Hey" data-hover-tilt="1.6" role="img" aria-label="Portrait of ${DATA.profile.name}">
              <img src="${DATA.profile.portrait}" alt="${DATA.profile.name}" />
            </div>

            <div class="bento-stack-col">
              <div class="bento-card bento-stack" data-hover-title="Stack" data-hover-tilt="-1.2" aria-label="Product, Data and AI Stack">
                <div class="stack-marquee-wrap">
                  <div class="stack-marquee-track">
                    ${stackTiles}
                    ${stackTiles}
                  </div>
                </div>
              </div>

              <a href="#/resume" class="bento-card bento-resume" data-hover-title="Resume" data-hover-tilt="1">
                <span class="bento-subtle-tag">Full CV &amp; PDF Print</span>
                <div class="bento-card-footer">
                  <span class="bento-label">${rollupLabelHtml("Resume")}</span>
                  ${ARROW_UP_RIGHT}
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;

    bindHomeHoverSwap();
  }

  function bindHomeHoverSwap() {
    const titleEl = document.getElementById("home-kinetic-title");
    if (!titleEl) return;

    const defaultTitle = DATA.profile.name;
    let swapTimeout = null;
    let currentLabel = defaultTitle;

    function swapTitle(nextLabel, tiltDeg) {
      if (currentLabel === nextLabel) {
        titleEl.style.transform = `rotate(${tiltDeg}deg)`;
        return;
      }
      currentLabel = nextLabel;
      clearTimeout(swapTimeout);
      titleEl.classList.add("is-swapping");

      swapTimeout = setTimeout(() => {
        titleEl.innerHTML = kineticCharsHtml(nextLabel, 0.018);
        titleEl.style.transform = `rotate(${tiltDeg}deg)`;
        titleEl.classList.remove("is-swapping");
      }, 140);
    }

    const cards = appRoot.querySelectorAll("[data-hover-title]");
    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        const nextTitle = card.getAttribute("data-hover-title");
        const tilt = card.getAttribute("data-hover-tilt") || "0";
        swapTitle(nextTitle, tilt);
      });
      card.addEventListener("mouseleave", () => {
        swapTitle(defaultTitle, "0");
      });
    });
  }

  // B. About Page (#/about)
  function renderAbout() {
    const bioWordsHtml = DATA.profile.bio
      .split(" ")
      .map((word) => `<span class="bio-word">${escapeHtml(word)}</span>`)
      .join(" ");

    const recognitionHtml = DATA.recognitionCards
      .map(
        (item) => `
          <article class="editorial-card reveal-item">
            <div class="editorial-quote-mark" aria-hidden="true">❛❛</div>
            <p class="editorial-card-text">${escapeHtml(item.quote)}</p>
            <div class="editorial-card-author">
              <span>${escapeHtml(item.title)}</span>
              <span>${escapeHtml(item.org)}</span>
            </div>
          </article>
        `
      )
      .join("");

    const timelineHtml = DATA.timeline
      .map(
        (row) => `
          <div class="experience-row reveal-item">
            <div class="exp-period">${escapeHtml(row.period)}</div>
            <div class="exp-role-col">
              <div class="exp-role">${escapeHtml(row.role)}</div>
              <div class="exp-company">${escapeHtml(row.company)}</div>
            </div>
            <div class="exp-desc">${escapeHtml(row.description)}</div>
          </div>
        `
      )
      .join("");

    const skillsHtml = DATA.skills
      .map(
        (group) => `
          <div class="reveal-item">
            <h3 class="skill-group-title">${escapeHtml(group.title)}</h3>
            <p class="skill-group-items">${escapeHtml(group.items)}</p>
          </div>
        `
      )
      .join("");

    const tickerPhrase = "Growth Strategy – Product Analytics – AI Prototyping – Roadmapping – ";

    appRoot.innerHTML = `
      <div class="page-container view-shell">
        <h1 class="page-hero-display">${kineticCharsHtml("About", 0.035)}</h1>

        <section class="about-intro-grid">
          <div class="about-meta-col reveal-item">
            <span>${DATA.profile.role}</span>
            <span>Paytm · ${DATA.profile.location}</span>
            <span>B.Tech CSE · AKTU (2022–2026)</span>
          </div>

          <div class="about-bio-col">
            <p class="scroll-reveal-bio" id="scroll-reveal-bio">${bioWordsHtml}</p>
            <div class="about-portrait-frame reveal-item">
              <img src="${DATA.profile.portrait}" alt="${DATA.profile.name}" />
            </div>
          </div>
        </section>

        <section class="editorial-cards-section">
          <div class="section-kicker reveal-item">Leadership, Recognition &amp; Certifications</div>
          <div class="editorial-cards-grid">
            ${recognitionHtml}
          </div>
        </section>

        <section class="experience-section">
          <div class="section-kicker reveal-item">Experience &amp; Education</div>
          <div class="experience-list">
            ${timelineHtml}
          </div>
        </section>

        <section class="skills-section">
          <div class="section-kicker reveal-item">Core Capabilities</div>
          <div class="skills-grid">
            ${skillsHtml}
          </div>
        </section>

        <section class="services-ticker-section" aria-hidden="true">
          <div class="services-ticker-track">
            <span class="services-ticker-item">${tickerPhrase}</span>
            <span class="services-ticker-item">${tickerPhrase}</span>
          </div>
        </section>

        ${renderFooter()}
      </div>
    `;

    bindScrollBioHighlight();
    bindScrollReveals();
  }

  function bindScrollBioHighlight() {
    const bioEl = document.getElementById("scroll-reveal-bio");
    if (!bioEl) return;
    const words = Array.from(bioEl.querySelectorAll(".bio-word"));

    function updateBioReveal() {
      const rect = bioEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const progress = Math.min(1, Math.max(0.22, (start - rect.top) / (start - end)));
      const litCount = Math.floor(progress * words.length);

      words.forEach((word, i) => {
        if (i <= litCount) {
          word.classList.add("is-lit");
        } else {
          word.classList.remove("is-lit");
        }
      });
    }

    updateBioReveal();
    window.addEventListener("scroll", updateBioReveal, { passive: true });
    currentScrollCleanup = () => window.removeEventListener("scroll", updateBioReveal);
  }

  // C. Portfolio Grid Page (#/portfolio)
  function renderPortfolio() {
    const cardsHtml = DATA.projects
      .map(
        (proj) => `
          <a href="#/portfolio/${proj.slug}" class="project-card ${proj.featured ? "is-featured" : ""} reveal-item">
            <div class="project-visual-stage">
              <div class="mockup-canvas">${proj.mockupHtml}</div>
            </div>
            <div class="project-card-meta">
              <h2 class="project-card-title">${escapeHtml(proj.title)}</h2>
              <span class="project-card-category">${escapeHtml(proj.category)}</span>
            </div>
          </a>
        `
      )
      .join("");

    appRoot.innerHTML = `
      <div class="page-container view-shell">
        <section class="portfolio-intro">
          <h1 class="page-headline-lg reveal-item is-visible">
            Dive into a few products and AI initiatives that represent my most impactful growth &amp; engineering work
          </h1>
        </section>

        <section class="portfolio-grid">
          ${cardsHtml}
        </section>

        ${renderFooter()}
      </div>
    `;

    bindScrollReveals();
  }

  // D. Case Study Detail Page (#/portfolio/:slug)
  function renderCaseStudy(slug) {
    const idx = DATA.projects.findIndex((p) => p.slug === slug);
    const project = idx >= 0 ? DATA.projects[idx] : DATA.projects[0];
    const currentIdx = idx >= 0 ? idx : 0;
    const prevProj = DATA.projects[(currentIdx - 1 + DATA.projects.length) % DATA.projects.length];
    const nextProj = DATA.projects[(currentIdx + 1) % DATA.projects.length];

    appRoot.innerHTML = `
      <div class="page-container view-shell">
        <header class="case-header">
          <h1 class="case-title">${kineticCharsHtml(project.title, 0.025)}</h1>
          <div class="case-category">${escapeHtml(project.category)}</div>
        </header>

        <section class="case-overview-grid reveal-item is-visible">
          <p class="case-overview-copy">${escapeHtml(project.overview)}</p>
          <div class="case-meta-list">
            <div class="case-meta-row">
              <span class="case-meta-key">Organization</span>
              <span class="case-meta-val">${escapeHtml(project.client)}</span>
            </div>
            <div class="case-meta-row">
              <span class="case-meta-key">Role</span>
              <span class="case-meta-val">${escapeHtml(project.role)}</span>
            </div>
            <div class="case-meta-row">
              <span class="case-meta-key">Timeline</span>
              <span class="case-meta-val">${escapeHtml(project.year)}</span>
            </div>
            <div class="case-meta-row">
              <span class="case-meta-key">Outcome</span>
              <span class="case-meta-val">${escapeHtml(project.impact)}</span>
            </div>
          </div>
        </section>

        <section class="case-hero-visual reveal-item">
          ${project.mockupHtml}
        </section>

        <section>
          <div class="case-story-label reveal-item">Explore the full story –</div>
          <div class="case-story-grid">
            <article class="case-story-block reveal-item">
              <h2 class="case-story-heading">Challenge</h2>
              <p class="case-story-body">${escapeHtml(project.challenge)}</p>
            </article>
            <article class="case-story-block reveal-item">
              <h2 class="case-story-heading">Objective</h2>
              <p class="case-story-body">${escapeHtml(project.objective)}</p>
            </article>
            <article class="case-story-block reveal-item">
              <h2 class="case-story-heading">Results</h2>
              <p class="case-story-body">${escapeHtml(project.results)}</p>
            </article>
          </div>
        </section>

        <nav class="case-pagination reveal-item" aria-label="Case study pagination">
          <a href="#/portfolio/${prevProj.slug}" class="case-page-link prev">
            <span aria-hidden="true">←</span>
            <span>Prev</span>
          </a>
          <a href="#/portfolio/${nextProj.slug}" class="case-page-link next">
            <span>Next</span>
            <span aria-hidden="true">→</span>
          </a>
        </nav>

        ${renderFooter()}
      </div>
    `;

    bindScrollReveals();
  }

  // E. Contact Page (#/contact)
  function renderContact() {
    const p = DATA.profile;
    appRoot.innerHTML = `
      <div class="page-container view-shell">
        <section class="contact-intro">
          <h1 class="page-headline-lg reveal-item is-visible">
            If you prefer not to fill out forms, feel free to email me directly and let's talk about the next big thing!
          </h1>
        </section>

        <section class="contact-split">
          <div class="contact-direct-list reveal-item is-visible">
            <div>
              <div class="contact-direct-label">Phone</div>
              <a class="contact-direct-value" href="tel:${p.phone.replace(/[^+\d]/g, "")}">${p.phone}</a>
            </div>
            <div>
              <div class="contact-direct-label">Email</div>
              <a class="contact-direct-value" href="mailto:${p.email}">${p.email}</a>
            </div>
            <div>
              <div class="contact-direct-label">Location</div>
              <div class="contact-direct-value">${p.location}</div>
            </div>
          </div>

          <form class="contact-form-card reveal-item is-visible" id="contact-form" novalidate>
            <div class="form-grid-2">
              <div class="form-field">
                <label class="form-label" for="contact-name">Full name</label>
                <input class="form-input" id="contact-name" name="name" type="text" placeholder="ex. Ananya Sharma" required />
              </div>
              <div class="form-field">
                <label class="form-label" for="contact-email">Email</label>
                <input class="form-input" id="contact-email" name="email" type="email" placeholder="name@company.com" required />
              </div>
            </div>

            <div class="form-grid-2">
              <div class="form-field">
                <span class="form-label">What's This About?</span>
                <div class="choice-list">
                  <label class="choice-item choice-checkbox">
                    <input type="checkbox" name="topic" value="Growth & Product Role" />
                    <span class="choice-box"></span>
                    <span>Growth &amp; Product Role</span>
                  </label>
                  <label class="choice-item choice-checkbox">
                    <input type="checkbox" name="topic" value="AI / Analytics Collaboration" />
                    <span class="choice-box"></span>
                    <span>AI / Analytics Collaboration</span>
                  </label>
                  <label class="choice-item choice-checkbox">
                    <input type="checkbox" name="topic" value="Product Strategy Audit" />
                    <span class="choice-box"></span>
                    <span>Product Strategy Audit</span>
                  </label>
                  <label class="choice-item choice-checkbox">
                    <input type="checkbox" name="topic" value="Community / Speaking" />
                    <span class="choice-box"></span>
                    <span>Community / Speaking</span>
                  </label>
                </div>
              </div>

              <div class="form-field">
                <span class="form-label">Engagement Type</span>
                <div class="choice-list">
                  <label class="choice-item choice-radio">
                    <input type="radio" name="scope" value="Full-Time Opportunity" checked />
                    <span class="choice-box"></span>
                    <span>Full-Time Opportunity</span>
                  </label>
                  <label class="choice-item choice-radio">
                    <input type="radio" name="scope" value="Product Sprint" />
                    <span class="choice-box"></span>
                    <span>Product Sprint</span>
                  </label>
                  <label class="choice-item choice-radio">
                    <input type="radio" name="scope" value="Advisory" />
                    <span class="choice-box"></span>
                    <span>Advisory</span>
                  </label>
                  <label class="choice-item choice-radio">
                    <input type="radio" name="scope" value="Coffee Chat" />
                    <span class="choice-box"></span>
                    <span>Coffee Chat</span>
                  </label>
                </div>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="contact-details">Share More Details</label>
              <textarea class="form-textarea" id="contact-details" name="details" placeholder="About your team, product or opportunity..."></textarea>
            </div>

            <div class="form-actions">
              <button type="submit" class="submit-btn">Submit</button>
              <div class="availability-pill">
                <span class="status-dot" aria-hidden="true"></span>
                <span>Open to product &amp; growth conversations</span>
              </div>
            </div>

            <div class="form-feedback" id="form-feedback" role="status"></div>
          </form>
        </section>

        ${renderFooter()}
      </div>
    `;

    bindContactForm();
    bindScrollReveals();
  }

  function bindContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const details = document.getElementById("contact-details").value.trim();
      const topics = Array.from(form.querySelectorAll('input[name="topic"]:checked')).map((el) => el.value);
      const scopeEl = form.querySelector('input[name="scope"]:checked');
      const scope = scopeEl ? scopeEl.value : "Opportunity";

      if (!name || !email || !email.includes("@")) {
        feedback.textContent = "Please enter your name and a valid email address.";
        feedback.classList.add("is-shown");
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${scope} — ${name}`);
      const body = encodeURIComponent(
        `Hi Rishabh,\n\nName: ${name}\nEmail: ${email}\nTopics: ${topics.join(", ") || "General"}\nEngagement: ${scope}\n\n${details}\n`
      );
      const mailtoHref = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;

      feedback.innerHTML = `Thanks, ${escapeHtml(name)} — your message is ready. <a href="${mailtoHref}" style="text-decoration:underline;font-weight:500;">Open in your mail app ↗</a> or email directly at ${DATA.profile.email}.`;
      feedback.classList.add("is-shown");
      form.reset();
    });
  }

  // F. Resume View (#/resume)
  function renderResume() {
    const p = DATA.profile;
    const r = DATA.resume;

    const expHtml = r.experience
      .map(
        (job) => `
          <div class="resume-entry">
            <div class="resume-entry-head">
              <div class="resume-entry-title">${escapeHtml(job.title)} · ${escapeHtml(job.org)}</div>
              <div class="resume-entry-meta">${escapeHtml(job.period)} · ${escapeHtml(job.location)}</div>
            </div>
            <ul class="resume-bullets">
              ${job.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");

    const projHtml = r.projects
      .map(
        (proj) => `
          <div class="resume-entry">
            <div class="resume-entry-head">
              <div class="resume-entry-title">${escapeHtml(proj.title)}</div>
              <div class="resume-entry-meta">${escapeHtml(proj.stack)}</div>
            </div>
            <ul class="resume-bullets">
              ${proj.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");

    appRoot.innerHTML = `
      <div class="page-container view-shell">
        <div class="resume-header-bar">
          <div>
            <h1 class="case-title">${kineticCharsHtml("Resume", 0.03)}</h1>
            <div class="case-category">${p.name} · ${p.role} · ${p.location}</div>
          </div>
          <button type="button" class="resume-print-btn" id="resume-print-btn">
            <span>Print / Save PDF</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <article class="resume-sheet">
          <div class="resume-block">
            <div class="resume-block-title">Summary</div>
            <p class="case-story-body">${escapeHtml(r.summary)}</p>
          </div>

          <div class="resume-block">
            <div class="resume-block-title">Experience</div>
            ${expHtml}
          </div>

          <div class="resume-block">
            <div class="resume-block-title">Skills</div>
            <div class="skills-grid" style="border-top:none;padding-top:0;">
              ${DATA.skills
                .map(
                  (s) => `
                    <div>
                      <div class="skill-group-title">${escapeHtml(s.title)}</div>
                      <p class="skill-group-items">${escapeHtml(s.items)}</p>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>

          <div class="resume-block">
            <div class="resume-block-title">Projects</div>
            ${projHtml}
          </div>

          <div class="resume-block">
            <div class="resume-block-title">Education</div>
            <div class="resume-entry-head">
              <div class="resume-entry-title">${escapeHtml(r.education.degree)} · ${escapeHtml(r.education.school)}</div>
              <div class="resume-entry-meta">${escapeHtml(r.education.period)} · ${escapeHtml(r.education.location)} · ${escapeHtml(r.education.cgpa)}</div>
            </div>
          </div>

          <div class="resume-block">
            <div class="resume-block-title">Leadership &amp; Achievements</div>
            <ul class="resume-bullets">
              ${r.leadership.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>

          <div class="resume-block">
            <div class="resume-block-title">Certifications</div>
            <ul class="resume-bullets">
              ${r.certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </div>
        </article>

        ${renderFooter()}
      </div>
    `;

    const printBtn = document.getElementById("resume-print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
    bindScrollReveals();
  }

  /* ------------------------------------------------------------------------
     5. IntersectionObserver Scroll Reveals
     ------------------------------------------------------------------------ */
  let revealObserver = null;
  let currentScrollCleanup = null;

  function bindScrollReveals() {
    if (revealObserver) revealObserver.disconnect();
    const items = appRoot.querySelectorAll(".reveal-item");

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Hash Router & Dynamic Navbar Brand Label
     ------------------------------------------------------------------------ */
  function updateNavbar(route) {
    if (route === "/" || route === "") {
      navBrandLink.setAttribute("href", "#/");
      navBrandPrimary.textContent = DATA.profile.name;
      navBrandClone.textContent = DATA.profile.name;
    } else if (route.startsWith("/portfolio/")) {
      navBrandLink.setAttribute("href", "#/portfolio");
      navBrandPrimary.textContent = "← Back";
      navBrandClone.textContent = "← Back";
    } else {
      navBrandLink.setAttribute("href", "#/");
      navBrandPrimary.textContent = "← Home";
      navBrandClone.textContent = "← Home";
    }
  }

  function handleRoute() {
    if (currentScrollCleanup) {
      currentScrollCleanup();
      currentScrollCleanup = null;
    }

    const rawHash = window.location.hash || "#/";
    const route = rawHash.replace(/^#/, "") || "/";
    updateNavbar(route);
    window.scrollTo({ top: 0, behavior: "instant" });

    if (route === "/" || route === "") {
      document.title = `${DATA.profile.name} — ${DATA.profile.role}`;
      renderHome();
    } else if (route === "/about") {
      document.title = `About — ${DATA.profile.name}`;
      renderAbout();
    } else if (route === "/portfolio") {
      document.title = `Portfolio — ${DATA.profile.name}`;
      renderPortfolio();
    } else if (route.startsWith("/portfolio/")) {
      const slug = route.replace("/portfolio/", "");
      const proj = DATA.projects.find((p) => p.slug === slug);
      document.title = `${proj ? proj.title : "Case Study"} — ${DATA.profile.name}`;
      renderCaseStudy(slug);
    } else if (route === "/contact") {
      document.title = `Contact — ${DATA.profile.name}`;
      renderContact();
    } else if (route === "/resume") {
      document.title = `Resume — ${DATA.profile.name}`;
      renderResume();
    } else {
      window.location.hash = "#/";
    }
  }

  /* ------------------------------------------------------------------------
     7. Bootstrap
     ------------------------------------------------------------------------ */
  initTheme();
  initClock();
  window.addEventListener("hashchange", handleRoute);
  handleRoute();
})();

