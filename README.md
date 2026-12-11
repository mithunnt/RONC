# Rock of the Nations Church website

Next.js site with a Sanity admin at `/studio`, hosted on Vercel.

## Editing content

Go to `https://<your-site>/studio`, sign in, and edit:

- **Homepage & church info:** logo, announcement banner, headline, background photo, welcome text, mission and vision, address, phone, email, giving and social links.
- **Service times:** each service with its day, time and an Online switch.
- **Ministries** and **Leadership** (with photos).

Press **Publish**. The live site updates within about a minute. Anything not yet entered in the admin shows the built-in default content from `src/lib/content.ts`.

## One-time setup

1. **Sanity:** create a free account at https://www.sanity.io, then a new project (dataset `production`). Copy its Project ID.
2. In the Sanity project's **API → CORS origins**, add `http://localhost:3000` and your Vercel URL, with "Allow credentials" ticked.
3. **Vercel:** import this GitHub repo at https://vercel.com/new and add these environment variables:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your Project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
4. **Import the current content** so editors start from real entries, not a blank admin. From the project folder, with `.env.local` filled in:
   ```bash
   npx sanity login
   npx sanity exec scripts/import-current-content.ts --with-user-token
   ```
   It never overwrites what is already in the admin. Then upload the logo, hero photo and leader photos in `/studio`.
5. **Editors:** invite church staff in Sanity under **Members**. They only need the `/studio` link.

## Local development

```bash
cp .env.example .env.local   # fill in the project ID
npm install
npm run dev                  # site on http://localhost:3000, admin on /studio
```

## Structure

- `src/app/(site)/page.tsx`: the homepage
- `src/app/studio`: the embedded Sanity admin
- `src/sanity/schemaTypes`: the editable fields
- `src/lib/content.ts`: loads content from Sanity, with defaults
