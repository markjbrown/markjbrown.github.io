# markjbrown.com

Personal site for Mark Brown, hosted on GitHub Pages.

Built with [Jekyll](https://jekyllrb.com/) + the
[Minima](https://github.com/jekyll/minima) theme dependency. Local layouts and a
shared stylesheet provide the site's editorial design; no frontend framework
is required. Content is rendered statically; Speaking links directly to Sessionize.

## Editing content

- `index.md` leads with team leadership, followed by product case
  studies, developer adoption, and a separate DocumentDB technical demo.
  `about.md` covers current responsibilities, career history, and leadership principles.
- `_layouts/home.html` adds GitHub activity, featured videos, writing, and
  contact links. The contribution calendar uses
  a live GHChart image for `github_username`, with a direct GitHub profile link.
  Personal activity figures are dated snapshots: use the linked public GitHub
  searches, count distinct commit SHAs across repositories and merged PRs in
  the same window. The migration tool totals in `index.md` are project-wide: add the download
  counts of all public release assets, not unique users. Update dates with counts.
- `_data/videos.yml` holds selected appearances from the Azure Cosmos DB channel.
  Add the YouTube video ID, title, series, and numeric view count after confirming
  Mark appears. Refresh the counts together and update `views_checked`; Jekyll
  sorts the carousel most-viewed first. No YouTube API key is needed.
  The series estimate in `_includes/video-carousel.html` sums the displayed
  views of distinct public episodes, not the playlist's own view counter.
- `_data/projects.yml` is the source of truth for the portfolio. Set `featured`
  to group projects and `home: true` for a featured case study. Provide its
  `short_name`, `summary`, and `image` for the homepage list. Set `headline`
  only when the homepage title should differ from `name`.
  Studies appear in file order with links to the full-size screenshots. Use
  `category` to distinguish a launch from a preview, vision, or technical demo.
  Preserve the `id` when editing an entry so its portfolio link stays
  stable. Each entry documents the purpose, developer value, my role, technology,
  repository, and public evidence; role claims should remain specific and
  attributable.
  Optional `image` metadata adds a portfolio figure: set `src` to the local asset
  path, `width` and `height` to its intrinsic pixel dimensions, `alt` to a
  meaningful description, and `caption` to contextual text. Set the optional
  `source_url` to the original public source for attribution; omit it for
  supplied screenshots without a public source. Images sit beside the narrative on
  wide screens and stack below it on smaller screens, preserving their aspect
  ratio within bounded dimensions without cropping or enlarging small originals.
  The image and its **View full-size image** link open the local original;
  internal asset URLs use `relative_url`.
  Optional `sample_highlight.heading` and `sample_highlight.description` call out
  an example within an existing project without changing its role attribution.
- `projects.md` presents the curated portfolio at `/projects/`; the navigation
  label is **Portfolio**. There are no live GitHub API requests.
- `blog.md` lists posts from `_posts/`. Post dates, tags, and content are rendered
  by the shared post layout. `_data/team_posts.yml` holds links from Mark's
  Azure Cosmos DB author archive. The home page shows three; the Blog page
  lists the full selection, newest first. Team articles are not local RSS entries.
- Speaking links in the main navigation, home page, and footer use the Sessionize
  profile in `_config.yml` under `profile_links`. There is no local Speaking page
  or live session feed.
- `_layouts/`, `_includes/`, and `assets/css/site.css` control presentation.
  Profile links and site metadata live in `_config.yml`.

The site follows the system light/dark preference, including without JavaScript.
For design review, append `?scoutTheme=light` or `?scoutTheme=dark` to a page URL
to override the theme for that page. Internal links use Jekyll's `relative_url`
filter to support a configured `baseurl`.

## Local preview

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://127.0.0.1:4000>.

## Custom domain

The `CNAME` file pins this site to `markjbrown.com`. DNS records live at the
domain registrar.
