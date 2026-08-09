# EcoTrack: AI Carbon Footprint Companion

A beautiful web app that helps you understand and reduce your environmental impact. Log your daily activities, get AI-powered insights, and track your progress toward a smaller carbon footprint.

Built for **HackDevengers 1.0** (theme: *Open Innovation*).

## What it does

EcoTrack calculates your annual carbon footprint based on three main areas:

- **Transport** - car usage, public transit, and flights
- **Food** - meat consumption, dairy, and local food choices
- **Home Energy** - electricity, heating type, and renewable energy

After you enter your data, the app:

1. Shows your total footprint compared to the global average
2. Breaks down emissions by category with an interactive chart
3. Generates personalized AI insights based on your specific patterns
4. Tracks your progress over time with trend visualization
5. Awards achievements as you reduce your impact

## Why it matters

The average person produces about 4.2 tons of CO2 per year. Many people have no idea how their daily choices add up. EcoTrack makes this visible and actionable, with specific recommendations that can save real carbon emissions.

## Tech stack

- HTML5, CSS3, vanilla JavaScript
- Chart.js for data visualization
- LocalStorage for saving your history
- No backend required, works completely offline

## Features

- **Dark mode** - easy on the eyes, toggle with one click
- **Responsive design** - works perfectly on phones, tablets, and desktops
- **AI insights** - personalized recommendations based on your actual habits
- **Progress tracking** - see your journey over time with trend charts
- **Achievements** - gamification to keep you motivated
- **Privacy first** - all data stays on your device, nothing is sent anywhere

## Getting started

Just open `index.html` in any modern browser. No server or installation needed.

```
git clone https://github.com/chiara-de-venuto/ecotrack.git
cd ecotrack
open index.html
```

## How the AI works

The insight engine analyzes your input patterns and generates specific, actionable recommendations. It looks at:

- Your transport habits and suggests alternatives based on emission factors
- Your dietary choices and recommends realistic reductions
- Your energy usage and identifies the biggest opportunities

Each insight includes estimated CO2 savings so you can prioritize the changes that matter most.

## Honest limitations

- Emission factors are based on global averages and may vary by region
- The app uses estimates, not precise measurements
- Recommendations are general and may not apply to everyone's situation
- The "AI" is a rule-based engine, not a machine learning model

## AI use disclosure

This project was developed with the assistance of generative AI tools (AI-assisted coding, debugging and documentation support). All code was executed, tested and verified locally; every metric reported in this repository comes from running the code itself.

Disclosure framework:
- **Regulation (EU) 2024/1689 (EU AI Act), Article 50** (transparency obligations, applicable since 2 August 2026. Voluntarily applied (this is a research/educational open-source project, not an AI system placed on the market).
- **Italian Law No. 132 of 23 September 2025, Article 13** (information on AI use in clear, simple and exhaustive language).
- **EU Code of Practice on Transparency of AI-Generated Content** (final version, 10 June 2026).

The application does not collect, store or transmit personal data (offline by design, consistent with GDPR principles).

## License

MIT

## Credits

Built by Chiara De Venuto for HackDevengers 1.0
