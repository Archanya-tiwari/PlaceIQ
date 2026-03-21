# PlaceIQ 🚀

PlaceIQ is a next-generation AI-Powered Placement & Internship Portal designed to seamlessly connect students with dream opportunities. Built with a modern tech stack and infused with advanced artificial intelligence, this platform offers real-time application tracking, interactive 3D skill mapping, and a dedicated AI Career Assistant.

---

## 🔥 Key Features

### 🎓 For Students
- **Smart Job Matching:** Browse through targeted internships and full-time opportunities based on personalized skill correlations.
- **AI Career Assistant:** An interactive, floating 3D AI Orb that answers career questions, provides resume tips, and suggests mock interviews natively on the platform.
- **Interactive 3D Skill Map:** Experience a visual representation of your technical skills, mapped out in interactive 3D space.
- **AI Resume Analyzer:** Instantly upload your resume to receive ATS scores, skill extractions, and critical improvement suggestions.
- **Live Leaderboard & Analytics:** Track placement statistics, highest packages, and compare progress with peers.
- **Application Tracking:** Seamlessly track the status of all your applications (Applied, OA Pending, Interview, Offer).

### 🏢 For Recruiters
- **Dynamic Company Profiles:** Recruiters get deep insights and can track interactive components of potential candidates.
- **Automated Skill Gap Analysis:** AI-powered endpoints that dissect candidate capability against job requirements natively.

---

## 🛠 Tech Stack & Architecture

PlaceIQ is built using a modern microservice architecture divided into three core pillars:

### 1. Frontend (Next.js Application)
Built with performance and aesthetics as a priority.
- **Framework:** Next.js (App Router), React
- **Styling:** Tailwind CSS, Framer Motion, GSAP (for scroll animations)
- **3D Graphics:** React Three Fiber, Drei (Interactive Data Globe, AI Orb, Skill Network)
- **Icons:** Lucide React

### 2. Core Backend (Node.js API)
Handles robust data management and user authentication.
- **Environment:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Security:** JWT Authentication, Helmet, bcryptjs, express-rate-limit
- **Core Routes:** `/api/auth`, `/api/jobs`, `/api/companies`, `/api/applications`, `/api/analytics`

### 3. AI Microservice (Python)
Powers all intelligent features running alongside the core server.
- **Framework:** FastAPI, Uvicorn
- **Capabilities:**
  - `/analyze-resume` — Extracts keywords, calculates ATS scores, and provides intelligent feedback.
  - `/match-job` — Correlates a student's skills with job requirements natively.
  - `/skill-gap` — Analyzes missing technical requirements and plots learning paths.
  - `/chat` — The conversational NLP engine backing the 3D AI Assistant widget.

---

## 🚦 Getting Started

Ensure you have **Node.js** and **Python 3** installed on your operating system. From the root directory, you must run all three parts of the platform:

### 1. Start the Frontend
Installs the client dependencies and spins up the Next.js server on `http://localhost:3000`.
```bash
npm install
npm run dev
```

### 2. Start the Node.js Backend
Navigate to the `backend` directory. The server runs on `http://localhost:5000`.
```bash
cd backend
npm install
# Ensure you have a MongoDB instance running, or it falls back to mock mode.
npm run dev
```

### 3. Start the AI Microservice
Navigate to the `ai-service` directory. The FastAPI runs on `http://localhost:8000`.
```bash
cd ai-service
pip install -r requirements.txt
python main.py
```

---

## 📸 Core Views

- `/dashboard`: High-level overview of applications and placement stats.
- `/opportunities`: The core job-board featuring intelligent matching.
- `/analytics`: Beautiful charts tracking global placement trends.
- `/globe`: A stunning 3D interaction highlighting hiring locations.
- `/skill-map`: An interactive mesh representation of acquired development skills.
- `/interview`: Access to AI mock interview generation.

---

Designed and optimized to bridge the gap between academia and top-tier tech companies. 
