# Aura Solutions

Sitio multi-página de Aura Solutions, construido con React + Vite + React Router.

## Estructura de páginas

- `/` — Inicio
- `/servicios` — Los 15 servicios agrupados en Desarrollo, Posicionamiento y Marketing
- `/casos-de-exito` — Casos de ejemplo ilustrativos
- `/nosotros` — Quiénes somos, Misión, Visión, Por qué elegirnos y Proceso
- `/blog` — Listado de artículos
- `/blog/:id` — Artículo individual
- `/faq` — Preguntas frecuentes
- `/contacto` — CTA y formulario de contacto

## Cómo correrlo en tu computadora

1. Instalar [Node.js](https://nodejs.org) (versión 18 o más reciente) si no lo tenés.
2. Abrir esta carpeta en la terminal.
3. Instalar dependencias:
   ```
   npm install
   ```
4. Correr en modo desarrollo (para ver cambios en vivo):
   ```
   npm run dev
   ```
   Esto abre el sitio en `http://localhost:5173`.

## Cómo subirlo a producción (mismo flujo que Finanzas al Día)

1. Crear un repositorio nuevo en GitHub (por ejemplo `aura-solutions-web`).
2. Desde esta carpeta:
   ```
   git init
   git add .
   git commit -m "Primer commit de Aura Solutions"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/aura-solutions-web.git
   git push -u origin main
   ```
3. En [Vercel](https://vercel.com), importar el repositorio recién creado.
4. Vercel detecta automáticamente que es un proyecto Vite. No hace falta cambiar nada — el archivo `vercel.json` ya está configurado para que las rutas (`/servicios`, `/blog`, etc.) funcionen correctamente al recargar la página.
5. Deploy. Cada vez que hagas `git push`, Vercel actualiza el sitio automáticamente.

## Dónde editar contenido

- **Servicios, artículos del blog y preguntas frecuentes**: todo vive en `src/data.js`. Editar ahí actualiza automáticamente las páginas correspondientes.
- **Número de WhatsApp**: aparece en varios archivos (`Nav.jsx`, `Footer.jsx`, `WhatsAppFloat.jsx`, `Home.jsx`, `Contacto.jsx`, `ServiceSheet.jsx`, `BlogPost.jsx`). Buscar `50688523243` y reemplazar en todos los lugares si cambia.
- **Correo de contacto**: actualmente `hola@aurasolutions.cr` (placeholder). Aparece en `Footer.jsx` y `Contacto.jsx`.
- **Imágenes**: están en `src/assets/images/`. Para reemplazar una, sobrescribir el archivo con el mismo nombre, o cambiar el import en la página correspondiente.
