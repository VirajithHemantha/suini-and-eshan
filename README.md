# Wedding Invitation — Suini & Eshan

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the content

All names, dates, events, venue, dress code, RSVP contacts and photos are in `app/data.ts`.
Images live in `public/photos` and `public/eucalyptus-seal`.

## Personalised links — `/admin`

Open `/admin`, pick a prefix (Mr., Mrs., Miss, Mr. & Mrs., Family, Dear), type the guest name and
click **Generate Link**. Copy the link alone or the full WhatsApp message.
The guest's page (`/{name}`) greets them by name: "We cordially invite Mr. Sanjaya to celebrate our special day with us."

## RSVP & wishes → Google Sheets

1. Open the sheet → **Extensions → Apps Script**, paste `google-apps-script/Code.gs`, save.
2. Run `setup` once and authorise it. This creates the **RSVP** and **Wishes** sheets with headers.
3. **Deploy → New deployment → Web app**. Set *Execute as: Me* and *Who has access: Anyone*. Copy the `/exec` URL.
4. The URL is built into `app/api/submit/route.ts`. To use a different deployment, change it there or set:
   `GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec`

Wishes are saved to the sheet only. The site never displays them.
