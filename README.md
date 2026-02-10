# 🤖 AI Hackathon Idea Generator

![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![Gemini API](https://img.shields.io/badge/AI-Google%20Gemini-orange)

An AI-powered web application that generates unique, context-aware hackathon project ideas based on a team's technical skills. Built with **React**, **Node.js**, and **Google's Gemini 1.5 Flash**.

## 🚀 Features

* **Context-Aware Generation:** Input your team's specific skills (e.g., "React, Rust, AWS") and get a project idea that utilizes *exactly* those technologies.
* **Structured AI Output:** Uses advanced Prompt Engineering to force the AI to return clean JSON data (Title, Description, Tech Stack, Key Features) instead of raw text.
* **Secure Backend Proxy:** API keys are secured server-side using Node.js/Express, preventing client-side exposure.
* **Error Handling:** Robust error management for API timeouts, invalid inputs, and AI hallucinations.

## 🛠️ Tech Stack

* **Frontend:** React (Vite), CSS3
* **Backend:** Node.js, Express.js
* **AI Model:** Google Gemini 1.5 Flash (via `@google/generative-ai` SDK)
* **Utilities:** `cors` for cross-origin resource sharing, `dotenv` for environment variable management.

## 📸 Screenshots

*(Add a screenshot of your app here. You can drag and drop an image into your GitHub issue editor to get a link, or save it in an /assets folder)*

## 📦 Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository
```bash
git clone [https://github.com/your-username/hackathon-idea-generator.git](https://github.com/your-username/hackathon-idea-generator.git)
cd hackathon-idea-generator
