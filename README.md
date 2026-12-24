# Saag & Roti — editable restaurant website

A mobile-first static website built with plain HTML, CSS and JavaScript. No build step or framework is required.

## Preview locally
1. Unzip the folder.
2. Open `index.html` in a modern browser.
3. Internet is only needed for the Google Fonts stylesheet and WhatsApp links. All site images are local.

## Edit shop details
Open `config.js`. It is the single place for:
- Shop name and tagline
- Phone and WhatsApp number (international digits only, e.g. `923001234567`)
- Email, address, Google Maps share link and opening hours
- Social profile links
- Image paths
- Menu names, descriptions, prices and categories
- Deals (set `active: false` to hide a deal)

The displayed menu/deal prices are starter placeholders. Confirm them before publishing.

## Replace photos
Replace files in `/images` while keeping the same file names, or change the paths in `config.js` under `images`. Use compressed WebP/JPG images for fast loading. The SVG flower and brand mark can be edited as vector artwork.

## WhatsApp orders
Update `whatsapp` in `config.js` with your business WhatsApp number using country code and digits only. The cart creates an itemized, pre-filled WhatsApp message. The website does not collect or store payments.

## Publish
- **GitHub Pages:** upload the unzipped project files to a repository, then enable Pages in repository Settings.
- **Netlify:** drag the unzipped project folder into Netlify Drop, or connect the repository.

## Notes
- Map button remains a friendly placeholder until `mapLink` is set.
- Social icons/links appear once profile URLs are added.
- No reviews, awards, or unverifiable brand history are included.
