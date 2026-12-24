# winguo66.github.io

Personal website of Win Guo — https://winguo66.github.io

Built with [al-folio](https://github.com/alshedivat/al-folio) (Jekyll). Every push to `main` is built by
`.github/workflows/deploy.yml` and published to the `gh-pages` branch.

Where to edit:

| What | File |
| --- | --- |
| Name, site settings | `_config.yml` |
| About page / bio | `_pages/about.md` |
| Experience timeline | `_data/timeline.yml` |
| Blog posts | `_posts/YYYY-MM-DD-title.md` |
| Video series in blog posts | `_data/videos/*.yml`, shown with `{% include video_series.liquid series="cpp" %}` |
| Projects | `_projects/*.md` |
| News | `_news/*.md` |
| Social links | `_data/socials.yml` |
| Chinese for menus, labels, CV | `_data/i18n.yml` |

## English / 中文

The button in the top bar switches the whole site between English (default) and Chinese; only one is shown at a time.

- **Titles and descriptions**: add `title_zh:` / `description_zh:` next to `title:` / `description:` in the front matter.
- **Body text**: wrap each language in its own block (blank lines matter):

  ```markdown
  <div class="lang-en" markdown="1">

  English text.

  </div>

  <div class="lang-zh" markdown="1">

  中文内容。

  </div>
  ```

  For a one-line news item use `<span class="lang-en">…</span><span class="lang-zh">…</span>`.

- **Everything else** (CV entries, tags, theme labels): add `English: 中文` to `_data/i18n.yml`.
- Text without a translation is shown as written in both languages.
