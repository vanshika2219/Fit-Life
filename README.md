# FIT LIFE

FIT LIFE is a health and fitness web app that helps people follow a daily routine. Users log in, track water, exercise and walking, get a diet chart based on their details, and receive reminders to eat, walk and drink water.

Features

• Secure login: register and sign in before using the app
• Profile: weight, height and other personal details
• Diet chart: meal plan based on your body details and food choices (Gemini)
• Hydration tracking: log water against a daily goal
• Exercise and steps: record workouts and walking
• Progress: view how you are doing over time
• Reminders: pop-ups for water, meals, walks and exercise
• Light and dark theme

Tech Stack

Layer 	Technology
Frontend 	React, Vite
Backend 	Node.js, Express
Database 	MongoDB
AI 	Google Gemini API

Project Structure

fit-life/
├── Backend/server/
│   └── src/
│       ├── config/        # database and environment setup
│       ├── middleware/    # auth, errors, rate limit, validation
│       ├── modules/       # auth, users, hydration, exercise,
│       │                  # steps, diet, progress
│       ├── utils/         # ApiError, token helpers
│       ├── app.js
│       ├── routes.js
│       └── server.js
└── client/
    └── src/
        ├── components/    # layout and UI
        ├── features/      # auth, dashboard, profile, hydration,
        │                  # exercise, steps, diet, reminders
        ├── hooks/
        ├── lib/           # API client, date helpers
        ├── App.jsx
        └── main.jsx

Getting Started

Prerequisites

• Node.js (current LTS) and npm
• MongoDB (local or Atlas)
• Gemini API key

Backend

cd Backend/server
npm install
copy .env.example .env    # macOS/Linux: cp .env.example .env
npm run dev

Fill in .env with the values listed in .env.example (such as the database URL, token secret and Gemini key).

Frontend

In a second terminal:

cd client
npm install
npm run dev

Set the backend API URL in client/.env, then open the link Vite prints.

How to Use

1. Register or log in.
2. Complete your profile with weight and height.
3. Generate your diet chart.
4. Set your meal, walk and exercise times.
5. Log water, exercise and steps through the day.

Disclaimer

Diet and fitness suggestions are for general guidance only and are not medical advice.

