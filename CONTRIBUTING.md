# Contributing to Cyber Shield

**Only current members of the TUJ Cyber Shield Club may contribute website code, design, documentation, translations or editorial content, upload official articles, or publish changes.** TUJ enrollment alone does not grant access. Graduated members keep their bylines and profiles for past work.

## Send a tip or correction

Students, alumni and the wider public are welcome to [message the club on Instagram](https://www.instagram.com/tuj_cyber_shield_club/). Include the page link, what you noticed and a public source if available. For a display problem, mention the browser and device. Please send suggestions this way instead of opening a pull request.

Keep passwords, personal records, private screenshots and confidential sources out of messages and public issues. For a security concern, [email the website developer](mailto:carl.masters.dev@protonmail.com) with a brief description and ask how to share sensitive details privately.

## Club members

1. Ask a club officer to confirm your membership and arrange the access you need.
2. Start a branch from `dev`. Follow the [publishing guide](PUBLISHING.md) for stories or the [local setup](README.md#quick-start) for site changes.
3. Open a pull request targeting `dev`. Describe the change, include sources for reporting and add screenshots for visual changes. Flag translations that need review.
4. A club reviewer checks membership, attribution, permission to use images and the [release checks](README.md#release-checks). Maintainers should close outside submissions and invite the sender to share a tip instead.
5. Once approved, merge into `dev`. A club maintainer promotes reviewed changes to `main` and verifies production.

When a member graduates, move their profile to the graduated section in [team data](src/data/team.ts), preserve the name used for article credits and review their repository access.
