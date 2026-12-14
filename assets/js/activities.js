/**
 * Extra-Curricular Activities Page Logic - Mariha Tabassum Portfolio
 * Dynamic leadership, tournaments, competitive programming, and technical workshop cards
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('activities-content-container');
  if (container && PORTFOLIO_DATA && PORTFOLIO_DATA.activities) {
    renderActivities(PORTFOLIO_DATA.activities, container);
    if (window.lucide) window.lucide.createIcons();
  }
});

function getCategoryIcon(category) {
  if (category.includes('Athletics') || category.includes('Sports')) return 'trophy';
  if (category.includes('Competitive')) return 'code-2';
  if (category.includes('Government') || category.includes('Certification')) return 'award';
  if (category.includes('Workshop')) return 'terminal';
  return 'users';
}

function renderActivities(activities, container) {
  container.innerHTML = `
    <div class="activities-cards-grid">
      ${activities.map((act, index) => `
        <div class="activity-card" data-index="${index}">
          <div class="activity-card-top">
            <span class="activity-category-badge">
              <i data-lucide="${getCategoryIcon(act.category)}" style="width: 13px; height: 13px;"></i>
              <span>${act.category}</span>
            </span>
            <span class="activity-period">
              <i data-lucide="calendar" style="width: 13px; height: 13px;"></i>
              <span>${act.period}</span>
            </span>
          </div>

          <h3 class="activity-title">${act.title}</h3>
          
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
            <p class="activity-org" style="margin: 0;">
              <i data-lucide="map-pin" style="width: 14px; height: 14px; color: var(--color-accent);"></i>
              <span>${act.organization}</span>
            </p>
            ${act.badge ? `
              <span class="tech-tag" style="background: var(--color-surface-card); border-color: var(--color-accent); color: var(--color-accent-hover); font-weight: 700; font-size: 0.75rem;">
                ${act.badge}
              </span>
            ` : ''}
          </div>

          <p class="activity-desc">${act.description}</p>

          <div class="activity-highlights">
            <h4 class="highlights-heading">Key Highlights & Impact</h4>
            <ul class="highlights-list">
              ${act.highlights.map(item => `
                <li>
                  <i data-lucide="check-circle-2" class="highlight-bullet-icon" style="color: var(--color-accent-hover);"></i>
                  <span>${item}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
