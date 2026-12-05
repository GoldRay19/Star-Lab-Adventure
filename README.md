<div align="center">
  <h1>🔭 StarLab Adventure</h1>
  <p><strong>Explore science through interactive virtual labs, simulations, and AI-powered guidance.</strong></p>
  <p>
    <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-yellow.svg"></a>
    <img alt="Built with HTML, CSS, and JavaScript" src="https://img.shields.io/badge/Built%20with-HTML%20%7C%20CSS%20%7C%20JavaScript-blue">
  </p>
  <p><strong>Participating in Elite Coder Winter of Code 2027</strong></p>
</div>

---

StarLab Adventure is a web-based learning project that gives students a place to explore science concepts through guided virtual experiments. The project includes labs in physics, chemistry, biology, geography, astronomy, and mathematics.

<p align="center">
  <img src="assets/images/C1P1.png" width="150" alt="Dr. Nova Spark, a StarLab Adventure guide">
  <img src="assets/images/C2P1.png" width="115" alt="A friendly robot lab guide">
</p>

## Explore

- **Virtual labs:** Try interactive experiments and visualizations across six subjects.
- **Lab guides:** Explore with illustrated buddies and an AI assistant.
- **Science discovery:** Browse astronomy experiences, geography visuals, and daily facts.
- **Progress:** Sign in to track completed labs, achievements, and streaks.

### A glimpse of the geography collection

![World map used in the geography learning experience](assets/images/map.jpeg)

## Technology

- HTML, CSS, and browser JavaScript
- Firebase Authentication and Firestore
- Vercel serverless functions for Gemini requests and Firebase configuration

## Run locally

The site uses Vercel functions for its API routes. Run it with the Vercel CLI (`vercel dev`) and configure the environment variables below in your Vercel project or a local, ignored `.env.local` file.

| Variable | Required | Purpose |
| --- | :---: | --- |
| `GEMINI_API_KEY` | Yes | Used only by the server-side `/api/gemini` function |
| `FIREBASE_API_KEY` | Yes | Firebase browser SDK configuration |
| `FIREBASE_AUTH_DOMAIN` | Yes | Firebase Authentication domain |
| `FIREBASE_PROJECT_ID` | Yes | Firebase project |
| `FIREBASE_STORAGE_BUCKET` | Yes | Firebase Storage bucket |
| `FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase messaging sender |
| `FIREBASE_APP_ID` | Yes | Firebase app identifier |
| `FIREBASE_MEASUREMENT_ID` | No | Optional Firebase Analytics measurement ID |

Never commit populated environment files. [.env.example](.env.example) contains variable names only.

**Key handling:** The Gemini key is kept server-side. The Firebase web API key is not a secret: the Firebase browser SDK requires it, so `/api/firebase-config` returns it to browsers using its Vercel environment value. Restrict the key to your production domains and required Google APIs, and protect data with Firebase Authentication and Security Rules.

## Project layout

```text
api/                         Vercel serverless functions
assets/
  audio/                     Sound effects
  css/                       Shared site styles
  images/                    Artwork and shared images
  js/shared/                 Shared Firebase and navigation modules
  models/                    3D models
  video/                     Video assets
pages/
  account/                   Login, signup, and profile
  assistant/                 AI assistant
  community/                 About, exploration, and achievements
  games/                     Interactive games
  labs/                      Lab index, guides, and subject labs
index.html                   Home page
```

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. By participating, please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please report suspected vulnerabilities privately. See [SECURITY.md](SECURITY.md) for reporting instructions.

## License

StarLab Adventure is released under the [MIT License](LICENSE).

## Project team

- Annsu Choudhary
- Devanshi Singh
- Esha Jha
