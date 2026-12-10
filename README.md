# Vistara Construction website

Next.js (App Router), React, TypeScript, Tailwind CSS.

## Put it online (about 15 minutes)

1. **Resend (sends the enquiry emails).** Sign up at https://resend.com using
   **Vistaraconstruction.info@gmail.com**, then create an API key. Until you verify a domain,
   Resend's test sender only delivers to the address that owns the account, so use that one.
2. **GitHub.** Create a private repository and upload this folder.
3. **Vercel.** At https://vercel.com, choose Add New > Project and import the repository.
   Under Environment Variables add `RESEND_API_KEY` with your key, then deploy.
   Check that Vercel's plan terms fit a business site.
4. **Test it.** Submit one enquiry on the live site and check the Gmail inbox and spam folder.

After you connect your own domain, add `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`).
After verifying that domain in Resend, add `ENQUIRY_FROM_EMAIL`
(for example `Vistara Website <enquiries@yourdomain.com>`). Redeploy after changing either.

## Run it on your computer

Needs Node.js 20.9 or newer.

    npm install
    cp .env.example .env.local    # then add your Resend key
    npm run dev                   # open http://localhost:3000

Without a key, the form shows an error and the phone number. It never shows a false success.

## Common edits

| To change | Edit |
| --- | --- |
| Phone, email, address, links, statistics | `src/lib/site.ts` |
| Project photos | add to `public/images/projects`, then list in `src/lib/projects.ts` |
| Service text | `src/components/ServicesSection.tsx` |
| Colours | top of `src/app/globals.css` |
| Enquiry email | `src/app/api/enquiry/route.ts` |

Spam protection: hidden field, minimum fill time, same-site check, 5 enquiries per 10 minutes per
connection, and duplicate detection. Limits are held in memory per server instance.
