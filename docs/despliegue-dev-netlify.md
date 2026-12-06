# Despliegue de desarrollo

- Las pruebas van a la rama `dev` en `nutre-convergencia-aura`. Verificar que Netlify muestre **Branch Deploy: dev** y que el destino `dev--nutre-convergencia-aura.netlify.app` cargue.
- No publicar producción ni hacer merge a `main` para probar cambios.
- `nutre-dev-convergencia-aura` es el proyecto histórico: preservar la publicación que siga enlazada y no iniciar nuevos builds pagados desde él.
- Antes de redirigir una ruta del portal, probar la pantalla, los recursos y las dependencias de sesión en la nueva rama.
