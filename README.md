# 🚀 AI Skill Proof System

An industry-grade, full-stack platform designed to bridge the gap between technical talent and enterprise recruiters. This system provides a fully sandboxed code execution environment, AI-driven technical mock interviews, and automated global skill metric aggregation.

## 🏗 System Architecture

The ecosystem relies on an uncoupled architecture leveraging a lightning-fast React frontend and an isolated FastAPI backend to securely calculate candidate ratings. 

### **Frontend Tier: Client Workspaces**
- **Framework:** React + Vite
- **Routing:** React Router v6 dynamically wrapped in `useOutlet()` state-management to support seamless Framer Motion transitions without re-render thrashing.
- **Visuals:** Entirely customized using Tailwind CSS to execute a unified, high-end "glassmorphism" aesthetic. Charting elements strictly adhere to responsive configurations via Recharts. 
- **Sandboxed IDE:** Integrated `Monaco-Editor` for an in-browser VS Code equivalent experience.

### **Backend Tier: AI & Intelligence Engine**
- **Framework:** FastAPI (Python)
- **Database:** SQLAlchemy ORM managing SQLite/PostgreSQL with highly secured `.close()` bindings to strictly eliminate connection-pool leaks across all 11 evaluation engines.
- **Code Execution Kernel:** Live Python compilation utilizing isolated `subprocess` environments directly tied to problem evaluation payloads.
- **NLP Document Analyzers:** Skill aggregation parses unstructured PDFs (resumes) into distinct structured metrics for the Global Insights dashboard.

---

## 💻 Technical Workflows

### 🛡 The Student/Candidate Portal
- **The Coding Arena**: Candidates are tested against live REPL challenges. The code is compiled by the backend execution engine and graded strictly against expected algorithmic efficiency output.
- **AI Mock Interviews**: Audio & text context algorithms evaluate candidates on soft and hard skills directly mapped to their uploaded Resumes. 
- **Adaptive Roadmap**: Intelligent node graphs that structure candidate up-skilling routines dynamically.

### 🏢 The Recruiter Hub
- **Global Skill Analytics**: Bird's eye data visualization capturing deep insights into what technical competencies the overall talent pool actively possesses.
- **Ranked Top Candidates (The "Score")**: A dynamically-weighted proprietary algorithm measuring candidate test-scores, compiler accuracy, and native NLP resume evaluations.
- **Automated Offer Issuing**: Sends candidate hiring pipeline updates straight to the unified database mapping.

---

## ⚡ Local Setup & Execution

### 1. Launch the Intelligence Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # (Windows: venv\Scripts\activate)
pip install -r requirements.txt
uvicorn main:app --reload
```
*API Swagger Documentation is available locally at `http://localhost:8000/docs`*

### 2. Launch the Client Dashboards
```bash
cd frontend
npm install
npm run dev
```
*Vite Hot Module Reloading is active. Navigate to `http://localhost:5173/` in your browser.*
