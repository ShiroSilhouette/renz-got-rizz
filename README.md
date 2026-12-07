# Wedding invitation draft

This static website has three screens. The envelope opens to the invitation, and the invitation links to the scrolling wedding details. The fourth screen is open for design. The draft uses example dates, locations, attire, and stock photos. The ceremony and reception images illustrate the layout.

## Edit the invitation

| To change | Edit |
| --- | --- |
| Names, date and time, location, timeline, entourage, map links, and guest notes | `wedding.js` |
| Whole-site colors, including the envelope and wax seal | `theme.css` |
| Attire swatches | Edit the shared palette in `theme.css`, or set individual swatch names and colors in `swatches` in `wedding.js`. |
| Main photos | Replace the corresponding files in `assets/photos/` using the same filenames. Adjust the photo position and description in `wedding.js` if needed. |
| Gallery | Upload a batch of JPG, PNG, WebP, AVIF, or GIF files to `gallery/`. The carousel picks them up on the next build. Prefix the filenames with numbers to set the order. Use short descriptive filenames for photo text. |
| RSVP | Set `rsvpUrl` to the published Google Forms responder link and update `rsvpDeadline` in `wedding.js`. |

For the countdown, update `ceremonyStarts` with the ceremony’s local time and UTC offset. Update the date and time labels for guests at the same time.

## Preview locally

Install Node.js 20 or newer, then open a terminal in this folder and run:

```sh
npm run build
npm run preview
```

Open http://127.0.0.1:3000/ in your browser. Re-run the build after changes and refresh the page. The build generates a static `dist/` folder and requires no package installation. That folder is the deployable site.

## Publish when ready

- **GitHub Pages.** Push the source to the repository’s `main` branch. In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source. If the first run occurred before that setting was enabled, run **Publish invitation** again from the **Actions** tab. Future changes on `main`, including gallery uploads, publish automatically.
- **Vercel.** If you choose Vercel, import the repository through your own account. The included settings build the site and serve `dist/`.
- **RSVP.** Publish the Google Form for the intended guests, link responses to a Google Sheet, and keep the sheet’s sharing restricted. Open the published invitation in a signed-out browser, follow the RSVP button, and check that one test submission appears in the Sheet.

The published invitation uses static files and a Google Forms link. GitHub, Vercel, and Google can be managed directly from their own accounts. ChatGPT is unnecessary for publishing updates or collecting RSVPs.

## Draft assets

The sample images are from [Unsplash](https://unsplash.com/license). The included font files are distributed under the SIL Open Font License. Their license files are in `assets/fonts/`.
