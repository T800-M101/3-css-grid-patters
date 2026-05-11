# 🎨 CSS Grid Mastery - Uninstall Your Layout Library

[![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?logo=vue.js)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)](https://vitejs.dev/)
[![CSS Grid](https://img.shields.io/badge/CSS-Grid-1572B6?logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Three powerful CSS Grid patterns that will make you uninstall your layout library forever.**

A modern, interactive portfolio project demonstrating how CSS Grid can replace traditional frameworks like Bootstrap, eliminating media queries, utility class hell, and complex nested containers.


## ✨ Live Demo

[View Live Demo](#): https://timely-boba-434fe9.netlify.app/

## 📋 Table of Contents

- [About The Project](#about-the-project)
- [CSS Patterns Covered](#css-patterns-covered)
- [Built With](#built-with)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [Key Learnings](#key-learnings)
- [Browser Support](#browser-support)
- [Contributing](#contributing)
- [License](#license)

## 🎯 About The Project

Modern CSS has evolved. Frameworks like Bootstrap taught us responsive design, but they also taught us bad habits - hundreds of utility classes, nested containers, and media query breakpoints that break with every design change.

This project demonstrates **three elegant CSS Grid patterns** that solve common layout problems with 1-3 lines of code:

- ✅ **No media queries** for responsiveness
- ✅ **No utility classes** (no `.col-xs-12 .col-md-4`)
- ✅ **No nested containers** (no `.container > .wrapper > .section`)
- ✅ **Self-documenting** layout code

## 🧩 CSS Patterns Covered

### 1. 🌀 The RAM Pattern (Responsive Without Media Queries)

**Problem:** Create responsive card grids (1 column mobile → 2 tablet → 3+ desktop)

**Traditional Solution:** 3 separate media queries or Bootstrap's 12-column system

**Grid Solution:** 
```css
.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
```

### 2. 👑 The Holy Grail Pattern (Header, Sidebar, Footer. Never fight with floeats again.)

**Problem:** Build a classic application layout with header, sidebar, main content, and footer that stays at the bottom

**Traditional Solution:** Floats + clearfix hacks + JavaScript for equal heights

**Grid Solution:** 
```css
.dashboard {
  display: grid;
  height: 100vh;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
```

### 3. 🌊  The Full Bleed Pattern (Centered readable text, full-width images & code blocks)

**Problem:** Keep blog text centered and readable while allowing images and code blocks to span full width

**Traditional Solution:** Multiple nested divs with negative margins and viewport width hacks

**Grid Solution:** 
```css
.article {
  display: grid;
  grid-template-columns: 1fr min(65ch, 100%) 1fr;
}

.article > * {
  grid-column: 2;
}

.article > .full-width {
  grid-column: 1 / -1;
}
```


## 🛠️ Built With
Vue 3 - Progressive JavaScript Framework

Vite - Next Generation Frontend Tooling

Vue Router 4 - Official Vue.js routing

CSS Grid - Native browser layout system

## 🚀 Getting Started
Prerequisites
Node.js 20.19+ or 22.12+ (or use the single HTML file version)

npm or yarn or pnpm

## Installation
Option 1: Full Vue + Vite Project (Recommended)

# Clone the repository
git clone https://github.com/yourusername/css-grid-mastery.git
cd css-grid-mastery

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

## Inspiration

The design and ideas for this project were inspired by the following article:

- [3 CSS Grid Layouts That Replace Your Entire Component Library](https://javascript.plainenglish.io/3-css-grid-layouts-that-replace-your-entire-component-library-c494e442b47f)

Special thanks to the author for the inspiration.