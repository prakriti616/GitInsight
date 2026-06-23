# GitInsight 

> Turn GitHub activity into actionable developer insights.

GitInsight is a full-stack web application that analyzes GitHub profiles and repositories to generate developer analytics, technology breakdowns, contribution metrics, and AI-powered insights.

The goal is to help developers better understand their coding patterns and provide recruiters with a quick overview of a candidate's technical profile.

---

## Development Status

**Currently in Active Development**

This project is being built in phases.

### Phase 1 (Current MVP)

* GitHub Profile Analysis
* Repository Analytics
* Language & Technology Breakdown
* Contribution Statistics
* Developer Consistency Score
* Interactive Dashboard

### Phase 2

* AI Career Prediction
* Skill Extraction Engine
* Strengths & Weaknesses Analysis
* Portfolio Summary Generator

### Phase 3

* Resume Bullet Generator
* Developer Growth Tracking
* PDF Report Export
* Similar Developer Recommendations

---

## Core Features

### Profile Analyzer

Analyze public GitHub profiles and display:

* User information
* Followers and following
* Public repositories
* Account age
* Activity overview

### Repository Analytics

Generate repository-level insights:

* Most starred repositories
* Most active repositories
* Recently updated projects
* Repository activity metrics

### Technology Breakdown

Analyze technologies used across repositories:

* Programming languages
* Framework usage
* Technology distribution charts

### Contribution Insights

Track developer activity:

* Contribution trends
* Commit frequency
* Consistency metrics
* Activity summaries

### AI Insights (Planned)

Generate AI-powered reports including:

* Career path suggestions
* Skill analysis
* Portfolio summaries
* Personalized recommendations

---

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Redux Toolkit
* Recharts

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### APIs

* GitHub REST API
* Google Gemini API (planned)

---

## Planned API Endpoints

```http
GET  /api/profile/:username
GET  /api/profile/:username/repos
GET  /api/profile/:username/analytics
GET  /api/profile/:username/contributions

POST /api/ai/career-analysis
POST /api/ai/portfolio-summary
```

---

## Environment Variables

```env
GITHUB_TOKEN=
GEMINI_API_KEY=
MONGODB_URI=
JWT_SECRET=
```

---

## Roadmap

* Project setup
* GitHub API integration
* Repository analytics engine
* Technology analysis dashboard
* Contribution metrics system
* AI insights integration
* Portfolio summary generator
* PDF report export
* Deployment



