# Daniel Tsang · A student portfolio you can try

[Website](https://d4ncpt.com) · [About](https://d4ncpt.com/#top) · [Résumé](https://d4ncpt.com/#resume) · [All work](https://d4ncpt.com/#portfolio)

A student project can have a short public life. The doors close, the registration form goes offline, and a recruiter following the link six months later has no way to see what you built. I wanted someone reading my résumé to be able to try the part I worked on, even after the event ended.

I started with the layout, typography and site structure of [Michael D’Angelo’s open-source personal site](https://github.com/mldangelo/personal-site/tree/5b6fdc93f1d269ad63d7f119f24333c518e9ecc3). I adapted the design for a bilingual student portfolio and built small, self-contained demonstrations alongside each case study.

## Try a project

| Experience | What you can do |
| --- | --- |
| [A two-venue check-in desk](https://d4ncpt.com/#work/events) | Claim a sample ticket as a guest. Switch to the volunteer side, check it in and see what happens when the same guest returns for the show. |
| [Interview preferences](https://d4ncpt.com/#work/shortlist) | Compare similar openings, rank choices and copy consistent role IDs into a sample form. |
| [Four views of one schedule](https://d4ncpt.com/#work/schedule) | Follow the same interview from the perspectives of a student, an employer, a volunteer and an organizer. |
| [Classroom acquisition case](https://d4ncpt.com/#work/ma) | Explore the valuation ranges behind a simulated transaction. |

These are browser demonstrations. They use example data or aliases and never submit an application, issue a real ticket or open a camera. My favorite way to adapt the format is to pick one decision the visitor can make, show its effect on the next person, and explain what that changed at the event.

## Run locally

With Python 3.10 or later, clone this repository and run these commands from its root.

```sh
python3 scripts/assets.py
python3 -m http.server 4176 --bind 127.0.0.1 --directory dist
```

Visit [the local site](http://127.0.0.1:4176/). The first command downloads the example images and fonts listed in `assets.json` from the live site and verifies SHA-256 checksums. It refuses to replace edited files. Run `python3 scripts/assets.py --check` to verify an existing copy. For a fork you can supply your own assets instead. Serve the static directory locally after the initial download and the demos can run without external event services.

## Adapt it

- Start with the English and Chinese text in `dist/index.html`. Replace the name, résumé, navigation, profile links and footer.
- Define each project once in `dist/projects.js`. Its ID joins the résumé, organization pages and portfolio filters. Edit the timeline, filters, exhibits and contact controls in `dist/site.js`.
- Reuse the guest and volunteer views in `dist/ucsa/demo.js`, or the schedule in `dist/isea-schedule.js`. The welcome cube, broadcast booth and valuation example live in their own scripts.
- Use the same ID in links when updating a case so an older résumé still points to it. Check both languages, a narrow screen, the back button, dark mode and the repeat check-in path.

## Hosting and privacy

Deploy from the root using Vercel with `dist` as the static output. Restore assets before deployment. The published copy is a separate, reviewed production export. A static fork should replace the Instagram fallback and set its own domain in `dist/site.js`. To enable the optional contact function, configure the production environment variable `SITE_CONTACTS` as a JSON object with keys `email`, `linkedin`, `instagram`, `wechat` and `qianyu`. Use full HTTPS URLs for social profiles. Any contact you expose through that endpoint is public to visitors. Never place private records, participant lists or access tokens there.

Feedback forms are hidden unless a same-origin message handler is configured. No private inbox, personal notes, original résumés or production event databases are part of this repository.

## Attribution

The original MIT notice from Michael D’Angelo is preserved in [LICENSE](LICENSE) and [on the website](https://d4ncpt.com/license.html). Newsreader and Noto Sans SC have separate notices in [dist/fonts](dist/fonts). The MIT license covers code. Personal writing, event branding, reports and photographs belong to their respective authors. Replace them before publishing your own version.
