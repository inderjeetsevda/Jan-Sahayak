@'
# JanSahayak 🇮🇳

**Aapki awaaz, aapki sahayata.**

🌐 **Live Demo:** [https://jan-sahayak.jan-sahayak-portal.workers.dev](https://jan-sahayak.jan-sahayak-portal.workers.dev)

A Hindi-first, voice-enabled AI civic assistance platform that helps Indian citizens understand, navigate, and draft formal applications for public services. Built with simple Hindi, Hinglish, voice input, and conversational guidance.

---

## 🌟 The Problem

Many citizens struggle to navigate civic services because of complicated procedures, language barriers, unclear documentation requirements, and difficulty knowing which department handles their issue. JanSahayak bridges this gap with a simple, voice-friendly interface for civic guidance and formal application drafting.

---

## 💡 Our Solution

JanSahayak brings essential civic assistance into one platform—helping users identify the right government department, check required documents, and generate formal applications or complaint drafts in Hindi or English.

---

## ✨ Key Features

- **Live Demo & Edge Hosting:** Deployed directly on Cloudflare Workers for fast, global accessibility.
- **Civic Complaint Assistance:** Guidance for common civic issues including road damage, water supply, electricity, and sanitation.
- **Hindi-First Experience:** Designed around accessible Hindi, Hinglish, and regional language workflows.
- **Voice Input:** Supports browser-based speech recognition so citizens can describe problems by speaking.
- **AI Civic Assistant:** Powered by Google Gemini to understand citizen queries, detect the relevant department, and explain next steps.
- **AI Application Writer:** Automatically drafts properly formatted formal applications and complaints in Hindi or English, ready to edit, print, or download.
- **Government Service & Document Guidance:** Provides clear procedures and document checklists.
- **Feedback & Accessibility:** Dedicated pages for user feedback and accessibility support.

> **Important:** JanSahayak is an assistance and drafting platform. Generated complaints or applications are not automatically submitted to a government department. Users should verify official requirements and submit through the appropriate official portal or office.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **React 19** | User interface |
| **TanStack Start** | Full-stack React framework & server functions |
| **Google Gemini API** | Conversational AI assistant & formal application drafting |
| **Cloudflare Workers / Wrangler** | Edge server runtime & live deployment |
| **Vite** | Development and production build tooling |
| **Tailwind CSS** | Responsive styling |

---

## 📁 Project Structure

```text
Jan-Sahayak/
├── src/
│   ├── api/              # Local storage persistence & client adapter
│   ├── components/       # Reusable UI, voice, assistant & writer components
│   ├── hooks/            # Custom React hooks (including voice input)
│   ├── lib/              # Gemini server integration, server functions & civic logic
│   ├── routes/           # File-based TanStack Router routes
│   ├── server.js         # Cloudflare Worker entry point
│   └── start.js          # TanStack Start configuration
├── package.json
├── vite.config.js
└── wrangler.jsonc