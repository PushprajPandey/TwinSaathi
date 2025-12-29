# 🧑‍🤝‍🧑 TwinSaathi — Tumhara Digital Saathi

<p align="center">
  <img src="TwinSaathi.png" alt="TwinSaathi Logo" width="200">
</p>

## 🚀 About TwinSaathi

TwinSaathi is a personalized AI assistant that works like your digital twin when you’re busy or unavailable.
It understands your work, your schedule, and your preferences — and helps manage meetings, reminders, and questions on your behalf.

Whether you're a student juggling deadlines, a professional handling multiple meetings, or someone who simply wants better control over their time, TwinSaathi acts as your always-on digital companion.

## 🎯 The Problem

Modern life is chaotic. We deal with constant meetings, messages, tasks, and deadlines — often all at once.

Because of this:

- Important meetings get missed
- Context is lost across conversations
- People forget follow-ups and deadlines
- Others can't reach you when you're unavailable

Context is lost across conversations

People forget follow-ups and deadlines

Others can’t reach you when you’re unavailable

TwinSaathi solves this by becoming your digital representative — capturing your context, answering on your behalf, and keeping everything organized.

## 💡 What TwinSaathi Does

TwinSaathi helps you by:

- Acting as your digital twin
- Managing your calendar, tasks, and reminders
- Joining meetings for you, recording and summarizing them
- Answering questions about you, your work, and your availability
- Supporting conversations in multiple languages
- Understanding context instead of acting like a basic bot

## 🤖 Key Features

### 1. Personalized AI Profile

You can train TwinSaathi using your personal, academic, or professional information so that it understands how to represent you accurately.

### 2. Smart Meeting Assistant

TwinSaathi can:

- Join meetings automatically
- Record audio and video
- Transcribe conversations
- Generate clean summaries and action items

### 3. Task & Reminder Engine

Get timely, context-aware reminders for deadlines, meetings, and follow-ups — without manually tracking everything.

### 4. Interactive Digital Presence

Others can interact with your TwinSaathi through a unique link and ask about your availability, projects, or schedule.

### 5. Google OAuth Integration

- **One-Click Login/Signup**: Authenticate with Google instantly
- **Auto-Registration**: No manual form filling required
- **Calendar Access**: Automatic Google Calendar integration
- **Seamless Experience**: Click "Continue with Google" and you're in!

## 💬 Example Interactions

### Scheduling a Meeting

```
User: "Schedule a meeting with Sarah about the marketing proposal at 2 PM"
TwinSaathi: "Done! I've scheduled your meeting with Sarah at 2 PM and sent the calendar invite."
```

### Teaching TwinSaathi About You

```
User: "Remember that I'm working on Project Phoenix and it's due on May 15"
TwinSaathi: "Saved! I'll remember that Project Phoenix is due on May 15."
```

### When Someone Else Talks to Your Twin

```
Visitor: "Is [Your Name] free this week?"
TwinSaathi: "[Your Name] prefers meetings between 9–11 AM. They are available on Tuesday and Thursday mornings."
```

🛠️ Technical Overview
High-Level Architecture
Frontend (React) <--> Chatbot UI (React) <--> Backend (Node.js)
|
v
Services (Python)

Technology Stack
Frontend (React + Vite)

User onboarding & profile configuration

Dashboard to monitor TwinSaathi’s activity

Chatbot Interface (React)

Real-time conversations with the assistant

Visitor-facing and admin views

**Services Layer (Python + Docker)**

- Google Meet automation
- Audio transcription (Deepgram)
- LLM-powered summaries (Gemini + LangChain)

## 🔄 How It Works

1. User creates an account (manually or via Google OAuth)
2. TwinSaathi learns preferences, projects, and schedules
3. Visitors interact with TwinSaathi through a unique link
4. TwinSaathi joins meetings, records and summarizes
5. All data is securely stored and managed

## 🚀 Getting Started

### Requirements

- Node.js (16+)
- Python (3.8+)
- MongoDB
- Docker
- Google Cloud Console project with OAuth 2.0 credentials

### Setup

1. **Clone the repository**

```bash
git clone https://github.com/PushprajPandey/twinsaathi.git
cd twinsaathi
```

2. **Configure Google OAuth**

   - See [GOOGLE_OAUTH_SETUP.md](GOOGLE_OAUTH_SETUP.md) for detailed instructions
   - Set up OAuth 2.0 credentials in Google Cloud Console
   - Configure `.env` file in Backend with your credentials

3. **Install and run services**

```bash Backend
cd Backend && npm install && npm run start

# Frontend
cd Frontend && npm install && npm run dev

# Services
cd Services && ./build.sh
```

## 🔐 Privacy & Security

- All data is encrypted in transit and at rest
- You control what TwinSaathi is allowed to share
- Sensitive data can have expiration rules
- Data can be deleted on demand
- Google OAuth follows industry-standard security practices
- Password hashing with bcrypt for secure authentication

Privacy and trust are core design principles, not afterthoughts.

## 📚 Documentation

- [Google OAuth Setup Guide](GOOGLE_OAUTH_SETUP.md) - Complete guide for setting up Google authentication
- [Architecture Documentation](Docs/ARCHITECTURE.md) - System architecture details
- [Feature Documentation](Docs/FEATURES.md) - Detailed feature descriptions
- [Setup Guide](Docs/SETUP.md) - Complete setup instructions
- [Troubleshooting](Docs/TROUBLESHOOTING.md) - Common issues and solutions

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ by Pushpraj Pandey**
