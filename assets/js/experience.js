/**
 * Work Experience Page Logic - Mariha Tabassum Portfolio
 * Dynamic company-grouped timeline rendering, LinkedIn-matched structure,
 * personal reflection quote, official credentials, and verified certificate modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('experience-timeline-container');
  if (container && PORTFOLIO_DATA && PORTFOLIO_DATA.experience) {
    renderExperience(PORTFOLIO_DATA.experience, container);
    initCertificateModal();
    if (window.lucide) window.lucide.createIcons();
  }
});

function renderExperience(companies, container) {
  container.innerHTML = companies.map(company => `
    <div class="company-exp-card">
      <!-- Company Overview Header -->
      <div class="company-header-block">
        <div class="company-info-wrap">
          <img src="${company.logo}" alt="${company.company} Logo" class="company-logo-img">
          <div>
            <h2 class="company-name-title">${company.company}</h2>
            <div class="company-meta-pills">
              <span class="company-duration-pill">${company.totalDuration}</span>
              <span>&bull;</span>
              <span>${company.workplaceType}</span>
              <span>&bull;</span>
              <span><i data-lucide="map-pin" style="width: 13px; height: 13px; display: inline; vertical-align: -1px;"></i> ${company.location}</span>
            </div>
          </div>
        </div>

        <div class="company-badge-wrap">
          <span class="timeline-type-pill" style="display: inline-flex; align-items: center; gap: 6px;">
            <i data-lucide="shield-check" style="width: 14px; height: 14px; color: var(--color-accent-hover);"></i>
            Verified Industry Experience
          </span>
        </div>
      </div>

      <!-- Nested Consecutive Roles Connected Timeline -->
      <div class="company-roles-timeline">
        ${company.roles.map(role => `
          <div class="role-timeline-entry" id="${role.id}">
            <div class="role-timeline-dot"></div>
            
            <div class="role-entry-content">
              <div class="role-entry-header">
                <div>
                  <h3 class="role-entry-title">${role.title}</h3>
                  <div class="role-entry-type">${role.employmentType}</div>
                </div>
                <div class="role-entry-period-badge">
                  <i data-lucide="calendar" style="width: 14px; height: 14px;"></i>
                  <span>${role.period}</span>
                </div>
              </div>

              <div class="role-entry-location">
                <i data-lucide="map-pin" style="width: 14px; height: 14px; color: var(--color-accent);"></i>
                <span>${role.location}</span>
              </div>

              ${role.statement ? `
                <div class="role-statement-quote">
                  &ldquo;${role.statement}&rdquo;
                </div>
              ` : ''}

              <p class="timeline-desc" style="margin-bottom: 12px; line-height: 1.6;">
                ${role.summary}
              </p>

              <div class="role-responsibilities-title">
                <i data-lucide="sparkles" style="width: 15px; height: 15px; color: var(--color-accent);"></i>
                <span>Core Engineering Responsibilities & Impact</span>
              </div>

              <ul class="role-responsibilities-list">
                ${role.achievements.map(item => `
                  <li class="role-responsibility-item">
                    <i data-lucide="check-circle-2" class="role-check-icon"></i>
                    <span>${item}</span>
                  </li>
                `).join('')}
              </ul>

              ${role.media ? `
                <div class="role-media-card" id="btn-view-certificate" role="button" tabindex="0" aria-label="View Certificate of Internship" title="Click to view full certificate">
                  <img src="${role.media.thumbnail}" alt="${role.media.title}" class="role-media-thumb">
                  <div class="role-media-info">
                    <div class="role-media-title">
                      <i data-lucide="award" style="width: 15px; height: 15px; color: var(--color-accent); display: inline; vertical-align: -2px;"></i>
                      ${role.media.title}
                    </div>
                    <div class="role-media-sub">
                      <code>${role.media.filename}</code> &bull; Verified Credential
                    </div>
                  </div>
                  <div style="margin-left: auto;">
                    <span class="tech-tag" style="background: var(--color-surface); border-color: var(--color-accent); color: var(--color-accent-hover); display: inline-flex; align-items: center; gap: 4px;">
                      <i data-lucide="eye" style="width: 12px; height: 12px;"></i> View
                    </span>
                  </div>
                </div>
              ` : ''}

              <!-- Skills Line (LinkedIn 💎 style) -->
              <div class="role-skills-diamond-row">
                <span class="role-diamond-label">
                  <span>💎</span>
                  <span>Skills:</span>
                </span>
                ${role.skills.map(skill => `
                  <span class="tech-tag">${skill}</span>
                `).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function initCertificateModal() {
  const trigger = document.getElementById('btn-view-certificate');
  if (!trigger) return;

  // Create modal container if not exists
  let modal = document.getElementById('certificate-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'certificate-modal';
    modal.className = 'cert-modal-backdrop';
    modal.style.cssText = `
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(45, 36, 36, 0.7);
      backdrop-filter: blur(5px);
      z-index: 9999;
      align-items: center;
      justify-content: center;
      padding: 20px;
    `;
    modal.innerHTML = `
      <div class="cert-modal-box" style="
        background: var(--color-bg);
        border: 2px solid var(--color-border);
        border-radius: var(--radius-lg);
        max-width: 680px;
        width: 100%;
        padding: 24px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.25);
        position: relative;
        animation: modalFadeIn 0.25s ease-out;
      ">
        <button id="cert-modal-close" aria-label="Close Certificate View" style="
          position: absolute;
          top: 16px;
          right: 16px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 50%;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 1.1rem;
          color: var(--color-text-main);
        ">&times;</button>

        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
          <i data-lucide="award" style="width: 22px; height: 22px; color: var(--color-accent);"></i>
          <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--color-text-main); margin: 0;">Verified Certificate of Internship</h3>
        </div>

        <div style="background: #fff; border: 1px solid var(--color-border); border-radius: 8px; padding: 12px; margin-bottom: 16px; text-align: center;">
          <img src="assets/images/certificate_thumbnail.svg" alt="Certificate of Internship - Mariha Tabassum" style="max-width: 100%; height: auto; border-radius: 4px;">
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
          <div style="font-size: 0.85rem; color: var(--color-text-muted);">
            <strong>File:</strong> <code>IMG_20260117_152439.jpg.jpeg</code> &bull; Nanosoft
          </div>
          <button id="cert-modal-btn-close" class="nav-connect-btn" style="padding: 8px 18px; font-size: 0.875rem;">
            Close Preview
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    };

    modal.querySelector('#cert-modal-close').addEventListener('click', closeModal);
    modal.querySelector('#cert-modal-btn-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
    });
  }

  const openModal = () => {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (window.lucide) window.lucide.createIcons();
  };

  trigger.addEventListener('click', openModal);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });
}
