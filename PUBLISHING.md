# Publish an article through GitHub

Only current TUJ Cyber Shield Club members may upload or publish articles. Ask an officer for access. Anyone can [send a tip or correction](CONTRIBUTING.md#send-a-tip-or-correction).

## Start a story

1. On GitHub, select `dev` in the branch menu and create a branch for the story.
2. Copy the entire [Markdown template](src/content/articles/_TEMPLATE.md), including both lines of three dashes.
3. Open [English articles](src/content/articles/en/) or [Japanese articles](src/content/articles/ja/) on your branch. Choose **Add file → Create new file**. Name it something like `2026-11-fake-apps.md`. Use the same filename for both languages.
4. Paste the template, replace the sample text and leave `draft: true` while writing. Commit to your story branch. GitHub’s **Preview** tab shows basic Markdown formatting.

**Drafts are visible to people with repository access and can remain in Git history.** The draft flag excludes a story from production pages, search and the sitemap. Keep private notes, source identities and unredacted evidence out of Git.

## Prepare the issue

| Field | Editorial check |
| --- | --- |
| `title` and `description` | Write a clear headline and a summary of at most 160 characters. Use `showDescription: false` to hide an editorial summary below the headline. |
| `authors` | Use the exact names in [team data](src/data/team.ts) so bylines link to profiles. |
| `pubDate` and `issue` | Use `YYYY-MM-DD` and `YYYY-MM`. A future date does not schedule publication. |
| `tags`, `featured` and `order` | Reuse topic tags, choose one lead story per issue and number stories from 1. Match both editions. |

Use short sections, explain technical terms and end with practical advice. Add a **Sources** or **References** heading and link to the original reporting or evidence. Check that every link works and that you have permission to use each image.

A custom cover is optional. Upload the file to `src/assets/` on the same branch, then add both fields inside the opening metadata block.

```yaml
coverImage: ../../../assets/fake-apps-cover.jpg
coverAlt: "Two similar app listings with different publisher names"
```

## Review, publish and correct

Open a pull request into `dev`. Ask a club editor to check facts, bylines and translations. Once approved, set `draft: false` in each ready edition and have a maintainer run the [release checks](README.md#release-checks). Merge into `dev` before promoting to `main`. Verify the story on the live issue page after Cloudflare finishes.

For a correction, edit the existing file on a branch from `dev` and follow the same review process. Keep the filename so existing links work. Update affected translations and add a dated note explaining any material correction.
