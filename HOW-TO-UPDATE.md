# Portfolio – how to host and update

## 1. Add your photo
Put a square photo at `images/profile.jpg` (about 600×600). Until then the site shows a placeholder.

## 2. Host it

### Option A – GitHub Pages
1. On GitHub go to **Settings → Pages**.
2. **Source: Deploy from a branch**, Branch: `main`, folder `/ (root)` → Save.
3. The site appears at `https://munaniraelissa.github.io/munaniraelissa/`.
   (For the shorter `https://munaniraelissa.github.io`, the repo would have to be named `munaniraelissa.github.io`.)

### Option B – Netlify
1. Go to https://app.netlify.com → **Add new site → Import an existing project → GitHub** → pick `munaniraelissa/munaniraelissa`.
2. Leave the build command empty and the publish directory as `.`, then click **Deploy**.

## 3. Add a new project (no code)

The admin panel works the same on GitHub Pages and Netlify.

### One-time: create your login token
1. On GitHub open **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
   (https://github.com/settings/personal-access-tokens/new).
2. Name: `portfolio-admin`. Expiration: up to 1 year.
3. **Repository access → Only select repositories →** `munaniraelissa/munaniraelissa`.
4. **Permissions → Repository permissions → Contents → Read and write**.
5. Click **Generate token** and copy it. Keep it private, like a password.

### Every time
1. Open `https://munaniraelissa.github.io/munaniraelissa/admin/` (or `/admin/` on your Netlify site).
2. Click **Sign In Using Access Token** and paste the token (only needed the first time on each browser).
3. Go to **Portfolio → Projects**, click **Add**, fill in the form and upload a screenshot, then **Save**.
4. The change is committed to GitHub and the live site updates in 1–2 minutes.

Do **not** use "Sign In with GitHub" – that button needs an extra login server. Use the access token.

**Without the admin panel:** open `data/projects.json` on github.com, click the ✏️ pencil, copy one project block
`{ ... },`, change the text, and click **Commit changes**.

Each project has these fields:

| Field         | Example                                  |
|---------------|------------------------------------------|
| `title`        | `"MILMALL ERP"`                          |
| `subtitle`     | `"Cloud POS, Inventory & Business Management"` |
| `category`     | `"ERP System"` (used for the filter buttons) |
| `client`, `location`, `year`, `role` | Shown in the details popup (optional) |
| `url`          | `"https://milmall.rw/"`                  |
| `image`        | `"images/projects/milmall.jpg"` or `""`  |
| `description`  | One or two sentences (shown on the card) |
| `details`      | Longer text (shown in the details popup) |
| `features`     | `["Point of sale", "Inventory"]`         |
| `technologies` | `["Laravel", "PHP", "MySQL"]` (dark tags) |
| `tags`         | `["POS", "SaaS"]`                        |
| `published`    | `true` to show it, `false` to hide it    |

Screenshots go in `images/projects/`. A 1200×675 JPG keeps the site fast.

**On your computer:** open the site through a local server (see "Preview locally"), go to `/admin/`
in Chrome or Edge and click **Work with Local Repository**, then choose this project folder.
Changes are saved to your files; commit and push them afterwards so they go live.

## Change the colour
Edit `--primary` at the top of `assets/css/style.css`.

## Preview locally
Browsers block loading `data/projects.json` from a plain file, so use a local server,
e.g. the VS Code **Live Server** extension, or `npx serve .`.
