/**
 * Portfolio Application Scripts - Mariha Tabassum
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroRow1();
  initSkillsRow2();
  initExperience();
  initEducation();
  initExtraCurricular();
  initResearchPortfolio();
  initNavigation();
  initCvDropdown();
  initModals();
  lucide.createIcons();
});

/**
 * Render Hero Row 1 (2 Columns: Summary on Left, Picture + Role + CV Dropdown on Right)
 */
function initHeroRow1() {
  const { personal } = PORTFOLIO_DATA;

  // Name, Title, and Bio
  const nameEl = document.getElementById('hero-name');
  const headlineEl = document.getElementById('hero-headline');
  const bioEl = document.getElementById('hero-bio');
  const avatarEl = document.getElementById('profile-avatar');
  const roleEl = document.getElementById('profile-role');

  if (nameEl) nameEl.textContent = personal.name;
  if (headlineEl) headlineEl.innerHTML = `<span>☕</span> ${personal.headline}`;
  if (bioEl) bioEl.textContent = personal.shortBio;
  if (avatarEl) {
    avatarEl.src = personal.avatar;
    avatarEl.alt = personal.name;
  }
  if (roleEl) {
    roleEl.innerHTML = `
      <span class="role-title-main">Senior Java & AI Engineer</span>
      <span class="role-divider-line">|</span>
      <span class="role-badge-pill">AI Research Specialist</span>
    `;
  }

  // Stats Pills
  const statsContainer = document.getElementById('hero-stats');
  if (statsContainer && personal.stats) {
    statsContainer.innerHTML = personal.stats.map(stat => `
      <div class="stat-pill">
        <span class="stat-value">${stat.value}</span>
        <span class="stat-label">${stat.label}</span>
      </div>
    `).join('');
  }

  // Populate CV Dropdown items
  const cvDropdownMenu = document.getElementById('cv-dropdown-menu');
  if (cvDropdownMenu && personal.cvOptions) {
    cvDropdownMenu.innerHTML = personal.cvOptions.map(option => `
      <a href="${option.path}" download="${option.filename}" class="cv-option-item" data-id="${option.id}" role="menuitem">
        <span class="cv-opt-icon">${option.id === 'researcher' ? '🔬' : option.id === 'ai-engineer' ? '🤖' : '☕'}</span>
        <div class="cv-opt-content">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span class="cv-opt-title">${option.name}</span>
            <span class="cv-opt-badge">${option.badge}</span>
          </div>
          <span class="cv-opt-desc">${option.description}</span>
        </div>
      </a>
    `).join('');
  }
}

/**
 * Handle CV Dropdown toggle and interactions
 */
function initCvDropdown() {
  const wrapper = document.getElementById('cv-dropdown-wrapper');
  const triggerBtn = document.getElementById('cv-trigger-btn');
  const menu = document.getElementById('cv-dropdown-menu');

  if (!wrapper || !triggerBtn || !menu) return;

  // Toggle dropdown on button click
  triggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = wrapper.classList.toggle('open');
    triggerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      wrapper.classList.remove('open');
      triggerBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wrapper.classList.contains('open')) {
      wrapper.classList.remove('open');
      triggerBtn.setAttribute('aria-expanded', 'false');
      triggerBtn.focus();
    }
  });

  // Show Toast when a CV is downloaded
  menu.addEventListener('click', (e) => {
    const item = e.target.closest('.cv-option-item');
    if (item) {
      const cvTitle = item.querySelector('.cv-opt-title').textContent;
      showToast(`📥 Downloading ${cvTitle}...`);
      setTimeout(() => {
        wrapper.classList.remove('open');
        triggerBtn.setAttribute('aria-expanded', 'false');
      }, 350);
    }
  });
}

/**
 * Render Row 2: Java Development and AI Engineering Researcher Skills in Boxes
 */
function initSkillsRow2() {
  const container = document.getElementById('skills-row-2-container');
  if (!container) return;

  const { javaDevelopment, aiEngineering } = PORTFOLIO_DATA.skills;

  const renderSkillBox = (categoryData, isJava) => {
    return `
      <div class="skill-category-box">
        <div class="box-header">
          <div class="box-title-wrap">
            <div class="box-icon-avatar">
              ${isJava ? '☕' : '🤖'}
            </div>
            <div>
              <h3 class="box-title">${categoryData.category}</h3>
              <p style="font-size: 0.825rem; color: var(--color-text-muted);">${categoryData.description}</p>
            </div>
          </div>
          <span class="box-badge">${categoryData.highlight}</span>
        </div>

        <div class="skill-subgroups-list">
          ${categoryData.groups.map(group => `
            <div class="skill-subgroup-item">
              <h4 class="skill-subgroup-title">
                <span>${group.title}</span>
              </h4>
              <div class="skill-badges-grid">
                ${group.skills.map(s => `
                  <div class="skill-box-card" title="Proficiency: ${s.level}%">
                    <span class="skill-name">${s.name}</span>
                    <span class="skill-tag">${s.tag}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  container.innerHTML = `
    <div class="skills-row-2-grid">
      ${renderSkillBox(javaDevelopment, true)}
      ${renderSkillBox(aiEngineering, false)}
    </div>
  `;
}

/**
 * Render Work Experience Timeline
 */
function initExperience() {
  const container = document.getElementById('experience-list');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.experience.map(exp => `
    <div class="timeline-card">
      <div class="timeline-node-dot"></div>
      <div class="timeline-top">
        <div>
          <h3 class="timeline-role">${exp.role}</h3>
          <div class="timeline-company">
            <span>🏢 ${exp.company}</span>
            <span style="font-size: 0.85rem; color: var(--color-text-light);">• ${exp.location}</span>
          </div>
        </div>
        <span class="timeline-period">${exp.period}</span>
      </div>

      <p class="timeline-desc">${exp.description}</p>

      <ul class="timeline-bullets">
        ${exp.achievements.map(ach => `<li class="timeline-bullet-item">${ach}</li>`).join('')}
      </ul>

      <div class="tech-tags-list">
        ${exp.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

/**
 * Render Education Section
 */
function initEducation() {
  const container = document.getElementById('education-content');
  if (!container) return;

  const edu = PORTFOLIO_DATA.education[0];
  container.innerHTML = `
    <div class="education-card">
      <div class="edu-header">
        <div>
          <h3 class="edu-degree">🎓 ${edu.degree}</h3>
          <div class="edu-institution">${edu.institution} • ${edu.period}</div>
        </div>
        <span class="edu-grade">${edu.grade}</span>
      </div>

      <p style="font-size: 0.95rem; color: var(--color-text-muted); margin-bottom: 12px;">${edu.description}</p>

      <div class="edu-thesis-box">
        <strong>Undergraduate Research Thesis:</strong> ${edu.thesis}
      </div>

      <div style="margin-top: 18px;">
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 8px;">Key Relevant Coursework:</h4>
        <div class="courses-grid">
          ${edu.relevantCourses.map(c => `
            <div class="course-badge">✓ ${c}</div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Render Extra-Curricular Activities
 */
function initExtraCurricular() {
  const container = document.getElementById('ec-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.extraCurricular.map(act => `
    <div class="ec-card">
      <div class="ec-icon">
        <i data-lucide="${act.icon}"></i>
      </div>
      <h3 class="ec-title">${act.title}</h3>
      <div class="ec-org">${act.organization} • ${act.period}</div>
      <p class="ec-desc">${act.description}</p>
    </div>
  `).join('');
}

/**
 * Render Research Portfolio (Papers, Abstracts, BibTeX)
 */
function initResearchPortfolio() {
  const container = document.getElementById('publications-list');
  const overviewEl = document.getElementById('research-overview-text');

  if (overviewEl) {
    overviewEl.textContent = PORTFOLIO_DATA.researchPortfolio.overview;
  }

  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.researchPortfolio.publications.map(pub => `
    <article class="pub-card" id="${pub.id}">
      <div class="pub-header">
        <div class="pub-badge-wrap">
          <span class="pub-badge">${pub.badge}</span>
          <span class="pub-year">${pub.year}</span>
        </div>
        <span style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--color-text-light);">DOI: ${pub.doi}</span>
      </div>

      <h3 class="pub-title">${pub.title}</h3>
      <div class="pub-authors">
        ${pub.authors.replace('Mariha Tabassum', '<strong>Mariha Tabassum</strong>')}
      </div>
      <div class="pub-venue">📍 ${pub.venue}</div>

      <div class="pub-abstract">
        <strong>Abstract:</strong> ${pub.abstract}
      </div>

      <div class="pub-footer">
        <div class="tech-tags-list">
          ${pub.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>

        <div class="pub-actions">
          <button class="btn-secondary copy-bibtex-btn" data-id="${pub.id}">
            <i data-lucide="quote" style="width: 14px; height: 14px;"></i> BibTeX
          </button>
          <a href="${pub.links.arxiv}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
            <i data-lucide="external-link" style="width: 14px; height: 14px;"></i> Preprint
          </a>
          <a href="${pub.links.code}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
            <i data-lucide="code" style="width: 14px; height: 14px;"></i> Code
          </a>
        </div>
      </div>
    </article>
  `).join('');

  // Handle BibTeX Copy
  document.querySelectorAll('.copy-bibtex-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pubId = btn.getAttribute('data-id');
      const pub = PORTFOLIO_DATA.researchPortfolio.publications.find(p => p.id === pubId);
      if (pub) {
        showBibtexModal(pub);
      }
    });
  });
}

/**
 * Handle Modals & Toast
 */
function initModals() {
  const modal = document.getElementById('bibtex-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const copyBtn = document.getElementById('modal-copy-btn');
  const codeBlock = document.getElementById('bibtex-code-content');

  if (!modal) return;

  closeBtn?.addEventListener('click', () => {
    modal.classList.remove('open');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
    }
  });

  copyBtn?.addEventListener('click', () => {
    if (codeBlock) {
      navigator.clipboard.writeText(codeBlock.textContent).then(() => {
        showToast('✓ BibTeX citation copied to clipboard!');
        modal.classList.remove('open');
      });
    }
  });
}

function showBibtexModal(pub) {
  const modal = document.getElementById('bibtex-modal');
  const codeBlock = document.getElementById('bibtex-code-content');
  const modalTitle = document.getElementById('modal-title');

  if (modal && codeBlock) {
    if (modalTitle) modalTitle.textContent = `BibTeX: ${pub.title.substring(0, 45)}...`;
    codeBlock.textContent = pub.bibtex;
    modal.classList.add('open');
  }
}

function showToast(message) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/**
 * Navigation Scroll Spy & Mobile Menu
 */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Sticky header background
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    // Scroll spy
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (currentId && link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  mobileToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu?.classList.remove('open');
    });
  });
}
