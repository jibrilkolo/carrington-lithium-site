```
Project Structure:
/
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
  /public
    robots.txt
    sitemap.xml
  /src
    main.jsx
    App.jsx
    CarringtonLithiumSite.jsx
```

---------------------------------------------
index.html
---------------------------------------------
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Carrington Nigeria — Lithium Beneficiation Project</title>
    <link rel="icon" type="image/png" href="/favicon.png" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

---------------------------------------------
package.json
---------------------------------------------
{
  "name": "carrington-lithium-site",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-helmet": "^6.1.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}

---------------------------------------------
postcss.config.js
---------------------------------------------
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

---------------------------------------------
tailwind.config.js
---------------------------------------------
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

---------------------------------------------
vite.config.js
---------------------------------------------
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});

---------------------------------------------
public/robots.txt
---------------------------------------------
User-agent: *
Allow: /
Sitemap: https://YOURDOMAIN.com/sitemap.xml

---------------------------------------------
public/sitemap.xml
---------------------------------------------
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://YOURDOMAIN.com/</loc>
  </url>
</urlset>

---------------------------------------------
src/main.jsx
---------------------------------------------
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

---------------------------------------------
src/App.jsx
---------------------------------------------
import CarringtonLithiumSite from './CarringtonLithiumSite.jsx';

export default function App() {
  return <CarringtonLithiumSite />;
}

---------------------------------------------
src/index.css
---------------------------------------------
@tailwind base;
@tailwind components;
@tailwind utilities;

---------------------------------------------
src/CarringtonLithiumSite.jsx
---------------------------------------------
// (PASTE THE ENTIRE COMPONENT YOU PREVIOUSLY CREATED HERE WITHOUT CHANGES)
