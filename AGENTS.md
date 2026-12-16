# Agent guidelines

Personal website of Lukas Probst, built with Jekyll on the [al-folio](https://github.com/alshedivat/al-folio) theme.

## Where things live

- `_pages/about.md`: home page (bio, profile photo, which sections are shown)
- `_news/`: news items shown on the home page
- `_posts/`: blog posts (`YYYY-MM-DD-title.md`); `_drafts/example-post.md` is a template
- `_projects/`: project pages
- `_bibliography/papers.bib`: publications
- `_data/socials.yml`: email and social links
- `_sass/_custom.scss`: site-specific styles on top of the theme
- `_config.yml`: site settings (changes need a server restart)

## Local development

```bash
docker compose up        # site at http://localhost:8080, rebuilds on change
docker compose up --build # after changing dependencies or the Dockerfile
docker compose down
```

## Before every commit

1. Format: `npx prettier . --write`
2. Build locally and check http://localhost:8080 (navigation, pages, images, dark mode).

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
