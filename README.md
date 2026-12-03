# Common English Errors — Astro rebuild

This project rebuilds the theme using the supplied Safari WebArchives as the visual source of truth.

## Captured pages preserved as archived HTML inside Astro routes
- `/` — homepage
- `/category/grammar/` — Grammar archive
- `/how-to-mention-an-email-attachment/` — Please Find Attached article (includes 100 archived comments)
- `/few-vs-a-few-grammar/` — Few / a few article
- `/cant-have-been-couldnt-have-been/` — Can’t have been article

The archived routes retain the original HTML and embedded CSS. Captured fonts/images are local under `public/archive-assets/`. Scripts from the archived pages were removed to avoid loading WordPress admin/editor/tracking scripts; visual markup and styles remain.

Other migrated articles use an Astro single-post template based on the archived WordPress layout and retain the WXR content and approved comment JSON.

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

Note: the exact archived pages are static captures. The remaining articles use the shared Astro template and may need article-specific block/image cleanup where the WordPress export referenced reusable blocks or unavailable media.
