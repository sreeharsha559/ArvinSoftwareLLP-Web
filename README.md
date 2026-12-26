# Arvin Software LLP Website

A multi-page website for Arvin Software LLP built with HTML, CSS, JavaScript, and Tailwind CSS. The project uses a component-based architecture with shared navbar and footer components.

## Project Structure

```
arvin-website/
│
├── index.html              # Homepage with hero section
├── about.html              # About us page (placeholder)
├── work.html               # Our work/portfolio page (placeholder)
├── services.html           # Services page (placeholder)
├── careers.html            # Careers page (placeholder)
├── contact.html            # Contact page (placeholder)
├── privacy-policy.html     # Privacy policy page
├── terms-and-conditions.html # Terms and conditions page
│
├── components/
│   ├── navbar.html         # Shared navigation component
│   └── footer.html         # Shared footer component
│
├── css/
│   └── global.css          # Global styles with Manrope & Inter fonts
│
├── js/
│   └── common.js           # Shared JavaScript for component loading
│
├── assets/
│   ├── images/             # Project images
│   │   ├── team/           # Team member photos
│   │   ├── hero.png
│   │   ├── hero-mobile.jpeg
│   │   ├── project-wow.jpeg
│   │   ├── project-sop.png
│   │   ├── bo1.png
│   │   ├── wf1.png
│   │   ├── dps1.png
│   │   ├── sm1.png
│   │   ├── tc.png
│   │   ├── Naveen.jpeg
│   │   └── akash.jpeg
│   ├── logos/              # Logo files
│   │   ├── Logo1.png
│   │   ├── LOgoF.png
│   │   └── favicon.png
│   └── icons/              # SVG icons
│       ├── collage-team.svg
│       └── collage-workflow.svg
│
└── README.md               # This file
```

## Typography

The website uses the following fonts:

- **Lato**: Headings, navigation links, buttons, statistics, and highlighted titles
- **Aptos**: Body text, paragraphs, descriptions, form labels, and supporting text (with system font fallbacks: Segoe UI, Arial)

Lato is loaded from Google Fonts. Aptos uses system font fallbacks since it may not be installed on every visitor's device.

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom styles with glassmorphism effects
- **JavaScript (Vanilla)**: Component loading and navigation functionality
- **Tailwind CSS (CDN)**: Utility-first CSS framework
- **Font Awesome**: Icon library
- **Material Symbols**: Google's icon library

## Component Architecture

### Shared Components

The project uses JavaScript `fetch()` to load shared components:

1. **Navbar** (`components/navbar.html`): Loaded via `fetch()` and injected into `<div id="navbar-placeholder"></div>`
2. **Footer** (`components/footer.html`): Loaded via `fetch()` and injected into `<div id="footer-placeholder"></div>`

### Using Components in New Pages

To create a new page that uses the shared components:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title - Arvin Software LLP</title>
  <link rel="shortcut icon" type="image/png" href="assets/logos/favicon.png">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <!-- Include Tailwind config -->
  <link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;600;700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
  <link rel="stylesheet" href="css/global.css">
</head>
<body class="min-h-screen bg-transparent text-on-surface font-body antialiased">

  <!-- Navbar Placeholder -->
  <div id="navbar-placeholder"></div>

  <!-- Page Content -->
  <main class="pt-24">
    <section class="max-w-[1140px] mx-auto px-gutter-xl py-section-lg">
      <!-- Your page content here -->
    </section>
  </main>

  <!-- Footer Placeholder -->
  <div id="footer-placeholder"></div>

  <script src="js/common.js"></script>

</body>
</html>
```

## Development

### Running the Website

**Important**: This project uses JavaScript `fetch()` to load components, which requires an HTTP server. Opening files directly via `file://` protocol will not work.

**Using VS Code Live Server:**
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"
3. The website will open at `http://127.0.0.1:5500` (or similar)

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Adding a New Page

1. Create a new HTML file in the root directory (e.g., `new-page.html`)
2. Copy the template from the "Using Components in New Pages" section above
3. Add your page content inside the `<main>` tag
4. Update the navigation links in `components/navbar.html` if needed
5. Update the footer links in `components/footer.html` if needed

### Modifying Global Styles

Edit `css/global.css` to modify:
- Color variables
- Glassmorphism effects
- Button styles
- Card styles
- Animations
- Responsive breakpoints

### Modifying JavaScript

Edit `js/common.js` to:
- Add new shared functionality
- Modify component loading behavior
- Update company constants

## Company Information

Company constants are defined in `js/common.js`:

```javascript
var COMPANY = {
  name: 'Arvin Software LLP',
  llpin: 'ACY-8777',
  gstin: '29ACOFA6499H1ZL',
  phone: '+91 91879 28944',
  phoneLink: 'tel:+919187928944',
  email: 'Arvinsoftwarellp@gmail.com',
  emailLink: 'mailto:Arvinsoftwarellp@gmail.com',
  address: 'NO 246/3, Balaji Service Station, 9th main road, Banasawadi, Bengaluru district, Bengaluru Urban, Karnataka, 560043'
};
```

## Features

- **Responsive Design**: Mobile-first approach with breakpoints
- **Glassmorphism**: Modern glass-like UI effects
- **Component-based Architecture**: Reusable navbar and footer
- **Dynamic Copyright Year**: Automatically updates in footer
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Scroll Effects**: Navbar shadow changes on scroll
- **Animations**: Smooth reveal animations on page load

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2026 Arvin Software LLP. All rights reserved.
