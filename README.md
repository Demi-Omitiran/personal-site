# demi.dev

A Hugo site with three pages (Home, Experience and Contact) plus a Writing section, in the light theme from the design canvas. It doesn't use a theme: the layouts are all in this repo.

## Run it locally

1. Install Hugo **extended**: `brew install hugo`, `winget install Hugo.Hugo.Extended` or `sudo snap install hugo`.
   Check it with `hugo version`. This was built and tested with **0.172.1**. Older versions (before 0.146) use a different layout folder structure and won't build it.
2. From this folder, run `hugo server -D`, then open http://localhost:1313. `-D` also shows drafts.

## Where things live

| To change…                          | Edit                                   |
|-------------------------------------|----------------------------------------|
| Name, links, email                  | `hugo.toml` → `[params]`               |
| Menu                                | `hugo.toml` → `[[menus.main]]`         |
| Home intro, strengths, "At a glance" | `content/_index.md`                  |
| Roles on the timeline               | `data/experience.yaml`                 |
| Skill matrix                        | `data/skills.yaml`                     |
| Education                           | `data/education.yaml`                  |
| Contact page intro                  | `content/contact.md`                   |
| Articles                            | `content/writing/*.md`                 |
| Colours, spacing, fonts             | `assets/css/main.css` (`:root` = light, `[data-theme="dark"]` = dark) |
| Code highlighting colours           | `assets/css/syntax.css`                |
| Theme switch behaviour              | `assets/js/theme.js`                   |
| Page structure                      | `layouts/`                             |

**New article:** `hugo new content writing/my-post.md`. Front matter fields: `title`, `date`, `description` (the summary under the title), `tags` (drive the topic filter), optional `tldr`, and `draft: true` until it's ready to publish.
The two articles in `content/writing/` are drafts with placeholder text, so they won't go live until you remove `draft: true`.

**Résumé:** put the PDF at `static/resume.pdf`. Anything in `static/` is public, so use a copy without your phone number.

**Skill logos:** the logos in `static/logos/` come from Devicon (https://devicon.dev, MIT licence; each logo is a trademark of its owner).
To add a skill, add a line to `data/skills.yaml` and drop its logo in `static/logos/` with the matching file name. Without a file, a dashed placeholder shows.
In dark mode, logos sit on a small light tile so dark logos stay visible.

**Contact form:** a static site can't receive form posts by itself. Set `formAction` in `hugo.toml` to an endpoint, either a form service or your own small Go handler that accepts `name`, `email`, `subject` and `message`.
While `formAction` is empty, the page shows an "Email me" button instead.

## Light and dark theme

The switch in the header has three settings:

- **Auto** (the default): follows the visitor's device setting, and changes straight away if the device switches, for example at sunset.
- **Light** and **Dark**: these override the device setting and are remembered in the browser.

A small script in `<head>` sets the theme before the page draws, so it never flashes the wrong colours.
Every colour is a CSS variable, so to tweak the dark palette you only edit the `[data-theme="dark"]` block.
If a logo you add is dark and disappears on the dark background, use the logo's light or white version.

## Deploy to GitHub Pages (free)

1. Create a GitHub repo, e.g. `your-handle.github.io` for a site at the root, or any other name for `your-handle.github.io/<repo>/`.
2. Push this folder to its `main` branch.
3. In the repo, go to **Settings → Pages → Source** and choose **GitHub Actions**.
4. That's it: `.github/workflows/hugo.yaml` builds and deploys on every push to `main`. Watch the run in the **Actions** tab.
   When you upgrade Hugo locally, bump `HUGO_VERSION` in that file to match.

### Custom domain

Do these in order. Adding the domain to GitHub *before* you point DNS at it stops anyone else from claiming it.

1. **Verify the domain on your account:** GitHub profile → Settings → Pages → Add a domain. GitHub gives you a TXT record; add it at your registrar and click Verify.
2. **Add it to the repo:** repo Settings → Pages → Custom domain → enter `yourdomain.com` → Save.
3. **Add the DNS records at your registrar:**
   - Apex (`yourdomain.com`): four `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Optional IPv6: `AAAA` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www`: `CNAME` → `Demi-Omitiran.github.io` (no repo name)
   - Don't add a wildcard (`*`) record.
4. **Turn on HTTPS:** tick **Enforce HTTPS** once it appears (can take up to 24 hours).
5. Set `domain` in `hugo.toml` so the header shows it.

With this Actions workflow you don't need a `CNAME` file, and the workflow passes the right `baseURL` for you.

### Alternatives

Cloudflare Pages and Netlify can also build Hugo straight from the repo. Set the build command to `hugo --gc --minify`, the output folder to `public`, and a `HUGO_VERSION` environment variable.
