export type Project = typeof PORTFOLIO_DATA.projects[0];

export const PORTFOLIO_DATA = {
  personal: {
    name: "PRATEEK SAGAR",
    title: "FULL-STACK & SOFTWARE DEVELOPER",
    tagline: "Building High-Performance Web Applications, Threaded Network Sockets, and Desktop Software.",
    welcomeMessage: "Hi, I'm Prateek Sagar! I'm a Computer Applications developer at DPG ITM (Gurugram) graduating in 2028. I specialize in building responsive React 18 web applications, enterprise Spring Boot services, and threaded network applications.",
    location: "Delhi NCR, India",
    availability: "OPEN FOR SOFTWARE ENGINEERING & INTERNSHIP ROLES",
    email: "prateeksagar640@gmail.com",
    githubUrl: "https://github.com/PRATEEKsagar7",
    linkedinUrl: "https://www.linkedin.com/in/prateek-sagar-4561ab38b",
    metrics: [
      { label: "Completed Shipped Projects", value: "8+ Built", code: "01" },
      { label: "Internship Shipped Tasks", value: "12 Tasks", code: "02" },
      { label: "Expected Graduation", value: "2028 (BCA)", code: "03" },
      { label: "Engineering Stack", value: "React & Java & Python", code: "04" }
    ]
  },

  competencies: [
    {
      code: "01",
      title: "FULL-STACK WEB APPLICATIONS",
      desc: "Building modern, responsive web applications using React 18, TypeScript, Node.js, Framer Motion, and Tailwind CSS with interactive 3D animations."
    },
    {
      code: "02",
      title: "ENTERPRISE JAVA & SPRING BOOT",
      desc: "Developing layered RESTful backend services in Spring Boot 3 with Flyway PostgreSQL migrations, JWT authentication, and RBAC security."
    },
    {
      code: "03",
      title: "NETWORK SOCKETS & DESKTOP SUITES",
      desc: "Architecting concurrent TCP socket server platforms, JSON task persistence engines, and cryptographic password security suites."
    }
  ],

  projects: [
    {
      id: "portfolio",
      code: "[01]",
      symbol: "🌐",
      title: "INTERACTIVE DEVELOPER PORTFOLIO",
      tagline: "React 18 + TypeScript Portfolio with 3D Card Flips, Spring Physics & Ambient Motion Loops",
      category: "FULL-STACK WEB APPLICATION",
      metrics: [
        { label: "FRAMEWORK", value: "REACT 18 + VITE" },
        { label: "ANIMATION", value: "FRAMER MOTION" },
        { label: "STYLING", value: "TAILWIND CSS" }
      ],
      techStack: ["TYPESCRIPT", "REACT 18", "FRAMER MOTION", "TAILWIND CSS", "VITE"],
      description: "A premium interactive portfolio featuring asymmetric spring pop-up typography, continuous ambient CSS wave loops, perspective-aware 3D card flip decks, and a fully functional CLI terminal console.",
      codeSnippet: `<motion.span\n  initial={{ y: offsetY, rotate: rotateDeg }}\n  whileHover={{\n    scale: 1.5, y: offsetY - 28,\n    rotate: 16, color: '#ffd500'\n  }}\n  transition={{ type: 'spring',\n    stiffness: 500, damping: 12\n  }}/>`,
      githubUrl: "https://github.com/PRATEEKsagar7/portfolio",
      asymmetricOffset: "mt-0 md:-mt-6"
    },
    {
      id: "keystone",
      code: "[02]",
      symbol: "⚡",
      title: "PROJECT KEYSTONE (IN DEV)",
      tagline: "Field Service Platform with Spring Boot 3, React, PostgreSQL & Work-Order Lifecycle Engine",
      category: "ZIDIO JAVA FULL-STACK",
      metrics: [
        { label: "BACKEND", value: "SPRING BOOT 3 (JAVA 21)" },
        { label: "DATABASE", value: "POSTGRESQL + FLYWAY" },
        { label: "STATUS", value: "IN ACTIVE DEVELOPMENT" }
      ],
      techStack: ["JAVA 21", "SPRING BOOT 3", "REACT", "POSTGRESQL", "JWT AUTH", "FLYWAY"],
      description: "Built for Zidio Development (Meridian Facilities Mgmt): Enterprise field-service platform governing work-order lifecycles, technician dispatching, parts/time logging, and SLA compliance metrics. (Currently in active development).",
      codeSnippet: `@PostMapping("/{id}/status")\n@PreAuthorize("hasAnyRole('DISPATCHER', 'TECHNICIAN')")\npublic ResponseEntity<WorkOrderDTO> updateStatus(\n    @PathVariable Long id, @Valid @RequestBody StatusDTO dto) {\n    return ResponseEntity.ok(orderService.transitionState(id, dto));\n}`,
      githubUrl: "https://github.com/PRATEEKsagar7",
      asymmetricOffset: "mt-0 md:mt-10"
    },
    {
      id: "aurachat",
      code: "[03]",
      symbol: "💬",
      title: "AURACHAT MULTI-ROOM MESSENGER",
      tagline: "Real-Time Multi-Room TCP Socket Chat with Encrypted Auth & SQLite History",
      category: "NETWORKING & SOCKETS",
      metrics: [
        { label: "PROTOCOL", value: "TCP SOCKETS" },
        { label: "SECURITY", value: "PBKDF2 SHA-256" },
        { label: "DATABASE", value: "SQLITE CACHE" }
      ],
      techStack: ["PYTHON", "SOCKETS", "SQLITE", "TCP/IP", "PBKDF2-HASHING", "TKINTER"],
      description: "A concurrent desktop chat platform allowing users to log in securely, create custom chat rooms, translate text shortcodes into emojis, and view saved room history.",
      codeSnippet: `import socket, threading, json, sqlite3\n\ndef handle_client(conn, addr):\n    # Listen for client messages concurrently\n    data = conn.recv(4096)\n    payload = json.loads(data.decode('utf-8'))\n    db.save_message(payload['room'], payload['msg'])\n    broadcast_message(payload)`,
      githubUrl: "https://github.com/PRATEEKsagar7/OIBSIP",
      asymmetricOffset: "mt-0 md:-mt-4"
    },
    {
      id: "auravoice",
      code: "[04]",
      symbol: "🎙️",
      title: "AURAVOICE AI VOICE ASSISTANT",
      tagline: "Voice-Controlled Desktop Assistant with Animated Waveform Canvas & NLU Parsing",
      category: "AI & DESKTOP SOFTWARE",
      metrics: [
        { label: "AUDIO", value: "SPEECH-TO-TEXT" },
        { label: "GUI", value: "CANVAS SINE WAVE" },
        { label: "APIS", value: "WEATHER & QA" }
      ],
      techStack: ["PYTHON", "SPEECHRECOGNITION", "PYTTSX3", "TKINTER", "REST APIS"],
      description: "A smart voice assistant featuring an animated sine-wave audio canvas, speech synthesis queues, live weather lookup via OpenWeatherMap, and dictation macros.",
      codeSnippet: `def listen_intent(self):\n    with sr.Microphone() as source:\n        audio = self.recognizer.listen(source)\n        query = self.recognizer.recognize_google(audio)\n        intent = self.nlu_engine.parse(query)\n        self.speak(f"Processing: {intent}")`,
      githubUrl: "https://github.com/PRATEEKsagar7/OIBSIP",
      asymmetricOffset: "mt-0 md:mt-6"
    }
  ],

  experiences: [
    {
      company: "Zidio Development",
      title: "Java Full-Stack Development Intern",
      period: "RECENT 2025 - PRESENT",
      location: "Remote (India)",
      highlights: [
        "Architecting Project KEYSTONE: Enterprise field-service platform using Java 21, Spring Boot 3, React, and PostgreSQL.",
        "Implementing RBAC security with stateless JWT tokens andFlyway database migrations.",
        "Building RESTful API controllers and work-order state machine transition guards."
      ]
    },
    {
      company: "Oasis Infobyte (OIBSIP)",
      title: "Python Software Development Intern",
      period: "RECENT 2025 - PRESENT",
      location: "Remote (India)",
      highlights: [
        "Engineered 5 production graphical desktop applications in Python including a multi-room TCP socket chat platform, an AI voice assistant, and a password entropy security tool.",
        "Built concurrent socket server handlers managing multi-client messaging, JSON payload framing, and SQLite history persistence.",
        "Implemented secure authentication pipelines using PBKDF2 salted password hashing (PBKDF2-HMAC-SHA256)."
      ]
    },
    {
      company: "Auspify Technologies",
      title: "Python Software Development Intern",
      period: "RECENT 2025 - JULY 2025",
      location: "Remote (India)",
      highlights: [
        "Engineered 4 graphical desktop software applications including a task workflow manager with JSON persistence, a geolocation weather dashboard, a calculator GUI, and a cryptographic security generator.",
        "Designed custom slate GUI design systems using Python Tkinter and Canvas components.",
        "Built automated packaging utilities and unit tests for project deployment."
      ]
    }
  ],

  skills: [
    {
      category: "PROGRAMMING LANGUAGES",
      items: ["Java 21", "Python 3", "JavaScript (ES6+)", "TypeScript", "C++", "HTML5 & CSS3", "SQL"]
    },
    {
      category: "FRONTEND & WEB LIBRARIES",
      items: ["React 18", "Node.js", "Tailwind CSS", "Framer Motion", "Tkinter GUIs", "Vite"]
    },
    {
      category: "BACKEND, NETWORKING & TOOLS",
      items: ["Spring Boot 3", "PostgreSQL", "Flyway DB", "TCP Socket Programming", "SQLite3", "REST APIs", "JWT Auth", "Git & GitHub"]
    }
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "DPG Institute of Technology and Management (DPG ITM), Gurugram",
      detail: "Expected Graduation: 2028 | Focus on Software Engineering, Web Development, Object-Oriented Programming, Data Structures, and Computer Networks."
    }
  ]
};
