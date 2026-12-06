# Despliegue de iavirtualsolutions.com (Netlify + DNS en Cloudflare)

Lo que se publica es la carpeta `web/`. Este archivo está en el repositorio, pero no se publica.

## 0. Antes de subir: completa 2 cosas

1. **Clave de Web3Forms (formulario → administracion@)**
   - Entra en https://web3forms.com, escribe `administracion@iavirtualsolutions.com` y pulsa *Create Access Key*.
   - Te llega la clave por email (a Zoho). Ábrela.
   - En `web/index.html`, busca `TU_ACCESS_KEY_DE_WEB3FORMS` y sustitúyela por tu clave.
   - Es una clave pública: puede estar en el HTML sin problema.
   - Si el email no aparece en la bandeja de entrada, revisa spam en Zoho.

2. **WhatsApp y agenda de Google**: al principio de `web/assets/main.js` hay un bloque `CONFIG`:
   ```js
   whatsapp: '34612345678',   // tu número, con 34 delante, sin + ni espacios
   googleCalendar: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ...?gv=true'
   ```
   **Cómo sacar la dirección de la agenda de Google:**
   1. Entra en Google Calendar (ordenador) → **Crear** → **Programación de citas**.
   2. Pon título («Asesoría gratuita · 30 min»), duración 30 min, tus horarios disponibles y,
      en *Ubicación*, **Videoconferencia de Google Meet**. Guarda.
   3. Abre la programación → **Compartir** → **Insertar en sitio web** → **Copiar**.
   4. Del código copiado, coge solo lo que hay entre las comillas de `src="..."` y pégalo en `googleCalendar`.

   Si `whatsapp` está vacío, los botones de WhatsApp llevan al formulario.
   Si `googleCalendar` está vacío, el bloque de la agenda invita a usar el formulario.

3. **Datos legales**: busca `[` en `aviso-legal.html`, `privacidad.html` e `index.html`
   (recuadros amarillos `[TITULAR]`, `[NIF/CIF]`, `[DIRECCIÓN...]`, `[HERRAMIENTA DE RESERVAS]`) y rellénalos.
   Cuando estén puestos, puedes quitar la clase `todo` de esos `<span>`.

> Si cambias la línea `<script>document.documentElement.className='js'</script>` de `index.html`,
> hay que actualizar su hash en `_headers` (o las animaciones no se activarán). No la toques.

## 1. Publicación (Netlify conectado a GitHub)

- Proyecto de Netlify: `iavirtualsolutions` → https://iavirtualsolutions.netlify.app
- Repositorio: `ricarmalush/iavirtualsolutions-web` (privado). La app de Netlify en GitHub
  solo tiene acceso a este repositorio.
- Cada `git push` a `main` se publica solo. La configuración está en `netlify.toml`
  (sin comando de compilación, se publica solo la carpeta `web`).

> Se usa Netlify y no Cloudflare Pages porque, durante los partidos de LaLiga, en España se bloquean
> IP compartidas de Cloudflare y la web dejaba de cargar.

## 2. Dominio y DNS (en Cloudflare, sin tocar el correo)

El dominio sigue registrado en Cloudflare y su DNS también. Solo hay **2 registros de la web**,
los dos en **Solo DNS** (nube gris; con la naranja el tráfico volvería a pasar por Cloudflare):

| Nombre | Tipo  | Destino                          |
|--------|-------|----------------------------------|
| `@`    | CNAME | `apex-loadbalancer.netlify.com`  |
| `www`  | CNAME | `iavirtualsolutions.netlify.app` |

En Netlify (**Domain management**), `iavirtualsolutions.com` es el dominio principal y `www`
redirige a él con un 301 (no hace falta ninguna regla en Cloudflare). El certificado HTTPS
(Let's Encrypt) lo emite y renueva Netlify.

**No toques** los registros **MX** ni **TXT** (SPF `v=spf1 include:zohomail.eu ~all`, verificación
de Zoho, DKIM `zoho._domainkey`, DMARC `_dmarc`). Solo puede haber un SPF.

## 3. Pruebas finales

- [ ] `https://iavirtualsolutions.com` y `https://www.iavirtualsolutions.com` cargan (la segunda redirige).
- [ ] Envía el formulario de prueba → llega a administracion@ en Zoho (revisa spam la primera vez).
- [ ] Pulsar «Responder» en ese email responde al cliente (el formulario envía su email como *reply-to*).
- [ ] Envía un email a administracion@ y a soporte@ desde Gmail → siguen llegando (el correo no se ha tocado).
- [ ] La web se ve bien en el móvil.

## Qué hacer con el resto del prompt de Base44

- **Panel /Admin con base de datos de leads**: no hace falta en una web estática gratis. Cada lead
  te llega por email con nombre, empresa, teléfono, mensaje y UTMs. Si más adelante quieres una tabla
  con estados, se pueden usar Netlify Functions con una base de datos, o enviar los leads a un CRM.
- **Google Tag Manager / Meta Pixel**: no están incluidos a propósito. En España necesitan un banner de cookies
  con consentimiento previo (no se pueden cargar antes de que el usuario acepte). Cuando vayas a lanzar
  anuncios, se añade el banner + GTM y se actualiza la política de cookies.
- **Tus imágenes**: el logo (fondo eliminado, `assets/img/logo.png` y `logo-completo.png`), el agente IA al teléfono,
  el equipo y la mascota verde están recortados de las imágenes que enviaste, sin los textos del cartel.
- **Fotos de sectores**: de Unsplash (licencia gratuita, uso comercial permitido), alojadas en `web/assets/img/` en WebP
  a 480 y 800 px (~15–55 KB cada una), con carga diferida. El crédito a los autores está en el pie de página
  (no es obligatorio, pero es buena práctica). Para cambiar una foto, sustituye los dos archivos con el mismo nombre.
