/**
 * Education Page Logic - Mariha Tabassum Portfolio
 * Dynamic academic profile, thesis spotlight, honors, and coursework
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('education-content-container');
  if (container && PORTFOLIO_DATA && PORTFOLIO_DATA.education) {
    renderEducation(PORTFOLIO_DATA.education, container);
    if (window.lucide) window.lucide.createIcons();
  }
});

function renderEducation(educationList, container) {
  container.innerHTML = `
    <div class="education-grid">
      ${educationList.map(edu => `
        <div class="education-card">
          <div class="edu-header">
            <div class="edu-icon-wrap">
              <i data-lucide="${edu.icon || 'graduation-cap'}"></i>
            </div>
            <div>
              <h3 class="edu-degree">${edu.degree}</h3>
              <p class="edu-institution">${edu.institution} ${edu.college ? `&middot; ${edu.college}` : ''} ${edu.board ? `&middot; <span style="font-weight: 600; color: var(--color-accent-hover);">${edu.board}</span>` : ''}</p>
            </div>
            <div class="edu-meta-right">
              <span class="edu-period">${edu.period}</span>
              <span class="edu-gpa-badge">${edu.gpa}</span>
            </div>
          </div>

          ${edu.honors ? `
            <div class="edu-honors-banner">
              <i data-lucide="award" style="width: 18px; height: 18px; color: var(--color-accent-hover);"></i>
              <span><strong>Distinction:</strong> ${edu.honors}</span>
            </div>
          ` : ''}

          ${edu.thesis ? `
            <div class="edu-thesis-box">
              <div class="thesis-header">
                <i data-lucide="book-open" style="width: 16px; height: 16px;"></i>
                <span class="thesis-label">Undergraduate Research & Capstone</span>
              </div>
              <h4 class="thesis-title">"${edu.thesis}"</h4>
              ${edu.thesisDetails ? `<p class="thesis-supervisor">${edu.thesisDetails}</p>` : ''}
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}
