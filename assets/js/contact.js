/**
 * Contact Page Logic - Mariha Tabassum Portfolio
 * Dynamic contact card, inquiry form validation, and direct email triggers
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('contact-content-container');
  if (container && PORTFOLIO_DATA && PORTFOLIO_DATA.personal) {
    renderContact(PORTFOLIO_DATA.personal, container);
    initContactForm();
    if (window.initOptimizedAvatar) {
      window.initOptimizedAvatar();
    }
    if (window.lucide) window.lucide.createIcons();
  }
});

function renderContact(personal, container) {
  container.innerHTML = `
    <div class="contact-layout-grid">
      <!-- Left Card: Contact Information -->
      <div class="contact-info-card">
        <div class="contact-avatar-badge">
          <img src="${personal.avatar}" alt="${personal.name}" class="contact-mini-img">
          <div>
            <h3 class="contact-name">${personal.name}</h3>
            <p class="contact-role">Researcher | Junior Software Engineer (Java)</p>
          </div>
        </div>

        <p class="contact-intro">
          I am actively exploring research collaborations in AI/NLP and opportunities in Java software engineering. Whether you have an academic inquiry, a technical discussion, or an open role, feel free to reach out!
        </p>

        <div class="contact-channels-list">
          <a href="mailto:${personal.email}" class="contact-channel-item">
            <div class="channel-icon-box">
              <i data-lucide="mail"></i>
            </div>
            <div>
              <span class="channel-label">Direct Email</span>
              <span class="channel-value">${personal.email}</span>
            </div>
          </a>

          <a href="${personal.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-channel-item">
            <div class="channel-icon-box">
              <i data-lucide="linkedin"></i>
            </div>
            <div>
              <span class="channel-label">LinkedIn</span>
              <span class="channel-value">linkedin.com/in/mariha-tabassum</span>
            </div>
          </a>

          <a href="${personal.github}" target="_blank" rel="noopener noreferrer" class="contact-channel-item">
            <div class="channel-icon-box">
              <i data-lucide="github"></i>
            </div>
            <div>
              <span class="channel-label">GitHub</span>
              <span class="channel-value">github.com/marihatabassum</span>
            </div>
          </a>

          <a href="${personal.scholar}" target="_blank" rel="noopener noreferrer" class="contact-channel-item">
            <div class="channel-icon-box">
              <i data-lucide="graduation-cap"></i>
            </div>
            <div>
              <span class="channel-label">Google Scholar</span>
              <span class="channel-value">citations?user=mariha-tabassum</span>
            </div>
          </a>
        </div>
      </div>

      <!-- Right Card: Interactive Inquiry Form -->
      <div class="contact-form-card">
        <h3 class="form-heading">Send a Message</h3>
        <p class="form-subheading">Fill in the form below and I will get back to you promptly.</p>

        <form id="contact-inquiry-form" class="inquiry-form" novalidate>
          <div class="form-group">
            <label for="sender-name" class="form-label">Your Name</label>
            <input type="text" id="sender-name" name="name" class="form-input" placeholder="e.g. Dr. Alex Mercer / Sarah Chen" required>
          </div>

          <div class="form-group">
            <label for="sender-email" class="form-label">Email Address</label>
            <input type="email" id="sender-email" name="email" class="form-input" placeholder="e.g. name@company.org" required>
          </div>

          <div class="form-group">
            <label for="inquiry-subject" class="form-label">Subject</label>
            <input type="text" id="inquiry-subject" name="subject" class="form-input" placeholder="e.g. Research Collaboration / Junior Java Engineer Role" required>
          </div>

          <div class="form-group">
            <label for="inquiry-message" class="form-label">Message</label>
            <textarea id="inquiry-message" name="message" rows="5" class="form-input form-textarea" placeholder="Write your inquiry or project details here..." required></textarea>
          </div>

          <button type="submit" class="nav-connect-btn form-submit-btn">
            <i data-lucide="send" style="width: 16px; height: 16px;"></i>
            <span>Send Message</span>
          </button>
        </form>
      </div>
    </div>
  `;
}

function initContactForm() {
  const form = document.getElementById('contact-inquiry-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const subject = document.getElementById('inquiry-subject').value.trim();
    const message = document.getElementById('inquiry-message').value.trim();

    if (!name || !email || !subject || !message) {
      if (window.showToast) {
        window.showToast('⚠️ Please fill out all required fields before submitting.');
      }
      return;
    }

    // Compose mailto link fallback
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailtoUrl;

    if (window.showToast) {
      window.showToast('✉️ Opening your email client to send message...');
    }
    form.reset();
  });
}
