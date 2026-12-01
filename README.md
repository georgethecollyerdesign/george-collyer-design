# George Collyer Design — website

Your website, with a visual editor so you can change it yourself.

- **The look is fixed**: fonts, colours, margins, header and footer.
- **The content is yours**: every page is a stack of sections (blocks) you can add, edit, reorder and delete.
- **Projects fill the grid automatically**: create a project and it appears on the Projects page.

Everything lives in accounts you own. Nothing is locked in, and your domain stays yours.

---

## One-time setup (about an hour)

You need three free accounts: **GitHub** (stores the site's files), **Tina Cloud** (the visual editor) and **Cloudflare** (puts the site online — you already have this from buying your domain).

### 1. Put the site on GitHub

1. Sign up at **github.com** (free).
2. Click **+** (top right) → **New repository**. Name it `george-collyer-design`, set it to **Private**, and click **Create repository**.
3. On the next screen click **uploading an existing file**.
4. Unzip `george-collyer-design.zip` on your computer, open the folder, select **everything inside it** (including the `app`, `components`, `content`, `lib`, `public` and `tina` folders) and drag it into the browser window.
   - Hidden files such as `.gitignore` may not show in Finder/Explorer. That's fine — the site works without them.
5. Click **Commit changes**.

### 2. Connect the visual editor (Tina Cloud)

1. Go to **app.tina.io** and sign in **with GitHub**.
2. Click **Create Project** → **Import your site**, allow Tina access to the `george-collyer-design` repository, and select it.
3. When asked for the site URL, enter `https://georgecollyerdesign.co.uk`.
4. Once the project exists, open it and note two things:
   - **Client ID** (on the Overview page)
   - A **Read Only token** (Tokens tab → create one)
5. In the project's **Configuration**, make sure the **Site URLs** include both `https://georgecollyerdesign.co.uk` and the `….pages.dev` address you'll get in step 3.

### 3. Put the site online (Cloudflare Pages)

1. In your Cloudflare dashboard go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Connect your GitHub account and choose the `george-collyer-design` repository.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Under **Environment variables**, add:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_TINA_CLIENT_ID` | your Client ID from step 2 |
   | `TINA_TOKEN` | your Read Only token from step 2 |
   | `NEXT_PUBLIC_TINA_BRANCH` | `main` |
   | `NODE_VERSION` | `22` |

5. Click **Save and Deploy**. The first build takes a few minutes. You'll get an address ending in `.pages.dev` — open it to check the site.

### 4. Point your domain at it

1. In the Pages project, open **Custom domains** → **Set up a custom domain**.
2. Enter `georgecollyerdesign.co.uk` and follow the prompts. Because your domain is already with Cloudflare, it connects automatically.
3. Add `www.georgecollyerdesign.co.uk` the same way if you'd like both to work.

---

## Editing the site

Go to **https://georgecollyerdesign.co.uk/admin/** and log in with your Tina account.

- **Edit a page:** open it, click anything on the page, and change it in the sidebar.
- **Add a section:** click the **+** next to "Page sections" and pick a block.
- **Reorder sections:** drag them by the dots on the left of the list.
- **Delete a section:** the bin icon.
- **Add a project:** Projects → **Add file**. Fill in the name, type, location, status and thumbnail, then build its page from blocks. Use "Position in the grid" to set the order (1 = first).
- **Your email, phone and footer line:** Site settings.
- **Save:** click **Save**. The live site updates about two minutes later (Cloudflare rebuilds it automatically).

### The blocks

| Block | What it's for |
|---|---|
| Heading | A large or small title |
| Text | Paragraphs, as normal text or a large serif statement |
| Text with side label | A label on the left, text on the right (the Services/About style) |
| Image | One image: narrow, standard or full width, with a caption |
| Text beside image | Text and an image side by side, image left or right |
| Drawings / image grid | Two or three columns of drawings with captions |
| Numbered steps | The "How it works" list |
| Project grid | Fills itself with all your projects |
| Contact form | The enquiry form (see below) |
| Space / divider line | Breathing room, with or without a thin line |

On phones, everything drops into a single column automatically.

### Images

Upload images through the editor's media library. For speed, export JPGs around **2400 px wide** for full-width images and **1600 px** for everything else, at 70–80% quality. Drawings look best as PNGs on a white background.

### The contact form

Until it's set up, the Contact page shows an **Email me** button using the email in Site settings. To get a proper form that emails you:

1. Sign up free at **formspree.io**, create a form, and copy its address (it looks like `https://formspree.io/f/abcd1234`).
2. In the editor, open the Contact page → Contact form block → paste it into **Form address** → Save.

---

## If you ever want to leave

Your words and images are plain files in your GitHub repository (`content/` and `public/uploads/`). Copy them into Squarespace or anything else, then point your domain at the new site in Cloudflare.

## For a developer

Next.js 15 (static export) + TinaCMS 3. `npm install`, then `npm run dev` for local editing at `localhost:3000/admin`. Styles: `app/globals.css`. Blocks: schema in `tina/blocks.ts`, rendering in `components/Blocks.tsx`.
