# Common English Errors — Sitemap and content audit

## Verified against supplied files

- Sitemap spreadsheet: 48 URL rows (the homepage appears twice).
- Unique sitemap URLs: 47.
- Published WordPress posts in WXR: 34.
- Published post URLs in sitemap: 34; all 34 have matching Astro article content and exact slugs.
- Approved comments in WXR: 278 across the archived articles (existing migration retains the static comment archive).
- Published WordPress pages in WXR: 8.

## Page decisions

- `/privacy-policy-2/`: built as an updated policy reflecting the static site and read-only historical comments; obsolete DART-era wording removed.
- `/contact-us/`: WordPress page body was empty because the original form came from a plugin. Rebuilt with contact instructions and an email link; no third-party form backend is assumed.
- `/english-grammar-quiz/`: original intro retained in spirit and a 10-question replacement quiz authored from the migrated articles. Original WP-Pro-Quiz questions were not in WXR and cannot be claimed as recovered.
- `/thank-you/`: rebuilt and marked `noindex,nofollow`.
- `/please-find-the-attached-file/`: page content extracted from WXR and rendered at its original URL.
- `/category/grammar/`: retained original archived category page. `/category/trending/` and `/category/vocabulary/`: built as article archives.
- `/author/susanta/`: built as an author archive.
- `/blog/` and `/sitemap/`: empty legacy pages redirected to `/`.
- `/sample-page/`: WordPress default page redirected to `/`.
- `/sitemap.xml`: generated from the 34 posts and active canonical pages/archives; redirect and default-page URLs are excluded.

## Build caveat

This package is an overlay-ready updated Astro project. The quiz questions are new replacement content, not the original plugin database questions. Review the privacy policy against the actual analytics/ad services enabled in production before launch.
