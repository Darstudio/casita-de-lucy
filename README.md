# La Casita de Lucy 💜

Un juego para el celular: una casa de muñecas con un **vestidor** lleno de ropa y accesorios, un **teatro** donde Lucy actúa con un compañero de escena grabando su voz, un **Rincón de Cuentos** con historias de varios finales y un juego de **Memoria** en la sala (con Yoda, el gato).

- No usa librerías, nube ni cuentas: es HTML, CSS y JavaScript puros, con dibujos en SVG.
- Todo se guarda **solo en el celular**: los looks y guiones en `localStorage` y las grabaciones en `IndexedDB`.
- Se puede instalar en la pantalla de inicio y funciona sin internet (PWA).

## Probarlo en el computador

Los módulos de JavaScript necesitan un servidor; abrir el archivo con doble clic no funciona.

```bash
cd "10 Lucy's House"
python3 -m http.server 8000
```

Abre http://localhost:8000. En Chrome, usa DevTools → modo dispositivo para verlo como en un celular.

Atajos para probar: `#house`, `#wardrobe`, `#theater`, `#stories` y `#memory` al final de la URL saltan la pantalla de inicio.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `casita-de-lucy`).
2. Sube todos los archivos de esta carpeta a la rama `main`:
   ```bash
   git init && git add . && git commit -m "La Casita de Lucy"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/casita-de-lucy.git
   git push -u origin main
   ```
3. En el repositorio, entra a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En uno o dos minutos queda en `https://TU-USUARIO.github.io/casita-de-lucy/`.
5. En el celular, abre ese enlace y usa **Compartir → Agregar a pantalla de inicio** (iPhone) o **⋮ → Instalar app** (Android).

GitHub Pages usa HTTPS, que es lo que exige el navegador para usar el micrófono.

> Al publicar una nueva versión, cambia `CACHE` en `sw.js` (por ejemplo `casita-lucy-v2`) para que los celulares descarguen los archivos nuevos.

## Estructura

| Archivo | Qué hace |
|---|---|
| `js/house.js` | Casa de muñecas, caminata de Lucy y zoom a los cuartos |
| `js/lucy.js` | Dibujo de Lucy por capas y sus 5 expresiones (`BASE` tiene los colores de piel, pelo y ojos) |
| `js/items.js` | Catálogo de vestuarios y accesorios: aquí se agregan prendas nuevas |
| `js/wardrobe.js` | Vestidor: categorías, colores y looks guardados |
| `js/theater.js` | Teatro: guiones, escenarios, ensayo con grabación y función |
| `js/scripts.js` | Guiones prediseñados (Lucy + compañero de escena) y tips de actuación |
| `js/partners.js` | Compañeros de escena: pájaro, mapache, extraterrestre, cocinero y dragón |
| `js/stories.js` | Cuentos con decisiones y finales (para agregar cuentos nuevos) |
| `js/storyroom.js` | Rincón de Cuentos: biblioteca, páginas y finales descubiertos |
| `js/memory.js` | Juego de Memoria de la sala |
| `js/yoda.js` | Dibujo de Yoda, el gato |
| `js/recorder.js` | Micrófono, reproducción y voz del celular |
| `js/sfx.js` | Efectos de sonido generados con Web Audio |
| `js/storage.js` | Guardado local |

## Próximas ideas

- Más cuentos, guiones y escenarios.
