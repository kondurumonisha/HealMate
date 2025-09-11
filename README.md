# 🌿 HealMate – Personal Health Companion

HealMate is a modern health companion app that helps users stay on top of their wellness journey.  
The app provides a clean and colorful UI for tracking water intake, checking nutrition, monitoring symptoms, and receiving daily health tips.

🔗 **Live Demo:** [heal-mate-six.vercel.app](https://heal-mate-six.vercel.app)

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## 🎯 Features

- 🏠 **Home Dashboard** – Quick overview of hydration, nutrition, sleep, and activity  
- 💧 **Water Tracking** – Track daily water intake with quick-add buttons (250ml/500ml)  
- 🍎 **Nutrition Guide** – Search foods and view calories, vitamins, and nutrients  
- 🩺 **Symptom Checker** – Select symptoms and receive AI-powered recommendations  
- 💊 **Medications** – Keep track of medicines and reminders  
- 🧠 **Mental Health** – Mindfulness & wellness support tips  
- 💡 **Daily Health Tips** – Smart suggestions to improve lifestyle  

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## 🛠️ Tech Stack

- **Framework:** Next.js (React Full-Stack Framework)  
- **Language:** TypeScript + JavaScript  
- **Styling:** TailwindCSS  
- **Backend (optional):** Node.js + Express / MongoDB Atlas / Firebase  
- **AI Integration:** OpenAI GPT / Google Gemini (for symptom analysis)  
- **Deployment:** Vercel  

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## 📂 Project Structure

```
HealMate/
├── public/                 # Static files (images, icons, manifest)
│
├── src/
│   ├── assets/             # App assets (icons, images, logos)
│   ├── components/         # Reusable UI components (Cards, Buttons, Tips, etc.)
│   ├── pages/              # Application pages
│   │   ├── index.tsx       # Home Dashboard
│   │   ├── water.tsx       # Water Tracking Page
│   │   ├── nutrition.tsx   # Nutrition Guide Page
│   │   ├── symptoms.tsx    # Symptom Checker Page
│   │   ├── medications.tsx # Medications Page
│   │   ├── mental.tsx      # Mental Health Page
│   │   └── tips.tsx        # Health Tips Page
│   ├── styles/             # Global styles (Tailwind, custom CSS)
│   └── utils/              # Helper functions, API logic, AI integration
│
├── package.json            # Project dependencies & scripts
├── tailwind.config.js      # TailwindCSS configuration
└── tsconfig.json           # TypeScript configuration
```
-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/healmate.git
cd healmate
```

### 2️⃣ Install Dependencies
```bash
npm install
```
### 3️⃣ Run Development Server
```bash
npm run dev
```
This will start the app locally on **http://localhost:3000**

-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## 🎓 Health Recommendation Strategy

- 🌍 **User Context** – hydration, nutrition, and logged symptoms  
- 🧑‍⚕️ **Symptom Selection** – categorized by Head & Fever, Respiratory, Digestive, General  
- 📜 **Recommendation Engine**:  
  - AI-powered suggestions using **OpenAI GPT / Google Gemini** (optional)  
  - Simple rule-based fallback for common conditions  

**Example Prompt (for AI model):**  
> "User reports [symptom], suggest possible causes and health tips in simple, safe language."
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## 🙌 Credits

- 💻 Built with **Next.js + TypeScript + TailwindCSS**  
- 🤖 AI powered by **OpenAI / Gemini (optional)**  
- 🚀 Deployed with **Vercel**  
- 💬 Created by **[K Monisha]**
