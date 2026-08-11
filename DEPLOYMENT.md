# Permanent Proposal Link Setup

This project includes a standalone proposal page at:

- `/proposal.html`
- `/proposal`

## Recommended Permanent Hosting: Vercel

1. Create or log in to a Vercel account.
2. Add this project to a GitHub repository.
3. In Vercel, click **Add New Project**.
4. Import the GitHub repository.
5. Use the default Next.js settings.
6. Deploy.

After deployment, your permanent links will be:

- `https://your-project-name.vercel.app/proposal`
- `https://your-project-name.vercel.app/proposal.html`

If you connect a custom domain, your final client-facing links will be:

- `https://yourdomain.com/proposal`
- `https://yourdomain.com/proposal.html`

## Notes

- The proposal page is a static HTML file, so it does not require a database to display.
- The main Next.js app still includes the original fullstack healthcheck route.
- For a clean client share link, use `/proposal`.
