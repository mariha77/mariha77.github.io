/**
 * Research Portfolio Page Logic - Mariha Tabassum Portfolio
 * Dynamic publication cards, abstract toggles, and BibTeX citation modal
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('research-content-container');
  if (container && PORTFOLIO_DATA && PORTFOLIO_DATA.research) {
    renderResearch(PORTFOLIO_DATA.research, container);
    initBibtexModal();
    if (window.lucide) window.lucide.createIcons();
  }
});

function renderResearch(researchList, container) {
  container.innerHTML = `
    <!-- Research Themes & Domains -->
    <div class="research-domains-bar">
      <span class="domain-pill active"><i data-lucide="layers" style="width: 14px; height: 14px;"></i> All Publications</span>
      <span class="domain-pill"><i data-lucide="eye" style="width: 14px; height: 14px;"></i> Computer Vision</span>
      <span class="domain-pill"><i data-lucide="brain" style="width: 14px; height: 14px;"></i> Natural Language Processing (NLP)</span>
      <span class="domain-pill"><i data-lucide="cpu" style="width: 14px; height: 14px;"></i> Retrieval-Augmented Generation</span>
      <span class="domain-pill"><i data-lucide="shield-check" style="width: 14px; height: 14px;"></i> Model Verification & Robustness</span>
    </div>

    <!-- Publications List -->
    <div class="publications-list">
      ${researchList.map(pub => `
        <article class="paper-card" id="${pub.id}">
          <div class="paper-top-row">
            <div class="paper-meta-left">
              <span class="paper-type-badge">${pub.type}</span>
              <span class="paper-year-badge">${pub.year}</span>
            </div>
            <span class="paper-status-tag ${pub.status.includes('Published') || pub.status.includes('Presented') || pub.status.includes('Completed') ? 'status-published' : 'status-review'}">${pub.status}</span>
          </div>

          <h3 class="paper-title">${pub.title}</h3>
          <p class="paper-authors">
            <strong>Authors:</strong> <span class="author-highlight">${pub.authors}</span>
          </p>

          <p class="paper-venue">
            <i data-lucide="book-marked" style="width: 16px; height: 16px;"></i>
            <span>${pub.venue} &middot; <code>${pub.doi}</code></span>
          </p>
          ${pub.location ? `
            <p style="font-size: 0.85rem; color: var(--color-text-muted); margin: -8px 0 14px; display: flex; align-items: center; gap: 6px;">
              <i data-lucide="map-pin" style="width: 13px; height: 13px; color: var(--color-accent);"></i>
              <span>${pub.location}</span>
            </p>
          ` : ''}

          <div class="paper-abstract-box">
            <div class="abstract-header">
              <span class="abstract-title">Abstract</span>
            </div>
            <p class="abstract-text">${pub.abstract}</p>
          </div>

          <div class="paper-actions-bar">
            <a href="${pub.codeUrl}" target="_blank" rel="noopener noreferrer" class="paper-action-btn btn-code">
              <i data-lucide="github" style="width: 15px; height: 15px;"></i>
              <span>View Code</span>
            </a>
            <button type="button" class="paper-action-btn btn-cite" data-bibtex-id="${pub.id}">
              <i data-lucide="quote" style="width: 15px; height: 15px;"></i>
              <span>Cite (BibTeX)</span>
            </button>
            <a href="assets/cv/Mariha_Tabassum_Researcher_CV.html" target="_blank" class="paper-action-btn btn-pdf">
              <i data-lucide="file-text" style="width: 15px; height: 15px;"></i>
              <span>View in CV</span>
            </a>
          </div>
        </article>
      `).join('')}
    </div>

    <!-- BibTeX Citation Modal Container -->
    <div class="modal-backdrop" id="bibtex-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" style="display: none;">
      <div class="modal-box">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            <i data-lucide="quote" style="width: 20px; height: 20px; color: var(--color-accent);"></i>
            <h3 class="modal-title" id="modal-title">BibTeX Citation</h3>
          </div>
          <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Close Citation Modal">&times;</button>
        </div>
        <div class="modal-body">
          <pre class="bibtex-code-display"><code id="bibtex-code-content"></code></pre>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-copy-citation" id="btn-copy-citation">
            <i data-lucide="copy" style="width: 16px; height: 16px;"></i>
            <span id="copy-btn-text">Copy BibTeX</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function initBibtexModal() {
  const modal = document.getElementById('bibtex-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const codeContent = document.getElementById('bibtex-code-content');
  const copyBtn = document.getElementById('btn-copy-citation');
  const copyBtnText = document.getElementById('copy-btn-text');

  if (!modal || !closeBtn || !codeContent || !copyBtn) return;

  // Open modal on cite button click
  document.querySelectorAll('.btn-cite').forEach(btn => {
    btn.addEventListener('click', () => {
      const pubId = btn.getAttribute('data-bibtex-id');
      const pub = PORTFOLIO_DATA.research.find(p => p.id === pubId);
      if (pub) {
        codeContent.textContent = pub.bibtex;
        modal.style.display = 'flex';
        copyBtnText.textContent = 'Copy BibTeX';
      }
    });
  });

  // Close modal
  const closeModal = () => {
    modal.style.display = 'none';
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
  });

  // Copy citation to clipboard
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(codeContent.textContent);
      copyBtnText.textContent = 'Copied to Clipboard!';
      if (window.showToast) {
        window.showToast('📋 BibTeX citation copied to clipboard!');
      }
      setTimeout(() => {
        copyBtnText.textContent = 'Copy BibTeX';
      }, 2500);
    } catch (err) {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = codeContent.textContent;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      copyBtnText.textContent = 'Copied!';
      if (window.showToast) {
        window.showToast('📋 BibTeX citation copied to clipboard!');
      }
    }
  });
}
