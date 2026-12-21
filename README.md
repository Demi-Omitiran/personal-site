# personal-site

Source for my personal site: a home page, my experience, a contact page and a writing section.

It's built with [Hugo](https://gohugo.io) and doesn't use a theme. The layouts, CSS and the small amount of JavaScript are all in this repo.

## Features

- Light and dark themes, with an **Auto** setting that follows the visitor's device. The theme is set before the page draws, so the wrong colours never flash.
- Experience timeline, skill matrix and education, all built from YAML files in `data/`.
- Writing section with tags and a topic filter.
- Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Running it locally

You need Hugo **extended**, version 0.146 or later (built with 0.172.1).

```sh
hugo server -D
```

Then open http://localhost:1313. `-D` includes draft posts.

## Layout

| Path                         | What's there                                   |
|------------------------------|------------------------------------------------|
| `hugo.toml`                  | Site settings, links and menu                  |
| `content/`                   | Page copy and articles (`content/writing/`)    |
| `data/`                      | Experience, skills and education               |
| `layouts/`                   | Templates                                      |
| `assets/css/`, `assets/js/`  | Styles (colours are CSS variables) and the theme switch |
| `static/`                    | Files served as they are, such as logos        |
| `.github/workflows/hugo.yaml`| Build and deploy                               |

## Credits

Skill logos come from [Devicon](https://devicon.dev) (MIT licence). Each logo is a trademark of its owner.
