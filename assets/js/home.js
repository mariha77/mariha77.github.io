/**
 * Home Page Logic - Mariha Tabassum Portfolio
 * Renders:
 * - Row 1: Summary on Left, Picture + Role + Download CV Dropdown on Right
 * - Row 2: List of Java Development and AI Engineering / Researcher Skills in Boxes
 */

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('home-row-1-container')) {
    initHomeRow1();
    initSkillsRow2();
    initCvDropdown();
    if (window.initOptimizedAvatar) {
      window.initOptimizedAvatar();
    }
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
});

/**
 * Render Row 1: 2 Columns in 1 Row
 */
function initHomeRow1() {
  const container = document.getElementById('home-row-1-container');
  if (!container || !PORTFOLIO_DATA) return;

  const { personal } = PORTFOLIO_DATA;

  container.innerHTML = `
    <!-- Column 1: Short Summary About Myself -->
    <div class="hero-summary-col">
      <div class="badge-pill-soft">
        <span class="pulse-dot"></span>
        <span>Open to Opportunities</span>
      </div>

      <h1 class="hero-name" id="hero-name">${personal.name}</h1>
      <p class="hero-headline" id="hero-headline">
        <span>🔬</span> <span>${personal.headline}</span>
      </p>

      <div class="hero-interest-tags" style="display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0 16px;">
        <span class="interest-chip"><i data-lucide="eye" style="width: 14px; height: 14px; color: var(--color-accent-hover);"></i> Computer Vision</span>
        <span class="interest-chip"><i data-lucide="brain" style="width: 14px; height: 14px; color: var(--color-accent-hover);"></i> Natural Language Processing (NLP)</span>
        <span class="interest-chip"><i data-lucide="coffee" style="width: 14px; height: 14px; color: var(--color-accent-hover);"></i> Java Spring Boot</span>
      </div>

      <p class="hero-bio" id="hero-bio">
        ${personal.shortBio}
      </p>

      <!-- Quick Stats Grid -->
      <div class="hero-stats-grid">
        ${personal.stats.map(stat => `
          <div class="stat-pill">
            <span class="stat-value">${stat.value}</span>
            <span class="stat-label">${stat.label}</span>
          </div>
        `).join('')}
      </div>

      <!-- Action & Social Links -->
      <div class="hero-actions-row">
        <a href="contact.html" class="nav-connect-btn" style="padding: 11px 24px; font-size: 0.95rem;">
          <i data-lucide="mail" style="width: 16px; height: 16px;"></i>
          <span>Let's Connect</span>
        </a>
        <div class="hero-socials" style="margin-left: 8px;">
          <a href="${personal.github}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="GitHub Profile">
            <i data-lucide="github"></i>
          </a>
          <a href="${personal.linkedin}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="LinkedIn Profile">
            <i data-lucide="linkedin"></i>
          </a>
          <a href="${personal.scholar}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Google Scholar Profile">
            <i data-lucide="graduation-cap"></i>
          </a>
        </div>
      </div>
    </div>

    <!-- Column 2: Picture + Current Role | Job Role + Download CV Dropdown -->
    <div class="hero-profile-col">
      <div class="profile-avatar-wrapper">
        <img id="profile-avatar" src="${personal.avatar}" alt="${personal.name} Portrait" class="profile-avatar-img">
        <div class="status-badge" title="Active in Research & Software Development"></div>
      </div>

      <!-- Current Role | Job Role: Researcher | Junior Software Engineer (Java) -->
      <div class="role-container" id="profile-role">
        <span class="role-title-main">Researcher</span>
        <span class="role-divider-line">|</span>
        <span class="role-badge-pill">Junior Software Engineer (Java)</span>
      </div>

      <!-- Option to Download CV with Dropdown -->
      <div class="cv-dropdown-wrapper" id="cv-dropdown-wrapper">
        <button type="button" class="cv-trigger-btn" id="cv-trigger-btn" aria-haspopup="true" aria-expanded="false" aria-controls="cv-dropdown-menu">
          <span class="cv-trigger-left">
            <i data-lucide="download" style="width: 18px; height: 18px;"></i>
            <span>Download CV</span>
          </span>
          <i data-lucide="chevron-down" class="cv-caret-icon" style="width: 16px; height: 16px;"></i>
        </button>

        <!-- Dropdown Menu with 3 CV choices -->
        <div class="cv-dropdown-menu" id="cv-dropdown-menu" role="menu" aria-label="Select CV Version">
          ${personal.cvOptions.map(option => `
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
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/**
 * Handle CV Dropdown toggle and interactions
 */
function initCvDropdown() {
  const wrapper = document.getElementById('cv-dropdown-wrapper');
  const triggerBtn = document.getElementById('cv-trigger-btn');
  const menu = document.getElementById('cv-dropdown-menu');

  if (!wrapper || !triggerBtn || !menu) return;

  triggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = wrapper.classList.toggle('open');
    triggerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) {
      wrapper.classList.remove('open');
      triggerBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wrapper.classList.contains('open')) {
      wrapper.classList.remove('open');
      triggerBtn.setAttribute('aria-expanded', 'false');
      triggerBtn.focus();
    }
  });

  menu.addEventListener('click', (e) => {
    const item = e.target.closest('.cv-option-item');
    if (item) {
      const cvTitle = item.querySelector('.cv-opt-title').textContent;
      if (window.showToast) {
        window.showToast(`📥 Downloading ${cvTitle}...`);
      }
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
  if (!container || !PORTFOLIO_DATA) return;

  const { javaDevelopment, aiEngineering } = PORTFOLIO_DATA.skills;

  const renderSkillBox = (categoryData, isJava) => {
    return `
      <div class="skill-category-box">
        <div class="box-header">
          <div class="box-title-wrap">
            <div class="box-icon-avatar">
              ${isJava ? '☕' : '🔬'}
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
              <h4 class="subgroup-title">${group.title}</h4>
              <div class="skills-grid-inner">
                ${group.skills.map(skill => `
                  <div class="skill-unit-card">
                    <div class="unit-top">
                      <span class="unit-name">${skill.name}</span>
                      <span class="unit-tag">${skill.tag}</span>
                    </div>
                    <div class="unit-bar-bg" aria-hidden="true">
                      <div class="unit-bar-fill" style="width: ${skill.level}%;"></div>
                    </div>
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
      <!-- Box 1: Java Development -->
      ${renderSkillBox(javaDevelopment, true)}

      <!-- Box 2: AI Engineering & Research -->
      ${renderSkillBox(aiEngineering, false)}
    </div>
  `;
}
