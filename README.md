# iavirtualsolutions-web

Landing de **VirtuAI Solutions** (https://iavirtualsolutions.com).

- HTML/CSS/JS estático, sin paso de compilación.
- La web publicable está en la carpeta `web/`. Solo esa carpeta se sirve al público.
- Publicación: Cloudflare Pages conectado a este repositorio. Cada `git push` a `main` se publica solo.
  - Build command: *(vacío)*
  - Build output directory: `web`
- Cabeceras de seguridad y CSP: `web/_headers`.
- Configuración editable (WhatsApp, Google Calendar): `web/assets/main.js`, objeto `CONFIG`.
- Guía detallada: `DESPLIEGUE.md`.
