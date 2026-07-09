# 🌿 Medamidula — Premium Landscape Design & Gardening

Medamidula is a premium web application designed for a luxury landscaping and garden design service. It offers a stunning, interactive, and responsive user experience that showcases horticultural mastery, 3D sandboxing, and bespoke outdoor craftsmanship.

---

## ✨ Features

- **Interactive Landscape Cost Estimator**: A smart, real-time calculator that estimates project costs based on lawn size, design complexity, premium materials (like local limestone or timber), and service type.
- **Dynamic Project Sandboxing Workflow**: A step-by-step interactive walkthrough detailing our 3D design mapping, horticultural surveys, and construction phases.
- **Bespoke Services Grid**: Detailed sections covering hardscaping, softscaping, and maintenance with rich visual descriptions.
- **Curated Visual Portfolio**: A fully responsive filterable gallery of finished luxury gardens and estates.
- **Seamless Lead Capture**: A premium contact form that automatically carries over calculations from the estimator to streamline consultations.
- **Smooth Framer Motion Animations**: Premium micro-interactions, scroll counters, and fluid page transitions.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### 1. Install Dependencies

Clone the repository and install the npm packages:

```bash
npm install
```

### 2. Set Up Environment Variables (Optional)

If you plan to integrate Gemini AI capabilities:
Create a `.env.local` file in the root directory and add:

```env
GEMINI_API_KEY="your_api_key_here"
```

### 3. Run Locally

Start the Vite development server:

```bash
npm run dev
```

The application will run locally at [http://localhost:3000](http://localhost:3000).

### 4. Build for Production

Generate the optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 📁 Directory Structure

```text
├── src/
│   ├── components/       # Premium React components (Hero, Calculator, Navbar, etc.)
│   ├── types.ts          # Core TypeScript interfaces
│   ├── main.tsx          # App entry point
│   ├── index.css         # Tailwind directives and fonts
│   └── App.tsx           # Main application structure
├── index.html            # Main HTML wrapper (configured with 'Medamidula' tab title)
├── package.json          # Dependencies & scripts
└── vite.config.ts        # Vite custom configurations
```
