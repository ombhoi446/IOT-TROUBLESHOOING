# IoT Assist AI — Full Stack Project

> **IBM Hackathon 2024 | AI Innovation Track**
> 
> AI-powered IoT device troubleshooting assistant built with IBM Granite Models, RAG, FAISS, Langflow, and Orchestrate.

---

## 🏆 Project Overview

**IoT Assist AI** is a production-ready, full-stack AI SaaS application that helps users diagnose and troubleshoot IoT device problems through natural language conversations. The system uses Retrieval-Augmented Generation (RAG) with IBM Granite LLM to provide accurate, documentation-grounded responses.

---

## ✨ Features

- 🤖 **IBM Granite LLM** — Core AI model for intelligent IoT troubleshooting
- 🔍 **RAG Pipeline** — FAISS vector search + Sentence Transformers for accurate retrieval
- 🌊 **IBM Langflow** — Visual AI workflow orchestration
- 🎯 **IBM Orchestrate** — Enterprise automation workflows
- 💬 **Real-Time Chat** — WebSocket-powered conversation with typing indicators
- 🔒 **JWT Authentication** — Secure role-based access control
- 📊 **Admin Dashboard** — Analytics, charts, and system monitoring
- 📱 **Fully Responsive** — Desktop, tablet, and mobile optimized
- 🎨 **Glassmorphism UI** — Premium dark theme with animated gradients

---

## 🗂️ Project Structure

```
iot-assist-ai/
├── frontend/                  # Next.js 14 + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/               # Next.js App Router pages
│   │   │   ├── page.tsx       # Home page
│   │   │   ├── features/      # Features page
│   │   │   ├── how-it-works/  # How It Works page
│   │   │   ├── chat/          # AI Chatbot page
│   │   │   ├── devices/       # Supported Devices page
│   │   │   ├── dashboard/     # Admin Dashboard
│   │   │   ├── faq/           # FAQ Accordion
│   │   │   └── contact/       # Contact Form
│   │   ├── components/
│   │   │   ├── layout/        # Navbar, Footer
│   │   │   └── ui/            # ShadCN UI components
│   │   ├── lib/               # Utilities, API client
│   │   └── store/             # Zustand state management
│   ├── package.json
│   └── tailwind.config.ts
│
└── backend/                   # FastAPI + Python
    ├── main.py                # FastAPI application entry
    ├── config/settings.py     # Pydantic settings
    ├── api/routers/           # Route handlers
    │   ├── auth.py            # JWT authentication
    │   ├── chat.py            # AI chat endpoints
    │   ├── devices.py         # IoT device APIs
    │   ├── knowledge.py       # Knowledge base management
    │   └── admin.py           # Admin analytics
    ├── authentication/        # JWT + bcrypt auth
    ├── services/
    │   ├── ai_service.py      # IBM Granite + Langflow integration
    │   └── rag_service.py     # FAISS RAG pipeline
    ├── database/connection.py # MongoDB Motor async driver
    ├── schemas/schemas.py     # Pydantic models
    ├── vector_db/             # FAISS index storage
    └── requirements.txt
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- MongoDB 6.0+

### Frontend Setup

```bash
cd iot-assist-ai/frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Access frontend at: **http://localhost:3000**

### Backend Setup

```bash
cd iot-assist-ai/backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # Add your IBM API keys
python main.py
```

Access API docs at: **http://localhost:8000/docs**

---

## 🔧 IBM Integration Setup

### 1. IBM Watsonx.ai (Granite)

1. Create an IBM Cloud account at [cloud.ibm.com](https://cloud.ibm.com)
2. Provision a **Watsonx.ai** instance
3. Create a project and note your **Project ID**
4. Generate an **API Key** from IAM
5. Set in `backend/.env`:
   ```
   IBM_API_KEY=your_api_key
   IBM_PROJECT_ID=your_project_id
   IBM_GRANITE_MODEL_ID=ibm/granite-13b-instruct-v2
   ```

### 2. IBM Langflow

```bash
pip install langflow
langflow run --host 0.0.0.0 --port 7860
```

Create a RAG flow and set `LANGFLOW_FLOW_ID` in `.env`

### 3. IBM Orchestrate

Set `ORCHESTRATE_URL` and `ORCHESTRATE_API_KEY` for enterprise workflow automation.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login + JWT tokens |
| GET | `/auth/profile` | Get current user |
| POST | `/chat` | Send message to AI |
| GET | `/chat/history/{id}` | Get chat history |
| GET | `/devices` | List IoT devices |
| POST | `/diagnose` | AI device diagnosis |
| POST | `/upload-document` | Add to knowledge base |
| GET | `/search?q=...` | Semantic KB search |
| GET | `/admin/dashboard` | Admin analytics |

Full Swagger docs: **http://localhost:8000/docs**

---

## 🤖 AI Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| LLM | IBM Granite 13B | Response generation |
| Orchestration | IBM Langflow | AI workflow management |
| Enterprise | IBM Orchestrate | Automation & escalation |
| Embeddings | Sentence Transformers | Semantic encoding |
| Vector DB | FAISS | Similarity search |
| RAG Framework | LangChain | Document retrieval |
| Memory | MongoDB | Conversation history |

---

## 🔐 Security

- **JWT** authentication with refresh token rotation
- **bcrypt** password hashing (salt rounds: 12)
- **RBAC** — Admin and User roles
- **CORS** — Configurable origins
- **Input validation** — Pydantic schemas
- **Rate limiting** — (add slowapi for production)

---

## 📊 Dashboard

Access the admin dashboard at `/dashboard`:
- Real-time issue statistics
- Device type distribution (Doughnut chart)
- Daily issues bar chart (Chart.js)
- User activity line graph
- AI accuracy trend
- Recent chat table

---

## 🏅 IBM Hackathon Notes

This project was built for the **IBM Hackathon 2024 AI Innovation Track** and demonstrates:
1. **IBM Granite** integration via Watsonx.ai REST API
2. **IBM Langflow** for visual RAG workflow orchestration
3. **IBM Orchestrate** for enterprise-grade automation
4. Production-ready architecture with clean separation of concerns
5. Scalable backend with async FastAPI + Motor MongoDB
6. Modern frontend with Next.js 14 App Router, TypeScript, and Tailwind CSS

---

## 📝 License

MIT License — Built for IBM Hackathon 2024
