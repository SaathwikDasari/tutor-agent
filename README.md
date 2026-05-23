# 🎓 IIT JEE Advanced AI Tutor

A full-stack, AI-powered tutoring application designed to help students solve and understand complex IIT JEE Advanced mathematics and physics problems. 

Built with **Next.js**, **LangChain.js**, and powered by **Groq's** blazing-fast `llama-3.3-70b-versatile` model.

## 🚀 Tech Stack

* **Frontend:** Next.js 15 (App Router), React, Tailwind CSS
* **Backend:** Next.js API Routes (Serverless)
* **AI Engine:** LangChain.js (`@langchain/core`, `@langchain/groq`)
* **LLM:** Meta Llama 3.3 70B (via Groq API)

## ✨ Features

* **High-Speed Inference:** Utilizes Groq's LPU infrastructure for near-instantaneous AI responses.
* **Specialized Persona:** The agent is strictly prompted to act as an IIT JEE Advanced tutor, focusing on clear, step-by-step conceptual explanations rather than just giving away answers.
* **Secure API Architecture:** API keys and LangChain logic are isolated on the server (`/api/agent`), ensuring zero credential leakage to the client browser.
* **Modern UI:** A clean, responsive chat interface built with Tailwind CSS.

## 🛠️ Getting Started

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/yourusername/iit-tutor-agent.git
cd iit-tutor-agent
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Set up environment variables
Create a `.env.local` file at the root of your project and add your Groq API key:
\`\`\`env
GROQ_API_KEY=your_groq_api_key_here
\`\`\`
*(You can get a free API key from the [Groq Console](https://console.groq.com/keys)).*

### 4. Run the development server
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000) in your browser to start asking questions.

## 📂 Project Structure

* `src/app/page.tsx`: The main React frontend featuring the chat interface and state management.
* `src/app/api/agent/route.ts`: The Next.js API endpoint where the LangChain Groq agent is initialized and securely executed.
* `AGENTS.md`: Instruction manual for AI coding assistants (Cursor, Copilot) to understand the Next.js App Router context.

## 🔮 Roadmap / Next Steps

* [ ] **Python Code Execution Tool:** Integrate a backend Python sandbox so the agent can autonomously write and execute `numpy` and `sympy` scripts to verify its mathematical calculations before answering.
* [ ] **Markdown Rendering:** Update the frontend UI to properly render LaTeX equations and markdown formatting returned by the LLM.
* [ ] **Conversation Memory:** Implement LangChain's `BufferMemory` so the tutor remembers previous messages in the chat session.