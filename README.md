# Ziyan Akrami — Personal Portfolio

A minimal, responsive personal portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Replacing Your Resume PDF

1. Place your resume PDF in `public/resume/Ziyan_Akrami_AI_Trainer_Enhanced.pdf`.
2. The **Download Resume** buttons automatically verify the file exists before downloading it.
3. To use a different filename, update `resume.path`, `resume.fileName`, and `resume.repoLocation` inside `src/data/portfolio.ts`.

## Adding Projects, Social Links & Profile Photo

All editable content lives in `src/data/portfolio.ts`:

- **Projects**: Add items to the `projects` array (`name`, `description`, `techStack`, `status`, optional `screenshot`, `githubUrl`, `liveUrl`, `year`). When empty, the page displays a tasteful **Projects in progress** state alongside clearly separated planned learning ideas.
- **Social Links**: Add full URLs to `socialLinks.github` and `socialLinks.linkedin`. Empty values stay hidden automatically.
- **Profile Photo (optional)**: Place your image inside `public/images/` and set `personal.profilePhoto` to `"/images/your-photo.jpg"`. Leaving it empty displays the abstract geometric network artwork.
- **Experience & Education Details**: Fill in optional fields (`organization`, `period`, `location`, `highlights`) whenever you are ready.

## Deploying to Vercel or Netlify

### Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Vite** (`npm run build`, output directory `dist`).
4. Click **Deploy**.

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git in Netlify.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy site**.
