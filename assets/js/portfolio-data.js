/**
 * Portfolio Data for Mariha Tabassum
 * Single Source of Truth for all Pages and Components
 * Professional Role: Researcher | Junior Software Engineer (Java)
 */
const PORTFOLIO_DATA = {
  personal: {
    name: "Mariha Tabassum",
    pronouns: "she/her",
    headline: "Researcher | Junior Software Engineer (Java)",
    tagline: "Advancing Computer Vision & NLP Research alongside Robust Java Engineering",
    shortBio: "I am a dedicated Researcher and Junior Software Engineer (Java) driven by an eagerness to investigate emerging AI paradigms and develop clean, reliable Java applications. I am deeply interested in Computer Vision and Natural Language Processing (NLP), combining an academic foundation in empirical research with hands-on software development using Java, Spring Boot, and modern machine learning tools.",
    detailedBio: "My passion lies at the crossroads of empirical artificial intelligence research and structured backend engineering. In research, I actively investigate Computer Vision, Natural Language Processing (NLP), retrieval-augmented generation (RAG), and model verification. In software engineering, I specialize in building maintainable, object-oriented Java Spring Boot services, RESTful APIs, and relational database systems.",
    avatar: "assets/images/MyPhoto.jpg",
    status: "Available for Researcher & Junior Software Engineer (Java) Roles",
    location: "Global / Open to Remote & Relocation",
    email: "mariha.tabassum@example.com",
    github: "https://github.com/marihatabassum",
    linkedin: "https://linkedin.com/in/mariha-tabassum",
    scholar: "https://scholar.google.com/citations?user=mariha-tabassum",
    stats: [
      { value: "2+", label: "Years Research & Dev", icon: "code" },
      { value: "10+", label: "Projects Delivered", icon: "folder-git-2" },
      { value: "3+", label: "Research Publications", icon: "book-open" },
      { value: "3.62", label: "Undergraduate CGPA", icon: "award" }
    ],
    cvOptions: [
      {
        id: "researcher",
        name: "Researcher CV",
        badge: "Academic & Publications",
        filename: "Mariha_Tabassum_Researcher_CV.html",
        path: "assets/cv/Mariha_Tabassum_Researcher_CV.html",
        description: "Focus on empirical research, publications, RAG architectures, and NLP benchmarks."
      },
      {
        id: "ai-engineer",
        name: "AI Engineering CV",
        badge: "LLM, RAG & PyTorch",
        filename: "Mariha_Tabassum_AI_Engineering_CV.html",
        path: "assets/cv/Mariha_Tabassum_AI_Engineering_CV.html",
        description: "Focus on machine learning pipelines, PyTorch models, vector retrieval, and prompt engineering."
      },
      {
        id: "java-spring",
        name: "Java Spring Boot CV",
        badge: "Backend & Clean Architecture",
        filename: "Mariha_Tabassum_Java_SpringBoot_CV.html",
        path: "assets/cv/Mariha_Tabassum_Java_SpringBoot_CV.html",
        description: "Focus on Java 17/21, Spring Boot, RESTful APIs, Hibernate/JPA, and PostgreSQL."
      }
    ]
  },

  skills: {
    javaDevelopment: {
      category: "Java Development & Backend",
      description: "Clean architecture, robust object-oriented programming, and RESTful web services.",
      highlight: "Core Engineering",
      groups: [
        {
          title: "Core Java & Fundamentals",
          skills: [
            { name: "Java 17 / 21 (OOP, Streams, Lambdas)", level: 90, tag: "Proficient" },
            { name: "Object-Oriented Design & Clean Code", level: 90, tag: "Proficient" },
            { name: "Data Structures & Algorithms", level: 88, tag: "Strong" },
            { name: "Multithreading & Concurrency Basics", level: 80, tag: "Competent" }
          ]
        },
        {
          title: "Spring Framework & Microservices",
          skills: [
            { name: "Spring Boot 3.x", level: 88, tag: "Proficient" },
            { name: "Spring Data JPA & Hibernate", level: 85, tag: "Proficient" },
            { name: "RESTful API Design & OpenAPI/Swagger", level: 90, tag: "Proficient" },
            { name: "Spring Security & JWT Authentication", level: 80, tag: "Competent" }
          ]
        },
        {
          title: "Databases & Persistence",
          skills: [
            { name: "PostgreSQL & MySQL", level: 88, tag: "Proficient" },
            { name: "Database Schema Design & Indexing", level: 82, tag: "Competent" },
            { name: "Redis Caching Basics", level: 75, tag: "Intermediate" }
          ]
        },
        {
          title: "Build Tools, Testing & DevOps",
          skills: [
            { name: "Maven & Gradle", level: 85, tag: "Proficient" },
            { name: "JUnit 5 & Mockito", level: 88, tag: "Proficient" },
            { name: "Git, GitHub & CI/CD Actions", level: 85, tag: "Proficient" },
            { name: "Docker Containerization", level: 78, tag: "Competent" }
          ]
        }
      ]
    },

    aiEngineering: {
      category: "AI Engineering & Research",
      description: "Deep learning models, natural language processing, and RAG evaluation systems.",
      highlight: "Research & Applied AI",
      groups: [
        {
          title: "Machine Learning & Frameworks",
          skills: [
            { name: "Python 3 & Scientific Stack (NumPy, Pandas)", level: 92, tag: "Proficient" },
            { name: "PyTorch Deep Learning", level: 85, tag: "Proficient" },
            { name: "Scikit-Learn (Classification, Regression)", level: 88, tag: "Proficient" },
            { name: "Model Evaluation & Statistical Rigor", level: 88, tag: "Strong" }
          ]
        },
        {
          title: "Computer Vision & Visual Intelligence",
          skills: [
            { name: "Convolutional Neural Networks (CNNs)", level: 86, tag: "Proficient" },
            { name: "OpenCV & Image Preprocessing", level: 85, tag: "Proficient" },
            { name: "Vision Transformers (ViT) & Multi-modal", level: 82, tag: "Competent" },
            { name: "Object Detection & Image Segmentation", level: 80, tag: "Competent" }
          ]
        },
        {
          title: "Natural Language Processing & LLMs",
          skills: [
            { name: "Transformer Architectures & Attention", level: 85, tag: "Proficient" },
            { name: "Hugging Face Transformers & Datasets", level: 84, tag: "Proficient" },
            { name: "LLM Prompt Engineering & Alignment", level: 86, tag: "Proficient" },
            { name: "Tokenization & Semantic Embeddings", level: 88, tag: "Proficient" }
          ]
        },
        {
          title: "RAG & Vector Retrieval",
          skills: [
            { name: "Retrieval-Augmented Generation (RAG)", level: 88, tag: "Proficient" },
            { name: "Vector Databases (ChromaDB, FAISS)", level: 82, tag: "Competent" },
            { name: "LangChain & LlamaIndex Pipelines", level: 80, tag: "Competent" },
            { name: "Hallucination Detection & Benchmarks", level: 85, tag: "Proficient" }
          ]
        },
        {
          title: "Research Methodology & Experimentation",
          skills: [
            { name: "Scientific Literature Review & Synthesis", level: 92, tag: "Strong" },
            { name: "Empirical Ablation Studies & Baselines", level: 88, tag: "Proficient" },
            { name: "LaTeX Paper Drafting & BibTeX", level: 90, tag: "Proficient" },
            { name: "Reproducible Research & Jupyter", level: 92, tag: "Proficient" }
          ]
        }
      ]
    }
  },

  experience: [
    {
      id: "exp-nanosoft",
      company: "Nano Information Technology (Nanosoft)",
      logo: "assets/images/nanosoft_logo.svg",
      totalDuration: "10 mos",
      workplaceType: "On-site",
      location: "Satarkul, Badda, Dhaka 1212",
      tagline: "Your Trusted Development Partner",
      roles: [
        {
          id: "role-jse",
          title: "Junior Software Engineer",
          employmentType: "Full-time",
          period: "Feb 2026 - Jul 2026 · 6 mos",
          startDate: "Feb 2026",
          endDate: "Jul 2026",
          duration: "6 mos",
          location: "Shatarkul,Badda,Dhaka",
          statement: "Alhamdulillah! for this new beginning.I’ve started a new journey in my professional career. Grateful for this opportunity and looking forward to growing and learning ahead.",
          summary: "Served in the Software Engineering Department designing, developing, and maintaining enterprise backend applications using Spring Framework, Spring Boot, and RESTful APIs, with a strong focus on clean architecture, performance, and reliability.",
          achievements: [
            "Designed, developed, and maintained core backend applications and services using Spring Framework and Spring Boot.",
            "Participated in database design, relational schema planning, and complex query optimization to support application requirements.",
            "Designed and developed secure RESTful APIs, integrating them seamlessly with front-end applications and third-party services.",
            "Wrote clean, maintainable, and well-documented code adhering to industry best practices, design patterns, and coding standards.",
            "Debugged, tested, and troubleshot applications to ensure high reliability, optimal performance, and fault tolerance.",
            "Collaborated with cross-functional teams to translate business requirements into technical solutions and actively participated in code reviews.",
            "Supported the deployment and maintenance of production applications in coordination with senior engineers."
          ],
          skills: ["Java", "Spring Framework", "Spring Boot", "RESTful APIs", "Database Schema Design", "Query Optimization", "Clean Code", "Git"]
        },
        {
          id: "role-intern",
          title: "Software Engineer",
          employmentType: "Internship",
          period: "Oct 2025 - Jan 2026 · 4 mos",
          startDate: "Oct 2025",
          endDate: "Jan 2026",
          duration: "4 mos",
          location: "Nanosoft Center, Holding # 8/43, Dag# 7440, Islambag, Satarkul , Badda, Dhaka 1212",
          summary: "Completed a 4-month intensive software engineering internship at Nanosoft Center, contributing to Java Spring backend development, API integration, and database schema planning.",
          achievements: [
            "Contributed to backend module development and RESTful API endpoints utilizing Java and Spring Framework.",
            "Assisted in database schema planning, table structure optimization, and writing clean, structured SQL queries.",
            "Conducted debugging, application testing, and troubleshooting to resolve defects and improve code quality.",
            "Documented codebases and participated in agile team meetings and continuous improvement processes.",
            "Awarded official Certificate of Internship for exceptional professionalism, dedication, and technical competence."
          ],
          media: {
            title: "Certificate of Internship",
            filename: "IMG_20260117_152439.jpg.jpeg",
            thumbnail: "assets/images/certificate_thumbnail.svg",
            caption: "Issued by Nano Information Technology (Nanosoft) upon successful internship completion."
          },
          skills: ["Java", "Spring Framework", "Spring Boot", "SQL", "REST APIs", "Debugging", "Git"]
        }
      ]
    }
  ],

  education: [
    {
      id: "edu-1",
      icon: "graduation-cap",
      degree: "Bachelor of Science in Computer Science and Engineering (BCSE)",
      institution: "IUBAT—International University of Business Agriculture and Technology",
      college: "College of Engineering and Technology (CEAT)",
      location: "Uttara Model Town, Dhaka, Bangladesh",
      period: "2022 - 2026 (Spring 2022 – Fall 2025)",
      gpa: "CGPA: 3.62 / 4.00",
      honors: "Awarded BCSE Degree &bull; 144 Total Credit Hours (4-Year Full-Time) &bull; English Medium of Instruction",
      thesis: "CSC 488: Research Thesis (Grade: A - 6 Credits) & CSC 490: Practicum (Grade: A- - 6 Credits)",
      thesisDetails: "Comprehensive examination passed with Satisfactory grade. Solid empirical grounding in algorithm design, software systems, and artificial intelligence."
    },
    {
      id: "edu-2",
      icon: "award",
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Farid Ahmed Bhuiyan Academy, Ramganj",
      board: "Board of Intermediate & Secondary Education (BISE), Comilla",
      period: "Passing Year: 2020",
      gpa: "GPA: 5.00 / 5.00 (Golden / Perfect GPA)",
      honors: "Secured Perfect GPA 5.00 in the scale of 5.00 (Science Group)"
    },
    {
      id: "edu-3",
      icon: "book-open",
      degree: "Secondary School Certificate (SSC) — Science",
      institution: "Hajiganj Model Pilot High School & College",
      board: "Board of Intermediate & Secondary Education (BISE), Comilla",
      period: "Passing Year: 2018",
      gpa: "GPA: 4.61 / 5.00",
      honors: "Science Group &bull; A+ in Information & Communication Technology (ICT), Biology, BGS & Bangla"
    }
  ],

  activities: [
    {
      id: "act-cricket",
      title: "Athlete & Team Member — Inter-University Cricket Tournament",
      organization: "Inter-University Sports Tournament (IUBAT Squad)",
      period: "2022",
      category: "Athletics & Sports",
      badge: "Inter-University Cricket 2022",
      description: "Participated in the Inter-University Cricket Tournament 2022 representing the university, exhibiting strong athletic endurance, team coordination, sportsmanship, and tactical game execution.",
      highlights: [
        "Competed in high-stakes inter-university fixtures, contributing to squad fielding drills, batting discipline, and tactical execution.",
        "Cultivated competitive sportsmanship, mental resilience, and cross-departmental team spirit across tournament matches."
      ]
    },
    {
      id: "act-uap-contest",
      title: "Competitive Programmer — Team IUBAT_Trio",
      organization: "University of Asia Pacific (UAP) — Dept. of CSE & PIC",
      period: "27th January, 2024",
      category: "Competitive Programming",
      badge: "Inter-University Contest",
      description: "Awarded Certificate of Participation in recognition of outstanding commitment to excellence in problem-solving and collaborative teamwork exhibited during the UAP Inter University Collaborative Programming Contest 1.0.",
      highlights: [
        "Represented IUBAT as part of 'IUBAT_Trio' solving complex algorithmic challenges under strict time constraints.",
        "Demonstrated peer programming synergy, rapid problem decomposition, and rigorous debugging across algorithmic datasets."
      ]
    },
    {
      id: "act-edge-java",
      title: "Certified Professional Java Trainee (80-Hour Intensive)",
      organization: "Dept. of CSE, Jagannath University & Bangladesh Computer Council (BCC), ICT Division",
      period: "Nov 2024 – Jul 2025 (80 Hours)",
      category: "Government Certification",
      badge: "EDGE Project • ICT Division",
      description: "Successfully completed an intensive 80-hour advanced Java training under the Enhancing Digital Government and Economy (EDGE) Project of Bangladesh Computer Council (BCC), ICT Division, conducted by Jagannath University.",
      highlights: [
        "Mastered core Java fundamentals, object-oriented software engineering, multithreading, database connectivity, and backend architectures.",
        "Awarded official Government Certificate of Completion with verification serial number EDGE-DSTS-106-2729-00005 (Issued: 22-Jul-2025)."
      ]
    },
    {
      id: "act-basis-python",
      title: "Active Participant — Python Power-Up Session",
      organization: "BASIS Students' Forum (IUBAT Chapter) & IUBAT IT Society",
      period: "6th August, 2025",
      category: "Technical Workshops",
      badge: "BASIS Students' Forum",
      description: "Recognized with official Certificate of Participation (ID: 22103348) for active technical engagement in the Python Power-Up Session organized by BASIS Students' Forum (IUBAT Chapter) and IUBAT IT Society.",
      highlights: [
        "Engaged in hands-on Python engineering modules covering modern scripting, algorithmic workflows, and standard data science libraries.",
        "Contributed to collaborative technical problem-solving exercises and peer knowledge exchange."
      ]
    },
    {
      id: "act-leadership",
      title: "Student Leadership & Technical Community Member",
      organization: "IUBAT IT Society & Academic Developer Hubs",
      period: "2022 – 2025",
      category: "Leadership & Community",
      badge: "Campus Engagement",
      description: "Active contributor across university technical societies, student workshops, and hackathon support teams.",
      highlights: [
        "Mentored junior CS peers in object-oriented programming, data structures, and Git version control.",
        "Assisted in coordinating technical symposiums and academic knowledge-sharing sessions."
      ]
    }
  ],

  research: [
    {
      id: "pub-1",
      title: "Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text",
      authors: "Mariha Tabassum, Obaidul Haque, Rojib Khan, Md Saidur Rahman, Maksuda Akter",
      venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence and Networking (QPAIN 2026)",
      year: "2026",
      type: "Conference Paper (Presented)",
      status: "Presented (IEEE)",
      doi: "IEEE QPAIN 2026 · Paper ID: 4671",
      location: "CUET, Chattogram, Bangladesh (16–18 April, 2026)",
      organizer: "IEEE Photonics Society Bangladesh Chapter",
      pdfUrl: "assets/cv/Mariha_Tabassum_Researcher_CV.html",
      codeUrl: "https://github.com/marihatabassum/emotion-aware-token-reweighting",
      abstract: "Aspect-based emotion detection in low-resource morphologically rich languages like Bangla faces severe challenges with token ambiguity and contextual dispersion. We propose an Emotion-Aware Token Reweighting mechanism that dynamically calibrates token representations to amplify sentiment-bearing aspects while suppressing ambient syntactic noise. Evaluated on curated Bangla emotion corpora, the framework achieves significant improvements in macro-F1 and aspect-sentiment alignment fidelity.",
      bibtex: `@inproceedings{tabassum2026emotion,\n  title={Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text},\n  author={Tabassum, Mariha and Haque, Obaidul and Khan, Rojib and Rahman, Md Saidur and Akter, Maksuda},\n  booktitle={2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence and Networking (QPAIN)},\n  year={2026},\n  address={CUET, Chattogram, Bangladesh},\n  publisher={IEEE},\n  note={Paper ID: 4671}\n}`
    },
    {
      id: "pub-2",
      title: "A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction",
      authors: "Mariha Tabassum*, Obaidul Haque, Ferdaus Anam Jibon, Md. Abdur Rahim",
      venue: "5th IEEE International Conference on Signal Processing, Information, Communication and Systems 2026 (SPICSCON 2026)",
      year: "2026",
      type: "Conference Paper (Presented)",
      status: "Presented (IEEE)",
      doi: "IEEE SPICSCON 2026 · Paper ID: 409",
      location: "BAUET, Natore, Bangladesh (13–14 August, 2026)",
      organizer: "IEEE Signal Processing Society (SPS) Bangladesh Chapter & BAUET",
      pdfUrl: "assets/cv/Mariha_Tabassum_Researcher_CV.html",
      codeUrl: "https://github.com/marihatabassum/region-aware-ecg-enhancement",
      abstract: "Cardiological diagnosis relies heavily on high-fidelity morphological analysis of electrocardiogram (ECG) waveforms. Ambient noise and baseline wander frequently distort critical QRS and ST segments. We present a region-aware adaptive ECG enhancement framework designed for robust morphology-preserving signal reconstruction. By segmenting waveform topologies into critical diagnostic zones, the model adaptively attenuates artifacts while preserving high-frequency features vital for clinical accuracy.",
      bibtex: `@inproceedings{tabassum2026region,\n  title={A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction},\n  author={Tabassum, Mariha and Haque, Obaidul and Jibon, Ferdaus Anam and Rahim, Md. Abdur},\n  booktitle={5th IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON)},\n  year={2026},\n  address={BAUET, Natore, Bangladesh},\n  publisher={IEEE},\n  note={Paper ID: 409}\n}`
    },
    {
      id: "pub-3",
      title: "Empirical Evaluation of Multi-Modal Vision and NLP Architectures for Clinical Signal & Text Analysis",
      authors: "Mariha Tabassum",
      venue: "IUBAT Academic Research & BCSE Thesis Defense",
      year: "2025 – 2026",
      type: "Research Thesis (Grade: A)",
      status: "Completed",
      doi: "CSC 488: Research Thesis (6 Credits)",
      location: "IUBAT, Dhaka, Bangladesh",
      organizer: "College of Engineering and Technology (CEAT)",
      pdfUrl: "assets/cv/Mariha_Tabassum_Researcher_CV.html",
      codeUrl: "https://github.com/marihatabassum",
      abstract: "Completed a 6-credit rigorous undergraduate empirical thesis awarded Grade A, investigating the intersection of computer vision feature extraction and natural language processing pipelines for robust biomedical signal diagnostics and domain text classification.",
      bibtex: `@thesis{tabassum2025thesis,\n  title={Empirical Evaluation of Multi-Modal Vision and NLP Architectures for Clinical Signal & Text Analysis},\n  author={Tabassum, Mariha},\n  school={IUBAT—International University of Business Agriculture and Technology},\n  year={2025},\n  note={CSC 488: Research Thesis - Grade A (6 Credits)}\n}`
    }
  ]
};
