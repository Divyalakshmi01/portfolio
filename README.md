# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Contact form email

The contact form sends messages through [Resend](https://resend.com/) and also
archives them in the existing Supabase `contact_messages` table.

1. Create a Resend account and verify a sender domain you control. Use the DNS
   records Resend gives you; do not replace the MX records Google Workspace
   uses to receive your mail.
2. Add these server-side environment variables in Vercel, then redeploy:
   - `RESEND_API_KEY`: your Resend API key.
   - `CONTACT_FROM_EMAIL`: an address on the domain you verified with Resend,
     for example `Portfolio <contact@example.com>`.
3. For local testing, put the same variables in your local `.env` file. Never
   commit the API key.

Messages are sent to the contact email configured in `src/content/portfolio.ts`.
Replies go to the visitor's submitted email address.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
