# Frontend Mentor - E-commerce product page solution

This is a solution to the E-commerce product page challenge on Frontend Mentor. While the original challenge focused strictly on a single product page, this project was expanded into a multi-view web application with additional pages and interactive states.

## Table of contents

- Overview
- The challenge
- Screenshot
- Links
- My process
- Built with
- What I learned
- Continued development
- AI Collaboration
- Author
- Acknowledgments

## The challenge

### Users should be able to:
- View the optimal layout for the site depending on their device's screen size (mobile-first, tablet, and desktop)
- See hover, active, and focus-visible states for all interactive elements on the page
- Navigate using a keyboard (Escape, ArrowLeft/ArrowRight, Enter/Space) and screen-reader accessible controls
- Open and close a slide-in hamburger navigation menu on mobile and tablet
- Open a lightbox gallery by clicking on the large product image (tablet & desktop)
- Switch the large product image by clicking on the small thumbnail images or carousel arrows
- Add multiple items to the cart, view the cart dropdown, and remove individual items
- Browse additional pages beyond the original single product page:
- Collections (default landing page with All / Men / Women category filters)
- Men and Women catalogs (with matching sneaker lineups)
- Dedicated Product Detail Page (PDP) routed dynamically via URL hash (#product/<id>)
- About page
- Contact page with a validated form

## Screenshot
![Design preview for the E-commerce product page coding challenge](./images/product-page.png)

## Links
- Solution URL: [https://github.com/Sven-27/e-commerce-product-page](https://github.com/Sven-27/e-commerce-product-page)
- Live Site URL: [https://sven-27.github.io/e-commerce-product-page/](https://sven-27.github.io/e-commerce-product-page/)

## My process

### Built with
- Semantic HTML5 markup (<header>, <nav>, <main>, <section>, <article>, <figure>, <aside>)
- CSS custom properties (:root design tokens for colors, typography, spacing, shadows, and z-index layers)
- Flexbox & CSS Grid
- Mobile-first responsive workflow (breakpoints at 768px and 1024px)
- Vanilla JavaScript (hash-based SPA routing, dynamic catalog rendering, multi-item cart state, lightbox modal, and accessible drawer controls)

### What I learned
Working on this expanded version of the challenge helped me deepen my understanding of both front-end structure and troubleshooting:
- Multi-view SPA routing: Managing active views with URL hashes (window.location.hash) and keeping the navigation underline and aria-current="page" state in sync.
- Debugging with help from Gemini: I learned how to systematically trace issues—such as why the site was still opening on the product page instead of the Collections page—by checking both the JavaScript router fallback (handleHashChange()) and hardcoded HTML classes (is-active), as well as inspecting the browser console and URL hash.
- Accessibility & keyboard support: Using aria-expanded, aria-hidden, live regions (aria-live="polite"), skip links, and clear :focus-visible outlines.

```javascript
function handleHashChange() {
  const rawHash = window.location.hash.replace(/^#/, "");
  if (!rawHash) {
    navigateTo("collections", false);
    return;
  }
  // ...handle product/ and other valid routes
}
``` 

### Continued development
In future projects, I want to continue practicing:
- Writing and debugging JavaScript routing and state management independently
- Fine-tuning accessibility patterns like focus trapping inside modals and drawers
- Persisting shopping cart data with localStorage so items stay saved across page reloads

### AI Collaboration
This project was created with the help of Gemini.
- Tools used: Gemini
- ### How I used it:
  - Building the responsive, accessible layout and CSS custom properties from the design screenshots
  - Expanding the original single product page into a full multi-page experience (Collections, Men, Women, dynamic Product Detail Page, About, and Contact)
  - Learning how to debug code step by step—for example, identifying where default routes and active HTML classes live and fixing the initial landing page so the site opens on Collections
- What worked well: Getting clear, targeted explanations that showed exactly which lines of HTML and JavaScript controlled the behavior, making it much easier to understand and fix issues myself.

## Author
Frontend Mentor - @Sven-27

## Acknowledgments
- Frontend Mentor for the original E-commerce product page challenge design and starter files.
- Gemini for assisting with development and helping me learn how to debug HTML, CSS, and JavaScript effectively.