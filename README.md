<div align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer-Motion-0055FF?style=for-the-badge&logo=framer" alt="Framer Motion" />
</div>

<br />

<div align="center">
  <h1 align="center">VeloceCart Headless Engine</h1>
  <p align="center">
    <strong>A high-performance, professional-grade Headless E-Commerce system featuring Incremental Static Regeneration (ISR) and a Dynamic Layout Engine. Built as a showcase of modern full-stack web capabilities.</strong>
  </p>
</div>

<hr />

## 🌟 Project Overview

**VeloceCart** was engineered to solve the rigidity of traditional, monolithic online stores. By decoupling the frontend presentation layer from the backend business logic and utilizing **Next.js (App Router)**, this platform achieves sub-second load times and is designed to target a perfect 100/100 Lighthouse score. 

The aesthetic leverages a modern **"Bento Box" visual hierarchy** alongside premium glassmorphism, animated scrolling physics (Framer Motion), and dynamic Shadcn UI configurations.

---

## ⚡ Core Technical Features

### 1. Incremental Static Regeneration (ISR) 
To keep dynamic data (like inventory and pricing) extremely fast while maintaining SEO rankings, VeloceCart implements **On-Demand Revalidation**.
- Cached product pages are instantly purged and rebuilt server-side in milliseconds on specific cache tag mutation rather than requiring a full site reconstruction.

### 2. Next-Gen Front-End UI
- **Bento Box Design**: Tight, logical grids with smooth gradient overlays and glass surfaces.
- **Micro-interactions**: Scroll-linked staggered reveals and physics-based animations via `framer-motion`.
- **Premium Typography**: Globally integrated Google Outfit font for maximum legibility.

### 3. Decoupled Content Management (CMS)
- Fully dynamic layout configuration via JSON object representation (`store.json`).
- Architecture built to seamlessly integrate with enterprise headless backends like MedusaJS or Shopify Storefront API.
- Integrated **Mock Stripe Checkout** simulation handling asynchronous "Payment Intent" processing streams.

---

## 🏗️ System Architecture

- **Frontend & Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS V4 + Framer Motion
- **Database/Data Layer:** Mock Serverless Data Interface (via JSON payloads mapped to `unstable_cache`)
- **Job Queues & Sync:** Math-based global synchronization mechanics for asynchronous hooks.

---

## 🚀 Getting Started

To run VeloceCart on your local machine:

### Prerequisites
- Node.js (LTS version)
- npm or yarn

### Installation

1. **Clone the repository** (if hosted) or download the specific zip structure:
   ```bash
   git clone https://github.com/YourUsername/velocecart-engine.git
   cd velocecart-engine
   ```

2. **Install all underlying node dependencies:**
   ```bash
   npm install
   ```

3. **Fire up the Next.js development server:**
   ```bash
   npm run dev
   ```

4. **Experience the platform:**
   Open your browser and navigate to exactly [http://localhost:3000](http://localhost:3000).

---

## 👨‍💻 Purpose
This project is submitted and engineered to demonstrate mastery of modern component-driven engineering, advanced dynamic caching strategies, and business-focused aesthetic refinement.
