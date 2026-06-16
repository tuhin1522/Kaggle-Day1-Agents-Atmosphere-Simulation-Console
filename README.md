# 🌌 Atmosphere Simulation Console

A premium, high-fidelity **Procedural Vector Particle Sandbox** built with React, TypeScript, Tailwind CSS v4, and Motion. 

This interactive dashboard allows you to trigger, customize, and analyze beautiful particle physics simulations (snowflakes and balloons) directly in your browser with real-time performance telemetry.

---

## ⚡ Key Features

- **Dual Atmosphere Generators**:
  - ❄️ **Snowflakes**: Medium crystalline descending vectors drifting top-to-bottom.
  - 🎈 **Balloons**: Buoyant spherical helium vectors floating bottom-to-top with shiny 3-dimensional SVG gradients.
- **Dynamic Physics Controls**:
  - **Density Presets**: Adjust the particle stream volume (`Sparse`, `Standard`, or `Rich`).
  - **Wind Drift Intensity**: Alter lateral air current forces (`Static`, `Gentle`, `Moderate`, or `Gale`).
- **Live Diagnostics Monitor**:
  - Track total snowflakes triggered.
  - Track total balloons triggered.
  - View real-time active screen particle count, managed dynamically by an automated RAM garbage collector.
- **Interactive Timer Console**:
  - 5-second precision rendering loops with progress bars and micro-status logs.

---

## 🛠️ Tech Stack

- **Core**: React 19, TypeScript
- **Styling**: Tailwind CSS v4, Lucide React
- **Animations**: Motion
- **Build Tool**: Vite

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)

### Installation & Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env.local` file by copying the example environment file:
   ```bash
   cp .env.example .env.local
   ```
   *Note: Ensure your `GEMINI_API_KEY` is configured in your `.env` or `.env.local` file.*

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to **`http://localhost:3000`** to view the console.

---

## 🐍 Python Sandbox Utility

The repository also contains `demo_bad_code.py`, a simple Python utility script showcasing clean code practices, safe error handling, asynchronous concurrency, and decimal financial operations.

To run the Python script:
```bash
python demo_bad_code.py
```

---

## 📁 Project Structure

- `src/App.tsx`: Main dashboard console, state management, and particle generation logic.
- `src/components/ParticleRenderer.tsx`: Individual vector particle renderer supporting snowfall and helium float physics.
- `src/utils/particleGenerator.ts`: Procedural generation utility for creating particles with random starting coordinates, velocities, and dimensions.
- `src/types.ts`: TypeScript interfaces for particle characteristics and simulation stats.
