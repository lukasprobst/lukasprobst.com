---
layout: distill
title: Your Post Title
description: One or two sentences that summarise the post. Shown on the blog page and in link previews.
date: 2027-01-01
giscus_comments: false
related_posts: false

# Optional: show a byline under the title.
authors:
  - name: Lukas Probst
    url: "https://lukasprobst.com"
    affiliations:
      name: University of Cambridge

# Optional: table of contents. Names must match the section headings below.
toc:
  - name: First Section
  - name: Second Section
---

Opening paragraph. To publish this post, move the file to `_posts/` and rename it to
`YYYY-MM-DD-your-post-title.md`. The "Blog" link in the navigation bar and the
"Latest Posts" section on the home page appear automatically once there is a post.

## First Section

Regular Markdown works: **bold**, _italic_, [links](https://lukasprobst.com) and lists.
Footnotes are written inline.<d-footnote>Like this one.</d-footnote>

Inline math looks like $$ \pi\_\theta(y \mid x) $$ and display math goes on its own lines:

$$
\mathrm{KL}\left(\pi_\theta(y \mid x) \,\|\, \pi_{\mathrm{ref}}(y \mid x)\right)
$$

## Second Section

Put images into `assets/img/` and include them like this:

```liquid
{% raw %}{% include figure.liquid path="assets/img/your-image.jpg" class="img-fluid rounded" caption="An optional caption." %}{% endraw %}
```

Code blocks are highlighted:

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"
```
