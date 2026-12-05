# conorgriffiths.com

A static portfolio site hosted on GitHub Pages. It has no build step.

| Page | File |
| --- | --- |
| Landing | `index.html` |
| About | `about.html` |
| Portfolio | `portfolio.html` |

## Adding work

All projects, videos and photos are stored in **`assets/js/portfolio-data.js`**. Edit that file and the pages update automatically.

- **Project:** add an entry to `projects`. Set `featured: true` to show it on the home page too. To use an image, put it in `assets/images/` and set `image: "assets/images/your-file.jpg"`.
- **Video:** add an entry to `videos` with one of these:
  - `youtube: "VIDEO_ID"` (the part after `v=` in the URL)
  - `vimeo: "123456789"`
  - `src: "assets/videos/clip.mp4"` (files must be under 100 MB; for anything larger, use YouTube or Vimeo)
- **Photo:** put the file in `assets/images/` and add `{ src: "assets/images/photo.jpg", caption: "..." }` to `photos`.

**Headshot:** save it as `assets/images/headshot.jpg`. Until then, the About page shows a placeholder.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish

Commit and push to `main`. GitHub Pages deploys automatically.
