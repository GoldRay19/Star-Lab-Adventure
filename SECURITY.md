# Security Policy

## Supported versions

Security fixes are intended for the latest version on the `main` branch.

## Reporting a vulnerability

Please do not report suspected vulnerabilities in a public issue. Email **jha.esha2024@gmail.com** with:

- A description of the affected page or component
- Steps to reproduce, if safe to provide
- The potential impact and any suggested mitigation

Please avoid accessing, changing, or sharing other users' data while investigating. The maintainers will acknowledge reports and coordinate any fix or disclosure.

## Handling exposed credentials

If a credential is found in a commit, file, log, deployment, or other public location:

1. Revoke or rotate it immediately with the service provider. Removing it from the latest source code does not invalidate the credential.
2. Review provider usage and access logs for unexpected activity.
3. Remove the credential from the current source and deployment configuration. Store replacement private credentials only in Vercel environment variables or an ignored local environment file.
4. If it was committed, rewrite affected Git history and coordinate a force-push with collaborators. A normal follow-up commit does not erase earlier copies. Forks, clones, caches, tags, and pull-request refs may retain old objects.
5. Run a secret scanner against the current tree and rewritten history before considering the cleanup complete.

## Project-specific configuration

- `GEMINI_API_KEY` is private. Keep it in Vercel environment variables and use it only in server-side functions such as `/api/gemini`. Never return it to the browser or include it in client-side JavaScript.
- `FIREBASE_API_KEY` is a Firebase browser configuration identifier, not an authorization secret. The browser SDK needs it, so `/api/firebase-config` returns it to clients. Restrict it to the production website's HTTP referrers and only the Google APIs the app needs.
- Protect Firebase data with Firebase Authentication and appropriately restrictive Firestore/Storage Security Rules. A public Firebase API key does not replace authorization rules.
- Never commit populated `.env*` files, service-account JSON files, private keys, access tokens, or private user data. `.env.example` may contain variable names and empty placeholders only.
