# Aion Store - Futuristic E-Commerce Demo

A full-scale, futuristic "hot and beautiful" e-commerce demonstration platform built completely without heavy frameworks. Features a multi-page architecture, session state, advanced styling, and dynamically injected mock data mimicking an Amazon-scale application.

## Features Included 🚀
- **1000+ Procedurally Generated Products:** Dynamic sci-fi product catalog.
- **Glassmorphic Aesthetic:** Deep space dark mode with neon cyan and pink glowing accents. 
- **Persisted State:** Cart items and User Authorization is saved entirely local to the browser.
- **Dedicated Pages:** Login, Register, Cart logic, and simulated Amazon-like dual Checkout process.
- **Full Interactivity:** Instant "Buy Now" flow, real-time client-side search filtering, and paginated dynamic loading.

## Technologies Used
- HTML5 Semantic Tags
- CSS3 (CSS Grids, Flexbox, Keyframe Animations, Glassmorphism)
- Vanilla JavaScript (DOM Manipulation, LocalStorage API)

## How to Run locally

### Method 1: Python HTTP Server
If you have Python installed, simply run a web server in the directory:
```bash
python3 -m http.server 8000
```
Then navigate to `http://localhost:8000`

### Method 2: Docker 🐳
A `Dockerfile` is included to easily containerize and deploy this frontend.

1. **Build the image**
```bash
docker build -t aion-store-demo .
```
2. **Run the container**
```bash
docker run -d -p 8080:80 --name aion-demo aion-store-demo
```
3. Open your browser and navigate to `http://localhost:8080`!

## License 
Open source demo. Use the code to build out your future projects.
