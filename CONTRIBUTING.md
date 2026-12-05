# Contributing to StarLab Adventure

Thank you for considering a contribution. Improvements to the labs, accessibility, documentation, and bug fixes are welcome.

## Before you start

- For a large feature or behavior change, open an issue first to discuss the scope.
- Check existing issues and pull requests to avoid duplicate work.
- Be respectful and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Development setup

1. Fork the repository and create a focused branch from `main`.
2. Install or configure the Vercel CLI and run `vercel dev`.
3. Configure the required environment variables described in the [README](README.md). Never commit `.env.local` or real credentials.
4. Make a focused change using the existing HTML, CSS, and JavaScript patterns. Keep page files under the matching `pages/` area and shared files under `assets/`.
5. Before submitting, verify the affected page and its links in a browser. For API changes, verify the corresponding Vercel function locally.

## Pull requests

- Explain what changed and why; include screenshots for visible UI changes when practical.
- Keep each pull request focused and update documentation when behavior or setup changes.
- Confirm that no credentials, personal data, or unrelated files are included.
- Describe the checks you ran and note anything that still needs testing.

## Reporting issues

Use GitHub Issues for reproducible bugs and feature proposals. Do not post security vulnerabilities or secrets in a public issue; follow [SECURITY.md](SECURITY.md) instead.
