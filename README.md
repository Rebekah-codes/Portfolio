# Rebekah Morris — Creative Portfolio

A personal portfolio for **Rebekah Morris**, bringing together creative work, web development, customer-facing experience, and professional background in one place.

> **Portfolio status:** This site is a work in progress. Project cards, gallery artwork, collaborator examples, and the contact email are placeholders until Rebekah adds her own details and assets.

## Explore the site

| Page | What you’ll find |
| --- | --- |
| [Home](./public/index.html) | Introduction, professional highlights, and visual links to the rest of the portfolio |
| [Work](./public/work.html) | Website and app projects, GitHub profile, open-source work, and collaborations |
| [Gallery](./public/gallery.html) | Filterable visual collection for websites and UI, illustration and design, and process work |
| [About](./public/about.html) | Background, strengths, selected employment experience, education, and training |
| [Contact](./public/contact.html) | Email link, GitHub profile, and links to work and experience |

## About Rebekah

Rebekah is a graphic design graduate with experience in customer care, retail, and volunteering. She is building a portfolio across **graphic design**, **web and UI design**, and **web development**.

Her experience has developed strengths in customer communication, teamwork, conflict resolution, organisation, initiative, and attention to detail.

### Education and training

- **Code Institute** — Certificate of Achievement, 16-week AI-Augmented Full-Stack Developer Skills Bootcamp, awarded October 2025. Modules covered HTML, CSS, Bootstrap, JavaScript, Python, and Django.
- **Blackburn College** — Level 3 Extended Diploma in Graphic Design (2012), alongside qualifications in digital imaging, creative craft, and functional skills.
- **Our Lady and St John’s Catholic Arts College** — 11 GCSEs, including English and Maths; European Computer Driving Licence (ECDL).

## Built with

- HTML
- CSS, including responsive layouts and custom visual components
- Vanilla JavaScript for the mobile navigation and gallery filters
- Node.js built-in HTTP server for Heroku hosting
- Google Fonts: DM Sans and JetBrains Mono

There are no third-party runtime dependencies.

## Run locally

1. Clone the repository:

   ```sh
   git clone https://github.com/Rebekah-codes/Portfolio.git
   ```

2. Open the project folder.
3. Run `npm start` and open `http://localhost:3000`. To use another local port, set the `PORT` environment variable first.

## Deploy to Heroku

The portfolio pages are static HTML, CSS, and JavaScript, served from `public/` by a small Node.js HTTP server. The root-level `package.json` lets Heroku's Node.js buildpack detect the app, and Heroku supplies the port through the `PORT` environment variable.

1. In the [Heroku Dashboard](https://dashboard.heroku.com/), open the app you want to use.
2. Open its **Deploy** tab, choose **GitHub** as the deployment method, and connect the `Rebekah-codes/Portfolio` repository.
3. Choose the `main` branch. Enable automatic deploys if you want future pushes to GitHub to publish automatically.
4. Trigger a manual deploy of `main` to publish the current version.
5. After the build succeeds, open the app's URL and check the Home, Work, Gallery, About, and Contact pages.

Heroku runs the Node.js web server in a dyno. Review the app's selected plan and billing details in your Heroku account before deploying. For Heroku's latest instructions, see [Deploying Node.js Apps](https://devcenter.heroku.com/articles/deploying-nodejs) and [GitHub Integration](https://devcenter.heroku.com/articles/github-integration).

## Project structure

```text
.
├── package.json     # Node.js buildpack detection and start command
├── server.js        # Small static-file web server for Heroku
├── public/
│   ├── index.html   # Home page
│   ├── work.html    # Projects, GitHub, and collaborations
│   ├── gallery.html # Filterable visual gallery
│   ├── about.html   # Profile, experience, and qualifications
│   ├── contact.html # Contact and profile links
│   ├── styles.css   # Shared styles and responsive layouts
│   └── script.js    # Shared mobile menu and gallery filters
└── README.md
```

## Personalising the portfolio

Before sharing the site with employers:

1. Replace example project names, descriptions, technologies, and links in `public/work.html`.
2. Replace the Gallery’s illustrated placeholders with real project screenshots, artwork, and process images. Update their descriptions and alternative text in `public/gallery.html`.
3. Add the preferred contact email in `public/contact.html`.
4. Review the About page and make sure the experience and education details in `public/about.html` are current.
5. Add collaboration details only where the people involved are happy to be credited and linked.

## License

This repository does not currently specify a license.
