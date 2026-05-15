This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## AI SEO Workflow

This project ships with a semi-automated Search Console workflow (Level 2 of the
Vital AI SEO workflow). It pulls the last 28 days of search data from Google
Search Console and produces a JSON file of content opportunities that a human
(or downstream AI) can review.

The workflow never edits, drafts, or publishes content. It only generates data.

### What the scripts do

- `scripts/fetch-search-console.ts` signs in with your Google account (browser,
  once), pulls the last 28 days of `query` + `page` data (clicks, impressions,
  CTR, average position), and saves the raw report.
- `scripts/analyse-search-console.ts` reads that report and produces grouped
  recommendations: low-CTR queries, striking-distance pages, zero-click pages,
  new article ideas, title/meta improvements, and internal-linking opportunities.

### Generated files

Files under `data/search-console/` are gitignored and regenerable:

- `data/search-console/oauth-token.json` saved after your first browser sign-in
- `data/search-console/latest-report.json` raw 28-day report
- `data/search-console/content-opportunities.json` recommendations for review

### Google Cloud setup (one time)

1. Create or pick a Google Cloud project at <https://console.cloud.google.com/>.
2. Enable the **Google Search Console API** (APIs and Services, Library).
3. Configure the **OAuth consent screen** (APIs and Services, OAuth consent screen).
   Use **External** if needed, add your Google account as a test user while the
   app is in testing mode.
4. Create an **OAuth client ID** (APIs and Services, Credentials):
   - Application type: **Desktop app**
   - Download the JSON, or copy the client ID and secret
5. Add this **Authorized redirect URI** on that OAuth client (if prompted):
   `http://127.0.0.1:4319/oauth2callback`

No service account is required. The script uses your own Google account, the same
one that already has access to the property in Search Console.

### Environment variables

Copy `.env.local.example` to `.env.local` and set:

| Variable | Required | Description |
| --- | --- | --- |
| `GSC_SITE_URL` | Yes | Search Console property. URL: `https://example.com/`. Domain: `sc-domain:example.com`. |
| `GOOGLE_OAUTH_CLIENT_ID` | One of A or B | OAuth Desktop client ID |
| `GOOGLE_OAUTH_CLIENT_SECRET` | One of A or B | OAuth Desktop client secret |

**Option A:** put `GOOGLE_OAUTH_CLIENT_ID` and `GOOGLE_OAUTH_CLIENT_SECRET` in `.env.local`.

**Option B:** save the downloaded Desktop OAuth JSON as
`credentials/google-oauth-client.json` (gitignored) and leave the ID/secret empty.

`.env.local`, `credentials/`, and `data/search-console/` are ignored by git.
Never commit OAuth secrets or tokens.

### Running the scripts

```bash
npm run seo:fetch     # sign in on first run, then fetch 28 days of data
npm run seo:analyse   # turn the report into recommendations
npm run seo:run       # do both in sequence
```

On the first `seo:fetch`, your browser opens for Google sign-in. After you approve
access, the token is saved locally and later runs reuse it (refreshing automatically
when needed). To sign in as a different account, delete `data/search-console/oauth-token.json`
and run `seo:fetch` again.

### Suggested human review loop

1. Run `npm run seo:run`.
2. Open `data/search-console/content-opportunities.json`.
3. Hand sections to an AI assistant to draft titles, meta descriptions, briefs,
   or outlines.
4. Review, edit, and publish manually. This stage is intentionally not
   automated.

## AI Publishing Automation (v1)

Semi-automated article workflow. AI drafts content for human review. Nothing is
committed, pushed, or deployed automatically.

### Safety model

1. `article:draft` creates a JSON draft in `data/drafts/` (gitignored).
2. You review and edit the draft, add the hero JPG to `public/articles/`.
3. `article:approve` inserts the article into `src/data/articles.ts`.
4. You run `npm run build`, then commit and push when ready.

### Files

| Path | Purpose |
| --- | --- |
| `data/articles-backlog.md` | Queued article ideas |
| `data/article-system-prompt.md` | Editorial rules for the AI |
| `data/drafts/[slug].json` | Generated drafts awaiting review |
| `data/search-console/content-opportunities.json` | Optional SEO input |

### Environment variables

Add to `.env.local`:

| Variable | Required | Description |
| --- | --- | --- |
| `OPENAI_API_KEY` | For drafts | OpenAI API key for `article:draft` |
| `OPENAI_MODEL` | No | Model override (default: `gpt-4o-mini`) |

### Commands

```bash
# Generate a draft (interactive picker)
npm run article:draft

# List backlog + SEO ideas
npm run article:draft -- --list

# Generate from a specific idea
npm run article:draft -- --idea "Sleep debt explained"

# Generate from Search Console idea #1
npm run article:draft -- --from-seo 1

# Approve a draft into src/data/articles.ts
npm run article:approve -- my-article-slug

# Also add to the popular page list
npm run article:approve -- my-article-slug --popular
```

### Draft JSON fields

Each draft includes: `title`, `slug`, `category`, `excerpt`, `metaTitle`,
`metaDescription`, `readTime`, `content`, `suggestedInternalLinks`,
`suggestedHeroImagePrompt`, `imageAlt`, `imageFilename`, and `status: "draft"`.

### After approve

- Category pages and sitemap update on the next `npm run build` (no manual sitemap edit).
- Backlog items are marked `[x]` when the draft recorded a `backlogItem`.
- Hero images are not generated automatically. Add `public/articles/[filename].jpg`
  before building, using `suggestedHeroImagePrompt` as a brief.
