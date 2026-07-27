# Página de petición de pololeo — versión 3 corregida

Se corrigió el GIF de Seraphine.

## Qué ocurrió

El archivo anterior tenía extensión `.gif`, pero internamente era una imagen PNG estática.
Esta versión utiliza el GIF animado real descargado desde el enlace de Giphy.

## Archivo correcto

- `assets/seraphine-teaser-animado.gif`

Además, el HTML incluye `?v=2` para evitar que el navegador reutilice la imagen anterior desde la caché.

## Cómo probarla

1. Descomprime todo el ZIP.
2. Abre `index.html`.
3. Avanza hasta aceptar la petición.
4. Antes de T1 Seraphine aparecerá el GIF animado.

## GitHub Pages

Reemplaza todos los archivos anteriores del repositorio por los de esta carpeta,
incluyendo la carpeta completa `assets`.
