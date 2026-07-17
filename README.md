# MORDAZ — Sitio web

Sitio estático (HTML + CSS + JS) para la sanduchería MORDAZ, Quito.

## Archivos
- `index.html` — estructura y contenido (menú, panes, nosotros, visítanos)
- `styles.css` — estilos (paleta blanco/negro + Champagne Beige #F2E5C6 y Sand Gold #F2D9A0)
- `script.js` — pestañas del menú, menú móvil y animaciones de scroll

## Ver en tu computadora
Abre `index.html` con doble clic, o corre un servidor local:
```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Opción A — Netlify (la más fácil, gratis)
1. Entra a https://app.netlify.com y crea una cuenta.
2. Ve a "Sites" → arrastra y suelta la carpeta `mordaz` completa en la zona "Drag and drop your site".
3. En segundos tendrás una URL tipo `https://algo-aleatorio.netlify.app`.
4. En Site settings → Domain management puedes cambiar el subdominio (ej. `mordaz.netlify.app`) o conectar un dominio propio como `mordaz.ec`.

## Opción B — GitHub Pages (gratis)
1. Crea una cuenta en https://github.com y un repositorio nuevo llamado `mordaz`.
2. Sube los 3 archivos (botón "Add file" → "Upload files") o con git:
   ```bash
   git init
   git add .
   git commit -m "Sitio MORDAZ"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/mordaz.git
   git push -u origin main
   ```
3. En el repositorio: Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / carpeta `/ (root)` → Save.
4. En 1–2 minutos el sitio queda en `https://TU-USUARIO.github.io/mordaz/`.

## Opción C — Vercel (gratis)
1. Cuenta en https://vercel.com (puedes entrar con GitHub).
2. "Add New… → Project" → importa el repositorio, o instala el CLI:
   ```bash
   npm i -g vercel
   cd mordaz
   vercel
   ```
3. Obtienes una URL `https://mordaz.vercel.app` y puedes conectar dominio propio.

## Dominio propio (opcional)
1. Compra el dominio (Namecheap, GoDaddy, o NIC.ec para dominios .ec).
2. En Netlify/Vercel/GitHub Pages agrega el dominio en la sección de dominios.
3. En tu proveedor de dominio, apunta los DNS según las instrucciones que te dé la plataforma (registro A o CNAME).
4. El certificado HTTPS se genera automáticamente.

## Personaliza antes de publicar
- Dirección real en la sección "Visítanos" (`index.html`, busca `[Tu dirección aquí]`).
- Número de WhatsApp: reemplaza `593000000000` en el enlace `wa.me`.
- Enlace de Instagram.
- Horarios reales.
# Mordaz
