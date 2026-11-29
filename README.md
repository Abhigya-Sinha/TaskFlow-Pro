# Responsive Weather & Conditions Dashboard

A responsive web application built with **React.js**, **HTML5**, **CSS3**, and **JavaScript** that fetches and displays real-time weather data from public **REST APIs** using **JSON** payloads.

## Overview

This project demonstrates frontend component design, asynchronous data fetching, error and loading state handling, and responsive layouts across desktop and mobile screens.

## Features

- **City Search & Geocoding:** Converts user-entered city names into geographic coordinates via the Open-Meteo Geocoding REST API.
- **Live Weather Metrics:** Displays temperature, wind speed, wind direction, weather condition mapping, and last-updated timestamp.
- **Request Cancellation:** Aborts in-flight HTTP requests with `AbortController` when a new search is triggered before the previous request resolves.
- **Error & Loading States:** Surfaces clear feedback for invalid inputs, network failures, or HTTP errors, alongside accessible status announcements.
- **Responsive Layout:** Adapts from a multi-column grid on desktop to a single-column stack on smaller viewports using CSS Grid, Flexbox, and media queries.

## Tech Stack

- **Frontend:** React.js (Functional Components, `useState`, `useEffect`), HTML5, CSS3
- **Data & APIs:** Fetch API, RESTful endpoints, JSON, Open-Meteo APIs
- **Tooling & Version Control:** Node.js / npm, Git, GitHub

## Project Structure

```text
weather-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   └── WeatherCard.jsx
│   ├── services/
│   │   └── weatherService.js
│   ├── styles/
│   │   └── dashboard.css
│   ├── App.jsx
│   └── index.js
├── .gitignore
├── package.json
└── README.md
