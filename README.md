# JanSahayak 🇮🇳
### Aapki awaaz, aapki sahayata.

**A Hindi-first AI-powered civic assistance platform that helps citizens understand and navigate public services.**

JanSahayak aims to make civic assistance more accessible through simple Hindi, Hinglish, voice input and conversational guidance.

## 🌟 The Problem

Many citizens struggle to navigate civic services because of complicated procedures, language barriers, unclear documentation requirements and difficulty understanding where to raise complaints.

JanSahayak addresses this gap through a simple, accessible interface for civic information and assistance.

## 💡 Our Solution

JanSahayak brings essential civic assistance into one platform, helping users understand their options and prepare the information they need.

## ✨ Key Features

- **Civic Complaint Assistance:** Guidance for common civic issues such as road damage, water supply, electricity and sanitation.
- **Hindi-first Experience:** Designed around Hindi and Hinglish accessibility.
- **Voice Input:** Supports voice-based interaction where the browser and device allow it.
- **AI Assistant:** Conversational assistance for civic questions, subject to backend configuration.
- **Government Service Guidance:** Helps users understand services and relevant procedures.
- **Document Assistance:** Provides guidance and document checklists.
- **Application Writer:** Helps prepare application and complaint drafts.
- **Feedback and Accessibility:** Dedicated pages for feedback and accessibility information.

> **Important:** JanSahayak is an assistance and drafting platform. A generated complaint or application is not automatically submitted to a government department. Users should verify official requirements and submit through the appropriate official channel.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TanStack Start | Full-stack application framework |
| Vite | Development and build tooling |
| Tailwind CSS | Styling |
| Base44 SDK | Backend integration |
| Cloudflare Workers / Wrangler | Server runtime |
| Docker | Containerized deployment |

## 📁 Project Structure

```text
base/
├── entities/             # Base44 data entity definitions
├── src/
│   ├── api/              # API client
│   ├── components/       # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Application logic and utilities
│   ├── routes/           # File-based application routes
│   ├── server.js         # Server entry point
│   └── start.js          # Application startup configuration
├── Dockerfile
├── docker-compose.yml
├── package.json
├── vite.config.js
└── wrangler.jsonc
```

## 🚀 Run with Docker (Recommended)

Docker is the easiest way to start the application.

### Prerequisites

- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/inderjeetsevda/Jan-Sahayak.git
cd Jan-Sahayak
```

### 2. Start the application

```bash
docker compose up --build
```

### 3. Open the application

Visit:

http://localhost:8787

To stop the application, press `Ctrl + C` in the terminal and run:

```bash
docker compose down
```

## 💻 Run Locally Without Docker

### Prerequisites

- Node.js 22 or later
- npm

### 1. Clone the repository

```bash
git clone https://github.com/inderjeetsevda/Jan-Sahayak.git
cd Jan-Sahayak
```

### 2. Install dependencies

```bash
npm ci --legacy-peer-deps
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Build the application

```bash
npm run build
```

## ⚙️ Environment Configuration

The project includes an `.env.example` file.

To configure a connected Base44 backend, create a local `.env` file using the example:

```env
VITE_BASE44_APP_ID=your_base44_app_id
VITE_BASE44_FUNCTIONS_VERSION=your_functions_version
VITE_BASE44_APP_BASE_URL=https://your-base44-app-url
```

Replace the placeholder values with the configuration provided by your Base44 application.

**Note:** The application can build and its frontend prototype can run without these values. Backend-dependent functionality, such as authenticated services and API requests, requires a correctly configured Base44 backend.

Never commit your actual `.env` file or private credentials to GitHub.

## 🔒 Responsible Use

- The platform provides assistance and information, not official government decisions.
- Users should verify information with the relevant government department.
- Complaint drafts should not be represented as submitted complaints.
- Eligibility and application approval must be confirmed by the relevant authority.

## 🎯 Hackathon Project

**Project:** JanSahayak  
**Tagline:** Aapki awaaz, aapki sahayata.  
**Track:** Civic Services  
**Hackathon:** India Runs on Voice — Scaler × Wispr Flow

Our vision is to make civic assistance easier to access, understand and use, regardless of language or technical background.

## 📌 Project Repository

GitHub: https://github.com/inderjeetsevda/Jan-Sahayak

---

*Built with the vision of making public services more accessible to every citizen.*