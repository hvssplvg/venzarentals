# VenzRentals

Premium car rental website for VenzRentals, Abuja. Built with Next.js (App Router), TypeScript and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Deploy by pushing to GitHub and importing the repo on Vercel. No environment variables are needed.

## Edit the content

Everything the client will want to change is in `lib/site.ts`:

* `site` holds the name, phone number, WhatsApp number and Snapchat link
* `cars` holds the fleet: name, description, tags, daily rate, specs and photo
* `extras`, `CHAUFFEUR_PER_DAY` and `pickupPoints` drive the booking form
* `promises`, `services`, `steps` and `faqs` hold the copy for each section

## Before going live

1. **Fleet and prices are placeholders.** Only the Lexus ES 350 was confirmed from the VenzRentals Snapchat. Replace the car list and daily rates with the real ones.
2. **Photos are stock images from Unsplash**, loaded from the Unsplash CDN. Swap them for real photos of the fleet: put files in `public/cars/` and set `image` to the local path, then simplify the `photo()` helper in `lib/site.ts` to return `car.image`.
3. **Logo.** `components/Logo.tsx` draws a simple gold mark. Save the real logo as `public/logo.png` and follow the note at the top of that file.
4. **Copy.** The service descriptions, promises and FAQ answers are draft text. Check each one against what the business really offers.
5. **WhatsApp.** The booking form opens WhatsApp with a filled in message to the number in `site.whatsappNumber`. Confirm that number is on WhatsApp.

## Structure

```
app/            layout, page and the global stylesheet (theme colours at the top)
components/     one file per section, plus Booking.tsx (the booking form that slides in)
lib/site.ts     brand details, fleet data and section copy
```

Animations respect the reduced motion setting on the visitor's device.
