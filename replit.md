# Premier League App

## Overview
A React application that displays Premier League football teams and their details. Built with Create React App and uses the football-data.org API for team information.

## Project Structure
- `src/` - React application source code
  - `App.js` - Main application component with routing
  - `Pages/` - Page components
    - `Home.js` - Home page with landing view
    - `Teams.js` - Teams listing page
    - `TeamDetails.js` - Individual team details page
    - `details/` - Additional detail components (Squad, fixtures)
    - `NotFound.js` - 404 page
- `public/` - Static assets (images, videos, favicon)

## Tech Stack
- React 19
- React Router DOM 7
- Create React App (react-scripts 5.0.1)
- API: football-data.org (proxied via package.json)

## Running the App
The app runs on port 5000 using `npm start`. The workflow "Start application" handles this automatically.

## Environment Variables
- `PORT=5000` - Server port
- `HOST=0.0.0.0` - Server host (required for Replit)
- `DANGEROUSLY_DISABLE_HOST_CHECK=true` - Allow all hosts for proxy

## Deployment
Configured for static deployment with:
- Build command: `npm run build`
- Public directory: `build`
