# Launch checklist

## Confirm the facts

- [ ] Address: `36A, Main Road` comes from the old website. The old site spells the town "Kavundhapadi" and this one uses "Kavandhapadi". Use the spelling on your GST certificate everywhere.
- [ ] Phone: this site uses 73580 39616. The old site shows 73580 96160.
- [ ] The figures 70+ products, 100+ customers, 28 team members and 2–5 years can be supported if someone asks.
- [ ] Each product in `products.json` exists with the listed features, and its availability label is right.
- [ ] Each robotics status in `robotics.js` is right.
- [ ] The founder profile, founding year (2023) and 2023–2026 timeline, taken from the old website, are correct.
- [ ] The three careers roles, also from the old website, are still open.
- [ ] The pictures of product screens are abstract illustrations, labelled as such. Send approved screenshots when you want them replaced.
- [ ] The technologies and process steps on service pages, in `experience.js`, match how your team works.
- [ ] A lawyer has reviewed the privacy policy, terms and cookie policy.

## Set up services

- [ ] Create a PostgreSQL database, set `DATABASE_URL` and run `npm run db:migrate`.
- [ ] Set the SMTP values so new enquiries arrive at info@poeage.com.
- [ ] Optional: set `CRM_WEBHOOK_URL` to send enquiries to your CRM.
- [ ] Optional: set `VITE_GA_ID` or `VITE_GTM_ID`. In Tag Manager, use the `generate_lead` event as the conversion.

## Deploy on Vercel (your current host)

1. Import the repository. `vercel.json` already contains the build settings, redirects and headers.
2. Add the environment variables from `.env.example`.
3. Deploy a preview and send a test enquiry from it.
4. Decide on one address. Today `poeagetechnology.com` redirects to `www.poeagetechnology.com`, so canonical addresses use `www`. If you prefer the address without `www`, change the primary domain in Vercel and set `VITE_SITE_URL` to match before building.
5. Change that redirect from temporary (307) to permanent (308).
6. Promote to production.

On your own server instead: `npm ci && npm run build && npm start` behind Nginx with HTTPS, and `TRUST_PROXY=1`.

The limit on repeated enquiries is kept in memory. On Vercel each running instance counts separately, so add a Vercel Firewall rate-limit rule for `/api/enquiries` if spam becomes a problem.

## After launch

- [ ] Verify the domain in Google Search Console and submit `/sitemap.xml`.
- [ ] Inspect the homepage, `/robotics-automation/` and `/healthcare-technology/medical-crm/` and request indexing.
- [ ] Test one page of each type in Google's Rich Results Test.
- [ ] Open five old addresses, such as `/aboutus` and `/quotes`, and confirm they redirect.
- [ ] Check Core Web Vitals in Search Console after four weeks.
