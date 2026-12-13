# Book-reading channel website

A single-page site: `index.html`, `style.css`, `script.js`, `favicon.svg`. No frameworks, no build step, no backend.

## 1. Personalise it (search for `EDIT` in index.html) 

| What | Where |
|---|---|
| Channel name, your first name | `YOUR CHANNEL NAME`, `YOUR NAME` (title, header, hero, about, footer) |
| Social links, email | Hero buttons and the Subscribe section (`YOUR_HANDLE`, `YOUR_PAGE`, `you@example.com`) |
| Current book | `Currently reading` section: title, author, and `data-read` / `data-total` (the bar updates itself) |
| Latest video link | The "Watch the latest reading" button |
| Videos | `data-video-id="..."` on each card. For `youtube.com/watch?v=dQw4w9WgXcQ` the ID is `dQw4w9WgXcQ` (11 characters). Unchanged placeholders show "Video coming soon". |
| Reading list | Copy or delete the `<li>` cards |
| Schedule | "How to listen" section |
| Colours | The variables at the top of `style.css` |
| Photo | Replace the `.photo` div with `<img src="me.jpg" alt="..." width="320" height="320">` |
| Favicon | Replace `favicon.svg` with your logo |
| Share image | Add a 1200x630 `og-image.jpg` and set your real URL in the `og:` / `canonical` tags |

Preview locally by double-clicking `index.html`.

## 2. Email signup (optional, free)

1. Create a free account at https://formspree.io and make a new form.
2. Copy its ID (the end of `https://formspree.io/f/xxxxxxx`).
3. In `index.html` replace `YOUR_FORM_ID`. Don't want it? Delete the `<form class="signup">` block.

## 3. Host free on GitHub Pages

1. Create a GitHub repository (for example `my-channel`) and upload all the files to the root.
2. Go to **Settings, Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
3. After a minute the site is live at `https://YOUR-USERNAME.github.io/my-channel/`.

## 4. Or host free on Cloudflare Pages

1. Push the files to a GitHub repo (as above).
2. In Cloudflare, go to **Workers & Pages, Create, Pages, Connect to Git** and choose the repo.
3. Leave the build command empty and set the output directory to `/`. Deploy.
4. You get `https://PROJECT.pages.dev`.

(You can also use **Upload assets** in Cloudflare Pages and drag the folder in, with no Git needed.)

## 5. Free subdomain

- **Easiest, no domain needed:** the free `github.io` or `pages.dev` address above.
- **Your own subdomain** (needs a domain you own, such as `example.com`; a subdomain like `books.example.com` costs nothing extra):
  - *GitHub Pages:* in Settings, Pages, enter `books.example.com` under **Custom domain**. At your DNS provider add a `CNAME` record: name `books`, value `YOUR-USERNAME.github.io`. Tick **Enforce HTTPS** once it is available.
  - *Cloudflare Pages:* project, **Custom domains, Set up a domain**, enter `books.example.com` and follow the prompt (it adds the CNAME for you if the domain is on Cloudflare).
- Free subdomain services such as `is-a.dev` or `eu.org` exist, but their rules change, so check their current terms.

After changing the address, update `canonical` and `og:url` in `index.html`.

## Notes

- Fonts come from Google Fonts (Lora and Inter). YouTube videos use the privacy-friendly `youtube-nocookie.com` and load lazily.
- Light/dark mode follows the visitor's system and is remembered after they toggle it.
# Quite-Pages
