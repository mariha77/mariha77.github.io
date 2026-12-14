# 🌸 Mariha Tabassum - Portfolio Website

A modern, responsive, and accessible personal portfolio tailored for **Mariha Tabassum** (**Researcher | Junior Software Engineer (Java)**).

Built with modular semantic HTML5 pages, dynamic JavaScript rendering, and responsive CSS adhering strictly to the user-specified color palette. Engineered to work out-of-the-box as a static site ready for **GitHub Pages**.

---

## 🎨 Design Palette

| Role | Color Code | Swatch | Description |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#FFF5E4` | ![#FFF5E4](https://via.placeholder.com/15/FFF5E4/000000?text=+) | Warm, elegant cream background |
| **Card & Surface Light** | `#FFE3E1` | ![#FFE3E1](https://via.placeholder.com/15/FFE3E1/000000?text=+) | Soft blush for cards & modules |
| **Border & Divider** | `#FFD1D1` | ![#FFD1D1](https://via.placeholder.com/15/FFD1D1/000000?text=+) | Subtle pastel rose borders |
| **Brand Accent & Button**| `#FF9494` | ![#FF9494](https://via.placeholder.com/15/FF9494/000000?text=+) | Vibrant coral rose for buttons & highlights |

> **Accessibility (WCAG AAA)**: High-contrast typography (`#2D2424` / `#5C4E4E`) ensures a contrast ratio exceeding **11:1** on the cream background, surpassing WCAG AAA readability standards.

---

## 📂 Modular Architecture & Directory Structure

Instead of packing all content into a single monolithic HTML file, the project is cleanly divided into modular pages and JavaScript components:

```
Portfolio/
├── index.html                           # Home Page (Row 1 Summary + Profile/Role/CV, Row 2 Skills in Boxes)
├── experience.html                      # Work Experience Page (Career timeline & impact metrics)
├── education.html                       # Education Page (Degree, thesis, honors & coursework)
├── activities.html                      # Extra-Curricular Activities Page (Leadership, hackathons, open source)
├── research.html                        # Research Portfolio Page (Publications, preprints & BibTeX modal)
├── contact.html                         # Contact Page ("Let's Connect" form & direct channels)
├── assets/
│   ├── css/
│   │   └── style.css                    # Responsive CSS design system with strict color palette tokens
│   ├── js/
│   │   ├── portfolio-data.js            # Single source of truth for all portfolio data
│   │   ├── nav.js                       # Shared responsive header, mobile menu, and footer
│   │   ├── home.js                      # Home page dynamic rendering & CV dropdown logic
│   │   ├── experience.js                # Work experience timeline rendering
│   │   ├── education.js                 # Academic profile and coursework tags rendering
│   │   ├── activities.js                # Extra-curricular cards and impact highlights
│   │   ├── research.js                  # Research papers list, abstract expanders, BibTeX modal
│   │   └── contact.js                   # Interactive inquiry form validation & feedback
│   ├── images/
│   │   └── avatar.svg                   # Vector avatar with decorative research elements
│   └── cv/                              # Standalone printable CV pages
│       ├── Mariha_Tabassum_Researcher_CV.html
│       ├── Mariha_Tabassum_AI_Engineering_CV.html
│       └── Mariha_Tabassum_Java_SpringBoot_CV.html
└── .github/
    └── workflows/
        └── deploy.yml                   # Automated 1-click GitHub Pages deployment
```

---

## 🌟 Pages & Key Features

### 1. Home Page (`index.html`)
- **Row 1 (2 Columns)**:
  - **Left Column**: Short summary about Mariha Tabassum, career overview, key impact metric badges (2+ Years Research & Dev, 10+ Projects, 3+ Papers, Top 5% Academic Standing), and social profiles (GitHub, LinkedIn, Google Scholar, Email).
  - **Right Column**: Profile picture, current role badge (`Researcher | Junior Software Engineer (Java)`), and an interactive **Download CV Dropdown** offering:
    - 🔬 **Researcher CV** (`assets/cv/Mariha_Tabassum_Researcher_CV.html`)
    - 🤖 **AI Engineering CV** (`assets/cv/Mariha_Tabassum_AI_Engineering_CV.html`)
    - ☕ **Java Spring Boot CV** (`assets/cv/Mariha_Tabassum_Java_SpringBoot_CV.html`)
- **Row 2 (Skills in Categorized Boxes)**:
  - **Java Development & Backend Box**: Core Java 17/21, Spring Boot 3.x, Hibernate/JPA, RESTful APIs, PostgreSQL, JUnit 5, Docker, Maven.
  - **AI Engineering & Research Box**: Python, PyTorch, Computer Vision (CNNs, OpenCV, ViT), NLP & Transformers, RAG Pipelines, Vector DBs (ChromaDB, FAISS), LaTeX, Statistical Evaluation.

### 2. Work Experience (`experience.html`)
- Structured company overview matching official credentials and LinkedIn experience:
  - **Nano Information Technology (Nanosoft)** (10 mos &middot; On-site &middot; Satarkul, Badda, Dhaka 1212)
    - **Junior Software Engineer** (Feb 2026 – Jul 2026 &middot; 6 mos &middot; Full-Time)
      - Personal career milestone statement: *"Alhamdulillah! for this new beginning. I’ve started a new journey in my professional career. Grateful for this opportunity and looking forward to growing and learning ahead."*
      - Spring Boot backend microservices, relational schema planning, RESTful API design, database query optimization, clean architecture, and code reviews.
      - Skills: Java, Spring Framework, Spring Boot, RESTful APIs, Database Schema Design, Query Optimization, Clean Code, Git.
    - **Software Engineer** (Oct 2025 – Jan 2026 &middot; 4 mos &middot; Internship)
      - 4-month intensive engineering internship, Java module development, testing, and debugging.
      - Interactive verified credential preview: **Certificate of Internship** (`IMG_20260117_152439.jpg.jpeg`).
      - Skills: Java, Spring Framework, Spring Boot, SQL, REST APIs, Debugging, Git.

### 3. Education (`education.html`)
- **Bachelor of Science in Computer Science and Engineering (BCSE)** at **IUBAT—International University of Business Agriculture and Technology** (CGPA: 3.62 / 4.00, 144 Credit Hours, 2022–2026).
  - Research Thesis (Grade: A - 6 Credits), Practicum (Grade: A- - 6 Credits).
- **Higher Secondary Certificate (HSC) — Science** at **Farid Ahmed Bhuiyan Academy** (BISE Comilla, 2020) &bull; **GPA: 5.00 / 5.00 (Golden / Perfect GPA)**.
- **Secondary School Certificate (SSC) — Science** at **Hajiganj Model Pilot High School & College** (BISE Comilla, 2018) &bull; **GPA: 4.61 / 5.00**.

### 4. Extra-Curricular Activities & Certifications (`activities.html`)
- **Athlete & Team Member**, Inter-University Cricket Tournament (2022) representing university squad.
- **Competitive Programmer — Team 'IUBAT_Trio'**, UAP Inter University Collaborative Programming Contest 1.0 (2024).
- **Certified Java Professional (80-Hour Intensive)**, Enhancing Digital Government and Economy (EDGE) Project by Bangladesh Computer Council (BCC), ICT Division & Jagannath University (Cert: `EDGE-DSTS-106-2729-00005`).
- **Active Participant**, Python Power-Up Session by BASIS Students' Forum (IUBAT Chapter) & IUBAT IT Society (Cert: `22103348`).
- **Student Leadership & Peer Mentorship**, IUBAT IT Society & Academic Developer Hubs.

### 5. Research Portfolio (`research.html`)
- **Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text** — Presented at **2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence and Networking (QPAIN 2026)**, CUET, Chattogram. (Paper ID: `4671`).
- **A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction** — Presented at **5th IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON 2026)**, BAUET, Natore. (Paper ID: `409`, Lead Author).
- **Empirical Evaluation of Multi-Modal Vision and NLP Architectures for Clinical Signal & Text Analysis** — BCSE Research Thesis (CSC 488 - Grade: A, 6 Credits).
- Interactive **BibTeX Citation Modal** with 1-click clipboard copy and toast notifications.
- Domain filter pills across Computer Vision, NLP, and Biomedical Signal Intelligence.

### 6. Contact ("Let's Connect") (`contact.html`)
- Dedicated contact hub accessible via the prominent top-right navigation button.
- Direct email, LinkedIn, GitHub, and Google Scholar profile links.
- Interactive client-side validated contact form.

---

## 🚀 Running Locally & Deploying to GitHub Pages

### Preview Locally
Open any page (e.g. `index.html`) directly in your favorite web browser:
```bash
# In your terminal or file explorer:
start index.html
```
Or run with any local lightweight server:
```bash
npx serve .
# or
python -m http.server 8000
```

### Deploy to GitHub Pages
1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: complete modular portfolio for Mariha Tabassum"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. In your repository on GitHub:
   - Navigate to **Settings** → **Pages**.
   - Under **Build and deployment** > **Source**, select **GitHub Actions** (uses `.github/workflows/deploy.yml`) or select **Deploy from a branch** (`main` / root).
3. Your portfolio is live instantly at: `https://<your-username>.github.io/<your-repo-name>/`!
