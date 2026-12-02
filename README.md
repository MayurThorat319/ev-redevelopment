# EV Homes Re-development

One Vite application with separate HTML entry points to preserve each project’s styles and page behavior.

- `/` — EV Homes home
- `/akashganga/` — Akashganga page, including original images and both PDFs
- Kohinoor and Nakshatra keep their existing external links until their source projects are integrated.

Run `npm install` then `npm run dev`. Use `npm run build` and `npm run preview` for production verification. Deploy the root project to Vercel with output directory `dist`. No separate Akashganga deployment required.

To add another project, create a sibling folder with its own index.html and src, place its public files under public/<project>/, update its asset paths, register the HTML entry in vite.config.ts and TypeScript include in tsconfig.app.json, add its Vercel rewrite, and change the corresponding home card URL.
