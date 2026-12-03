This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Run Locally

In PowerShell, open the project folder and start the development server:

```powershell
cd "D:\codesta coding\codesta-site"
npm.cmd run dev
```

Open the React/Next.js version at [http://localhost:3000](http://localhost:3000). The editable standalone HTML version is at [http://localhost:3000/codesta-html/index.html](http://localhost:3000/codesta-html/index.html).

## Contact Form Email

The contact form sends messages to `codesta.uemj@uem.edu.in` through Nodemailer. Copy `.env.example` to `.env.local` and replace the example values with your SMTP provider's host, port, username, password, and verified sender address. Keep the real credentials in `.env.local` or your deployment's environment settings; never commit them. Restart the development server after changing environment variables.

Edit the standalone version here:

- `public/codesta-html/index.html` for page content
- `public/codesta-html/style.css` for styling
- `public/codesta-html/script.js` for filters, gallery, menu and other interactions

Save your edits, then refresh the standalone page in the browser. The existing React version remains available at the root URL.

Team cards and photo placeholders:

- The React version's team sections and member names are in `src/data/teamData.ts`. Add portraits under `public/team/` and change that member's `image` path to `/team/your-photo.jpg`.
- The standalone version's team profiles are in `public/codesta-html/script.js`. Add portraits under `public/team/` and set that member's `image` to `/team/your-photo.jpg`.
- Both versions show a placeholder until you add a portrait. People listed in more than one team have a card for each role.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
