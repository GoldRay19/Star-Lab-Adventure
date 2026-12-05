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

StarLab Adventure is a web-based learning project for students and curious explorers. Discover science through guided virtual experiments, interactive activities, and friendly lab guides.

## Meet the lab guides

<p align="center">
  <img src="assets/images/C1P1.png" width="135" alt="A science guide character with a tablet">
  &nbsp;&nbsp;
  <img src="assets/images/C2P1.png" width="115" alt="A friendly robot lab guide">
  &nbsp;&nbsp;
  <img src="assets/images/C3P1.png" width="135" alt="A student scientist holding a flask">
</p>

## Explore StarLab

- **Physics:** Explore motion, light, forces, and interactive simulations.
- **Chemistry:** Learn through experiments and visual demonstrations.
- **Biology:** Discover living systems through guided activities.
- **Geography:** Explore maps and features of our world.
- **Astronomy:** Learn about stars, planets, and the solar system.
- **Mathematics:** Practice concepts with interactive activities.
- **Lab guides and AI assistant:** Get help as you explore.
- **Progress and achievements:** Sign in to track completed labs and milestones.

### A glimpse of geography

<p align="center">
  <img src="assets/images/map.jpeg" width="800" alt="World map used in a StarLab geography learning activity">
</p>

## Technology

- HTML, CSS, and browser JavaScript
- Firebase Authentication and Firestore
- Vercel serverless functions for Gemini requests and Firebase configuration

## Run locally

You need Node.js and npm. From the repository root:

```bash
npm install --global vercel
cp .env.example .env.local
```

Add your own values to `.env.local`, then start the local Vercel development server:

```bash
vercel dev
```

The site uses Vercel functions for its API routes, so use `vercel dev` rather than opening `index.html` directly.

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

Never commit `.env.local` or other populated environment files. [.env.example](.env.example) contains variable names only. The Gemini key must stay server-side. The Firebase web API key is public browser configuration; restrict it to your site’s referrers and required Google APIs, and protect data with Firebase Authentication and Security Rules.

## Contributing

Contributions to labs, accessibility, documentation, and bug fixes are welcome. If you’re new to the project, this is a good first contribution path:

1. **Find something to work on.** Check existing [issues](https://github.com/GoldRay19/Star-Lab-Adventure/issues). For a larger feature or behavior change, open an issue first so the scope can be discussed.
2. **Fork the repository** on GitHub, then clone your fork and create a focused branch:

   ```bash
   git clone https://github.com/YOUR-USERNAME/Star-Lab-Adventure.git
   cd Star-Lab-Adventure
   git switch -c docs/describe-your-change
   ```

3. **Make and check your change.** Follow the existing HTML, CSS, and JavaScript patterns. Keep page files under the matching `pages/` area and shared files under `assets/`. For UI changes, check the affected page and links in a browser; documentation-only changes do not require local credentials.
4. **Open a pull request** from your branch to this repository’s `main`. Explain what changed, link the related issue, describe checks you ran, and include screenshots for visible UI changes when practical.
5. **Keep the contribution safe and focused.** Don’t include credentials, personal data, or unrelated changes. Follow the [Code of Conduct](CODE_OF_CONDUCT.md).

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full contribution guidelines.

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
  labs/                      Guides and subject labs
index.html                   Home page
```

## Security

Please report suspected vulnerabilities privately. See [SECURITY.md](SECURITY.md) for reporting instructions.

## License

StarLab Adventure is released under the [MIT License](LICENSE).

## Project team

- Annsu Choudhary
- Devanshi Singh
- Esha Jha
