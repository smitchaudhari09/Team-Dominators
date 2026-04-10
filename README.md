# Privacy Nutrition Label Generator

## DPDPA Compliance Tool

Transform complex fintech privacy policies into simple, visual "Privacy Nutrition Labels" with DPDPA Fairness Grades (A-F).

![Privacy Label Preview](https://via.placeholder.com/800x400?text=Privacy+Nutrition+Label+Generator)

## Features

- **FDA-Style Privacy Labels** - Visual breakdown of data practices
- **DPDPA Fairness Grade** - A-F grading based on India's DPDPA guidelines
- **AI-Powered Analysis** - Keyword-based NLP classification
- **Risk Assessment** - Color-coded risk levels
- **Interactive Visualizations** - Charts and progress bars
- **PDF Reports** - Downloadable analysis reports
- **Demo Mode** - Pre-loaded analysis for Paytm, PhonePe, and Groww
- **Dark Mode** - Full dark mode support
- **Responsive Design** - Mobile and desktop optimized

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Charts**: Recharts
- **Icons**: Lucide React

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project directory
cd privacy-nutrition-label

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running the Application

**Start Backend (Terminal 1):**
```bash
cd backend
npm run dev
```

**Start Frontend (Terminal 2):**
```bash
cd frontend
npm run dev
```

Open http://localhost:5173 in your browser.

## Project Structure

```
privacy-nutrition-label/
├── backend/
│   ├── server.js              # Express server
│   ├── routes/
│   │   └── analyze.js         # Analysis route
│   ├── analysis/
│   │   └── nlpEngine.js       # NLP analysis engine
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── InputModule.jsx
│   │   │   ├── PrivacyLabel.jsx
│   │   │   ├── DPDPAGrade.jsx
│   │   │   └── Visualization.jsx
│   │   ├── services/
│   │   │   └── analysisService.js
│   │   ├── data/
│   │   │   └── mockApps.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## API Reference

### POST `/analyze`

Analyze a privacy policy from URL or text.

**Request Body:**
```json
{
  "url": "https://example.com/privacy",
  "text": "Privacy policy text..."
}
```

**Response:**
```json
{
  "dataCollected": ["personal", "financial", "location"],
  "thirdParties": ["advertisers", "analytics"],
  "consentScore": 15,
  "dataMinimizationScore": 12,
  "thirdPartyScore": 10,
  "userRightsScore": 18,
  "transparencyScore": 14,
  "dpdpaScore": 69,
  "grade": "C",
  "riskLevel": "Medium",
  "retentionPeriod": "3 years",
  "locationTracking": "Yes",
  "dataSold": "No",
  "consentClarity": "Good",
  "alerts": ["Location is tracked when using the app"],
  "pillars": {
    "consentClarity": { "score": 15, "label": "Consent Clarity" },
    "dataMinimization": { "score": 12, "label": "Data Minimization" },
    "thirdPartyDisclosure": { "score": 10, "label": "Third-Party Disclosure" },
    "userRights": { "score": 18, "label": "User Rights" },
    "transparency": { "score": 14, "label": "Transparency" }
  },
  "thirdPartyCount": 2,
  "dataTypeCount": 3
}
```

## DPDPA Scoring System

The DPDPA Fairness Grade is calculated based on five pillars (20 points each):

| Pillar | Description |
|--------|-------------|
| Consent Clarity | How clearly does the app obtain consent? |
| Data Minimization | Does the app collect only necessary data? |
| Third-Party Disclosure | Are third parties clearly disclosed? |
| User Rights | Are opt-out and deletion options available? |
| Transparency | Is the policy clear and understandable? |

### Grade Thresholds

| Grade | Score Range | Risk Level |
|-------|-------------|------------|
| A | 90-100 | Low |
| B | 75-89 | Low |
| C | 60-74 | Medium |
| D | 40-59 | High |
| F | 0-39 | High |

## Demo Apps

The tool includes pre-loaded analysis for:

- **Paytm** - Grade C (67) - Moderate privacy concerns
- **PhonePe** - Grade B (78) - Good privacy practices
- **Groww** - Grade D (52) - Poor consent clarity

## Built With

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Lucide](https://lucide.dev/)
- [Express](https://expressjs.com/)

## License

MIT License - Built for hackathon demonstration purposes.

---

Built with ❤️ for DPDPA compliance awareness
