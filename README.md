# Dreams by DV8

The hotel website lives in `frontend/` and uses Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

With Node.js 22 or later and npm available in your terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` from `frontend/` to check changes.

## Deploy

The deployable Next.js app and its npm lockfile are in `frontend/`. The booking page uses server-side rendering, so deploy through the host's Next.js build pipeline.

### Netlify

Import the Git repository and deploy the `main` branch. The root `netlify.toml` selects `frontend` as the base directory, `npm run build` as the build command, and `.next` as the publish directory relative to the base. Netlify's Next.js adapter handles the server-rendered routes.

### Vercel

Import the Git repository, set **Root Directory** to `frontend`, and select the **Next.js** framework preset. Use the default install, build, and output settings. Save the settings and redeploy if the project already exists.

The site starts with its reservation enquiry flow when no booking provider environment variables are set.

## Connect the booking engine

1. Copy `frontend/.env.example` to `frontend/.env.local`.
2. Set `BOOKING_ENGINE_URL` to the hotel's public HTTPS checkout link from the chosen provider.
3. If the provider accepts ISO dates (YYYY-MM-DD) or separate guest counts in its URL, set the corresponding `BOOKING_ENGINE_*_PARAM` values to the provider's query parameter names. Otherwise, guests enter those details at checkout.
4. For room selection, set BOOKING_ENGINE_ROOM_PARAM to the provider?s room query parameter and BOOKING_ENGINE_ROOM_IDS to a JSON object mapping site room slugs to provider room IDs. Leave both blank if guests should select a room at checkout.
5. Restart the local server. For production, set the same variables in the hosting environment.
6. Test Book Now and the availability form with the hotel's checkout to verify the property, dates, and guest counts.

Book Now opens the on-site form. After reviewing dates, guest count, and room preference, guests can continue to a configured checkout. Without a checkout URL, guests can email their stay details or call the hotel to request a reservation. The team confirms availability and rates directly.
