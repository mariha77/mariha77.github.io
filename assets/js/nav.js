/**
 * Shared Navigation & UI Module - Mariha Tabassum Portfolio
 * Manages responsive header, mobile navigation, active states, and shared UI helpers
 */

document.addEventListener('DOMContentLoaded', () => {
  initSharedNav();
  initSharedFooter();
  initToastNotification();
  initOptimizedAvatar();
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/**
 * Initialize shared navigation interactions and active link highlighting
 */
function initSharedNav() {
  const currentPath = window.location.pathname;
  let pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';
  if (!pageName.endsWith('.html')) pageName = 'index.html';

  // Highlight active link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName || (pageName === 'index.html' && (href === 'index.html' || href === './' || href === '#home'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on navigation click
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Sticky header shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
}

/**
 * Render shared footer if container exists
 */
function initSharedFooter() {
  const footerContainer = document.getElementById('site-footer-container');
  if (!footerContainer) return;

  const currentYear = new Date().getFullYear();
  footerContainer.innerHTML = `
    <footer class="site-footer" role="contentinfo">
      <div class="container footer-content">
        <div class="footer-brand">
          <div class="footer-logo">
            <img src="assets/images/MyPhoto.jpg" alt="Mariha Tabassum" class="brand-avatar-mini">
            <span>Mariha Tabassum<span class="brand-dot">.</span></span>
          </div>
          <p class="footer-desc">Researcher | Junior Software Engineer (Java) exploring artificial intelligence research and robust backend software architecture.</p>
        </div>

        <div class="footer-links-group">
          <div class="footer-col">
            <h4 class="footer-heading">Navigation</h4>
            <ul class="footer-list">
              <li><a href="index.html">Home</a></li>
              <li><a href="experience.html">Work Experience</a></li>
              <li><a href="education.html">Education</a></li>
              <li><a href="activities.html">Activities</a></li>
              <li><a href="research.html">Research</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Connect</h4>
            <ul class="footer-list">
              <li><a href="https://github.com/marihatabassum" target="_blank" rel="noopener noreferrer"><i data-lucide="github" style="width: 14px; height: 14px;"></i> GitHub</a></li>
              <li><a href="https://linkedin.com/in/mariha-tabassum" target="_blank" rel="noopener noreferrer"><i data-lucide="linkedin" style="width: 14px; height: 14px;"></i> LinkedIn</a></li>
              <li><a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer"><i data-lucide="graduation-cap" style="width: 14px; height: 14px;"></i> Google Scholar</a></li>
              <li><a href="contact.html"><i data-lucide="mail" style="width: 14px; height: 14px;"></i> Contact Direct</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="container footer-bottom">
        <p>&copy; ${currentYear} Mariha Tabassum. Built with static semantic web standards &middot; Hosted on GitHub Pages.</p>
        <div class="palette-swatch" title="Theme Palette: #FFF5E4, #FFE3E1, #FFD1D1, #FF9494">
          <span style="background: #FFF5E4;"></span>
          <span style="background: #FFE3E1;"></span>
          <span style="background: #FFD1D1;"></span>
          <span style="background: #FF9494;"></span>
        </div>
      </div>
    </footer>
  `;
}

/**
 * Toast notification for downloads and actions
 */
function initToastNotification() {
  if (document.getElementById('toast-notice')) return;
  const toast = document.createElement('div');
  toast.id = 'toast-notice';
  toast.className = 'toast-notice';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
}

function showToast(message) {
  const toast = document.getElementById('toast-notice');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
window.showToast = showToast;

/**
 * Automatically focuses and crops user portrait to produce a crystal-clear,
 * high-definition headshot without blur or pixel degradation.
 */
function initOptimizedAvatar() {
  const avatarElements = document.querySelectorAll('.profile-avatar-img, .brand-avatar-mini, .contact-mini-img');
  if (!avatarElements.length) return;

  // Check if high-res cropped version is already cached in memory / sessionStorage
  const cachedCropped = sessionStorage.getItem('mt_avatar_cropped_hd');
  if (cachedCropped) {
    avatarElements.forEach(el => {
      el.src = cachedCropped;
      el.style.objectPosition = 'center';
    });
    return;
  }

  const rawImage = new Image();
  rawImage.src = 'assets/images/MyPhoto.jpg';
  rawImage.onload = () => {
    try {
      const nw = rawImage.naturalWidth;
      const nh = rawImage.naturalHeight;
      if (!nw || !nh) return;

      // Create high-res 800x800 square canvas
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Crop box centered tightly on Mariha's face & shoulders
      // Face center: 43.5% horizontal, 53.5% vertical
      const cropSize = nw * 0.44; // Zoom into headshot region
      const cropX = (nw * 0.435) - (cropSize / 2);
      const cropY = (nh * 0.535) - (cropSize / 2);

      ctx.drawImage(rawImage, cropX, cropY, cropSize, cropSize, 0, 0, 800, 800);

      const highResDataUrl = canvas.toDataURL('image/jpeg', 0.96);
      sessionStorage.setItem('mt_avatar_cropped_hd', highResDataUrl);

      avatarElements.forEach(el => {
        el.src = highResDataUrl;
        el.style.objectPosition = 'center';
      });
    } catch (e) {
      // Fallback gracefully
    }
  };
}
window.initOptimizedAvatar = initOptimizedAvatar;

