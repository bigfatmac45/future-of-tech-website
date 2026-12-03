# Future of Technology: a Bootstrap website

A three-page responsive website about emerging technology in space and on the road, built with HTML, CSS, JavaScript and Bootstrap 5.

**Live site:** https://bigfatmac45.github.io/REPO-NAME/

<!-- After deploying, add a screenshot: ![Home page](images/screenshot.png) -->

## Pages

| Page | What it shows |
|---|---|
| **Home** (`index.html`) | Hero banner, plus two topic cards with hover effects and animated "Learn more" buttons linking to each topic |
| **Information** (`information.html`) | Four topics (satellite communication, the Artemis missions, software-defined vehicles, AI in vehicles), with a sidebar that uses Bootstrap Scrollspy to highlight the section you're reading |
| **Feedback** (`form.html`) | Feedback form with custom JavaScript validation |

## Features

- Responsive layout: collapsing navbar, and image/text sections that stack on phones
- Bootstrap components: navbar, cards, Scrollspy, modal, form controls
- Form validation in plain JavaScript:
  - checks every field on submit and shows all errors at once
  - email format check, minimum lengths, required radio, checkbox and dropdown
  - errors clear as soon as the user starts fixing a field
  - live value display for the rating slider
- A confirmation modal before leaving the site for YouTube

The form is front-end only: it validates input and shows a confirmation, but doesn't send data anywhere.

## Structure

```
├── index.html
├── information.html
├── form.html
├── css/
│   ├── style.css         shared styles
│   ├── index.css
│   ├── information.css
│   └── form.css
├── js/
│   └── form.js
└── images/
```

## Image credits

- Home hero: photo by Athena on [Pexels](https://www.pexels.com/photo/black-and-gray-motherboard-2582937/)
- Information hero: photo by Pixabay on [Pexels](https://www.pexels.com/photo/high-angle-view-of-a-man-256381/)
- Artemis II mission map: NASA

## Context

Built for Front-End Web Development (ST0501) in Year 1 of the Diploma in Applied AI & Analytics at Singapore Polytechnic, then restructured for GitHub Pages.
