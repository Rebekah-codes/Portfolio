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
- Google Fonts: DM Sans and JetBrains Mono

No build step or package installation is required.

## Run locally

1. Clone the repository:

   ```sh
   git clone https://github.com/Rebekah-codes/Portfolio.git
   ```

2. Open the project folder.
3. Open `public/index.html` in a browser, or use a local static-file server with `public/` as its document root.

## Deploy to Heroku

The portfolio is a static HTML, CSS, and JavaScript site. The Heroku Front-End Web Cloud Native Buildpack serves the files in `public/`; there is no application server or build step to maintain. The root-level `project.toml` configures this buildpack and the site's document root.

1. In the [Heroku Dashboard](https://dashboard.heroku.com/), create a new app.
2. Open the app's **Deploy** tab, choose **GitHub** as the deployment method, and connect the `Rebekah-codes/Portfolio` repository.
3. Choose the `main` branch. Enable automatic deploys if you want future pushes to GitHub to publish automatically.
4. Trigger a manual deploy of `main` to publish the current version.
5. After the build succeeds, open the app to get its `*.herokuapp.com` address and check the Home, Work, Gallery, About, and Contact pages.

Heroku runs this static web server in a dyno. Review the app's selected plan and billing details in your Heroku account before deploying. For Heroku's latest instructions, see [Deploying Front-End Web Apps](https://devcenter.heroku.com/articles/deploying-front-end-web) and [GitHub Integration](https://devcenter.heroku.com/articles/github-integration).

## Project structure

```text
.
├── project.toml     # Heroku static-site buildpack and document-root configuration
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
