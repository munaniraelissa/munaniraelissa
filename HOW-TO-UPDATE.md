# Portfolio – how to host and update

## 1. Add your photo
Put a square photo at `images/profile.jpg` (about 600×600). Until then the site shows a placeholder.

## 2. Host it

### Option A – Netlify (recommended: gives you the visual editor)
1. Go to https://app.netlify.com → **Add new site → Import an existing project → GitHub** → pick `munaniraelissa/munaniraelissa`.
2. Leave the build command empty and the publish directory as `.`, then click **Deploy**.
3. Turn on the editor login:
   - **Site configuration → Identity → Enable Identity**
   - **Registration → Invite only**, then **Invite users** and invite yourself
   - **Services → Git Gateway → Enable**
4. Accept the email invite and set a password.

### Option B – GitHub Pages
1. On GitHub go to **Settings → Pages**.
2. **Source: Deploy from a branch**, Branch: `main`, folder `/ (root)` → Save.
3. The site appears at `https://munaniraelissa.github.io/munaniraelissa/`.
   (For the shorter `https://munaniraelissa.github.io`, the repo would have to be named `munaniraelissa.github.io`.)

## 3. Add a new project (no code)

**On Netlify:** open `https://<your-site>.netlify.app/admin/`, log in, go to **Portfolio → Projects**,
click **Add Projects**, fill in the form (title, category, link, screenshot, description, tags) and click **Publish**.
The site updates by itself in about a minute.

**On GitHub only:** open `data/projects.json` on github.com, click the ✏️ pencil, copy one project block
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

**On your computer (admin panel offline):** never open `admin/index.html` by double-clicking.
Open two terminals in the project folder and run:
```
npx decap-server
npx serve .
```
Then open http://localhost:3000/admin/ and click **Login**. Changes are saved to your local files;
commit and push them afterwards so they go live.

## Change the colour
Edit `--primary` at the top of `assets/css/style.css`.

## Preview locally
Browsers block loading `data/projects.json` from a plain file, so use a local server,
e.g. the VS Code **Live Server** extension, or `npx serve .`.
