# YouTube Homepage Clone

A front-end clone of the YouTube homepage built as part of the **FakeTube Inc.** assignment. The project recreates the core YouTube layout — top navigation bar, sidebar, search, and a recommended video grid — with custom features and responsive design.

## Live Demo

- **Netlify:** [YOUR_NETLIFY_LINK_HERE](YOUR_NETLIFY_LINK_HERE)
- **Loom Walkthrough:** [YOUR_LOOM_LINK_HERE](YOUR_LOOM_LINK_HERE)

---

## Features

### Base Clone
- Top navigation bar with menu icon, YouTube logo, search bar, and action icons
- Left sidebar with Home, Trending, Subscriptions, Library, History, and more
- Recommended video grid with thumbnails, duration badges, channel info, and view counts
- Material Icons for a YouTube-like look and feel

### Custom Feature (Built Manually — No Cursor)
- **Dark Mode Toggle**
  - Switch between light and dark themes using a button in the navbar
  - Theme preference saved in `localStorage` (persists after page refresh)
  - CSS variables (`--color-bg`, `--color-text`, etc.) control colors
  - YouTube logo automatically switches between light and dark versions

### Custom Features (Built With Cursor)
- **Responsive Design**
  - Desktop: 4-column video grid
  - Tablet: 3-column grid
  - Mobile: single-column layout with adjusted search bar and hidden icons
- **Mobile Sidebar Menu**
  - Sidebar hidden on small screens by default
  - Hamburger menu opens/closes sidebar with slide animation
  - Dark overlay closes sidebar when tapped
- **UI Polish**
  - Video thumbnail hover effect
  - Fixed HTML structure in video cards
  - Duration badges, rounded thumbnails, improved spacing

---

## Tech Stack

- **HTML5** — page structure
- **CSS3** — layout, styling, CSS variables, media queries
- **JavaScript (Vanilla)** — dark mode toggle, mobile sidebar, localStorage
- **Google Material Icons** — icon set
- **Google Fonts (Roboto)** — typography

---

## Project Structure
