# iavirtualsolutions-web

Landing de **VirtuAI Solutions** (https://iavirtualsolutions.com).

- HTML/CSS/JS estático, sin paso de compilación.
- La web publicable está en la carpeta `web/`. Solo esa carpeta se sirve al público.
- Publicación: Netlify conectado a este repositorio. Cada `git push` a `main` se publica solo.
  - Configuración en `netlify.toml`: sin comando de compilación, carpeta publicada `web`.
  - Dirección de Netlify: https://iavirtualsolutions.netlify.app
- Dominio y DNS: registrados en Cloudflare. Los registros de la web (`@` y `www`) están en
  "Solo DNS" (nube gris) apuntando a Netlify; `www` redirige al dominio sin `www`.
  El correo (Zoho: MX, SPF, DKIM, DMARC) no depende de la web: no tocar esos registros.
- Cabeceras de seguridad y CSP: `web/_headers`.
- Configuración editable (WhatsApp, Google Calendar): `web/assets/main.js`, objeto `CONFIG`.
- Guía detallada: `DESPLIEGUE.md`.
