# konupka.dev

Personal portfolio website built with Astro, showcasing my work as a frontend developer.

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build) - Modern static site builder
- **Deployment**: [Netlify](https://www.netlify.com/)
- **Language**: TypeScript
- **Styling**: CSS

## ✨ Features

- Responsive design
- Dark/Light theme support
- Portfolio showcase
- Blog section
- Optimized performance with Astro
- SEO-friendly with sitemap generation


## 🚀 Getting Started

### Prerequisites

- Node.js (v22.23.4 or higher)
- npm

### Installation

1. Clone the repository:
```sh
git clone https://github.com/Ferrzo/konupka-dev.git
cd konupka-dev
```

2. Install dependencies:
```sh
npm install
```

3. Start the development server:
```sh
npm run dev
```

The site will be available at `http://localhost:4321`

For isolated browser checks, install Playwright's Chromium once with `npx playwright install chromium`, then run `npm run test:e2e`. Playwright starts a local server if one is not already running and uses a separate headless browser profile.

## 🧞 Commands

All commands are run from the root of the project:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run test:build`      | Check generated pages and sitemap after a build  |
| `npm run test:site`       | Check the homepage on a running local server     |
| `npm run test:e2e`        | Run isolated Playwright browser checks           |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |

## 📝 License

This project is personal portfolio website. All rights reserved.

## � Contact

Feel free to reach out if you have any questions or suggestions!

---

Built with ❤️ using [Astro](https://astro.build)
