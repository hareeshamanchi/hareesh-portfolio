export const projects = [
  {
    id: "vaidyasthana",
    title: "Vaidyasthana",
    subtitle: "Multi-hospital healthcare records & report analysis platform",
    featured: true,
    screenshot: "/screenshots/vaidyasthana.png",
    screenshotAlt: "Vaidyasthana web application home screen",
    stack: [
      "React 19",
      "Node.js",
      "Express",
      "MongoDB",
      "Azure Blob Storage",
      "Azure Document Intelligence",
      "Azure OpenAI",
      "JWT",
      "Google OAuth",
      "Socket.IO",
    ],
    caseStudy: {
      problem:
        "Patients often keep prescriptions and lab reports scattered across clinics, making repeat consultations slow and error-prone when doctors review past history.",
      constraint:
        "Multi-hospital records need strict tenant separation, authenticated access, cloud file storage separate from metadata, and automated extraction for scanned reports.",
      decision:
        "Built a React 19 frontend and Node.js/Express backend with MongoDB, JWT, Google OAuth, Socket.IO real-time updates, hospitalId tenant isolation, and role-based permissions. Stored files in Azure Blob Storage, extracted layout text/tables with Azure Document Intelligence, and generated structured JSON report summaries via Azure OpenAI.",
      result:
        "Deployed live frontend and backend for multi-hospital report upload, OCR extraction, and structured summaries. Free Render hosting may take a moment to wake.",
    },
    demoUrl: "https://vaidyasthana-frontend.onrender.com/",
    demoNote: "Hosted on Render free tier — may take a moment to wake.",
    repos: [
      {
        label: "Frontend Repo",
        url: "https://github.com/hareeshamanchi/vaidyasthana-frontend",
      },
      {
        label: "Backend Repo",
        url: "https://github.com/hareeshamanchi/vaidyasthana-node-backend",
      },
    ],
  },
  {
    id: "tea-leaf-disease-detection",
    title: "Tea Leaf Disease Detection",
    subtitle: "NITK Surathkal research study · YOLO11m & YOLOX-M",
    featured: false,
    screenshot: "/screenshots/tea-leaf.png",
    screenshotAlt: "Tea leaf disease detection Streamlit application interface",
    stack: ["Python", "PyTorch", "YOLO11m", "YOLOX-M", "Grad-CAM", "Streamlit"],
    caseStudy: {
      problem:
        "Spotting diseased regions on tea leaves reliably in the field is difficult, and raw bounding boxes do not reveal what visual cues a detector uses.",
      constraint:
        "Online research study under Prof. Jaidhar C.D. (Dept. of IT, NITK Surathkal, Mar–Sep 2026); quantitative paper results and dataset figures are withheld until faculty sign-off.",
      decision:
        "Trained and evaluated YOLO11m and YOLOX-M object detectors for localizing diseased leaf areas, added gradient-based Grad-CAM explainability on YOLOX, and ran IoU and per-class evaluation. Wrapped inference in a Streamlit web app for interactive testing.",
      result:
        "Published a live Streamlit demo and codebase so reviewers can test localization directly; benchmark tables remain omitted until approved.",
    },
    demoUrl: "https://teadiseasedetection.streamlit.app",
    repos: [
      {
        label: "Repo",
        url: "https://github.com/hareeshamanchi/Teadiseasedetection",
      },
    ],
  },
  {
    id: "heritagelens-ai",
    title: "HeritageLens AI",
    subtitle: "Infosys Springboard 6.0 · Archaeological site mapping",
    featured: false,
    screenshot: "/screenshots/heritagelens.png",
    screenshotAlt: "HeritageLens AI Streamlit image detection interface",
    stack: ["Python", "PyTorch", "YOLO11", "OpenCV", "Streamlit", "Plotly"],
    caseStudy: {
      problem:
        "Reviewing large collections of field, drone, or satellite imagery to identify and catalogue archaeological features manually is slow, repetitive, and inconsistent across reviewers.",
      constraint:
        "Developed inside a 25-member virtual internship team (October–December 2025) where I led a 7-member subteam coordinating dataset collection, so the interface needed to work cleanly for non-technical reviewers without local ML setup.",
      decision:
        "Combined Ultralytics YOLOv11 (PyTorch) and OpenCV inside a Streamlit app supporting single and batch images, local video files, and YouTube links across four classes: stone structures, crops/farmland, heritage sites, and non-archaeological terrain. Added interactive Plotly charts and ReportLab PDF export.",
      result:
        "Delivered an end-to-end detection, summary dashboard, and downloadable PDF reporting workflow for reviewing archaeological imagery and sharing results offline.",
    },
    demoUrl: "https://heritagelensai.streamlit.app/Image_Detection",
    repos: [
      {
        label: "Repo",
        url: "https://github.com/hareeshamanchi/HareeshAmanchi_detectionapp_SBDEC2025-",
      },
    ],
  },
  {
    id: "truthgrid",
    title: "TruthGrid",
    subtitle: "Full-stack fake news detection platform",
    featured: false,
    screenshot: null,
    screenshotAlt: null,
    stack: ["Java", "Spring Boot", "React", "REST APIs", "JWT"],
    caseStudy: {
      problem:
        "Evaluating potentially misleading news claims requires a clear, structured workflow that separates everyday user submission checks from administrative review and platform oversight.",
      constraint:
        "Protected routes and moderation actions needed reliable server-side role separation so standard user accounts cannot access privileged endpoints or administrative dashboards.",
      decision:
        "Built a full-stack web platform pairing a Java Spring Boot REST API backend with a React frontend. Implemented stateless JWT authentication and role-based access control to enforce permissions across backend routes and present distinct views for users and administrators.",
      result:
        "Completed a working full-stack prototype demonstrating Spring Boot REST API architecture, JWT security, and role-based React views ready for recruiter walkthroughs.",
    },
    demoUrl: null,
    repos: [
      {
        label: "Frontend Repo",
        url: "https://github.com/hareeshamanchi/truthgrid-frontend",
      },
      {
        label: "Backend Repo",
        url: "https://github.com/hareeshamanchi/truthgrid-backend",
      },
    ],
  },
];
