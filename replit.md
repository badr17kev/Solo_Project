# Premier League Football App

## Overview
A modern, clean football application showcasing Premier League teams and upcoming matches. Built with React and styled to resemble Sofascore/Premier League official site with a dark, professional aesthetic.

## Features
- **Dashboard Home Page** - Shows upcoming matches and all teams with a responsive grid layout
- **Next Matchday Section** - Displays scheduled matches with team logos, dates, and times
- **Teams Directory** - Browse all Premier League teams with clean card design
- **Team Details Page** - View team information, squad, and fixtures with tabbed interface
- **Modern UI** - Dark gradient theme with smooth transitions and hover effects
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## Project Structure
```
src/
├── App.js                    # Main router
├── App.css                   # App styles
├── Pages/
│   ├── Home.js              # Dashboard (teams + matches)
│   ├── Home.css             # Dashboard styling
│   ├── Teams.js             # Teams listing (optional)
│   ├── TeamDetails.js       # Individual team view
│   ├── TeamDetails.css      # Team details styling
│   ├── TeamsPl.css          # Additional team styles
│   └── details/             # Team details components
│       ├── Squad.js
│       └── fixtures.js
├── index.css                # Global styles
└── index.js                 # Entry point
```

## Tech Stack
- **Frontend**: React 19, React Router DOM 7
- **Styling**: CSS3 with gradients, animations, flexbox, grid
- **API**: football-data.org (Premier League data)
- **Build**: Create React App (react-scripts 5.0.1)

## Environment Setup
- `PORT=5000` - Frontend port
- `HOST=0.0.0.0` - Replit proxy compatibility
- `DANGEROUSLY_DISABLE_HOST_CHECK=true` - Host verification bypass
- `WDS_SOCKET_HOST=0.0.0.0` - WebSocket configuration

## Design Highlights
- **Color Scheme**: Dark blue/navy gradient background (#0f1419 to #1a1f2e)
- **Accent Colors**: Blue (#3b82f6) and purple (#8b5cf6) gradients
- **Cards**: Glassmorphism effect with subtle borders and shadows
- **Animations**: Smooth transitions on hover, fade-in effects
- **Typography**: Clean sans-serif fonts with proper hierarchy

## Deployment
Configured for static deployment:
- Build: `npm run build`
- Public directory: `build/`

## Running Locally
```bash
npm install    # Install dependencies
npm start      # Start development server (port 5000)
```

## API Integration
Uses football-data.org API with authentication token for:
- Team data and crests
- Upcoming matches
- Team details, squad information, and fixtures

## Notes
- Responsive grid layouts adapt from 1200px down to mobile screens
- Dark theme reduces eye strain for extended viewing
- Smooth 0.3s animations enhance user experience
- API calls are batched for efficiency
