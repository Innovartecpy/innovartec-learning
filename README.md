# Innovartec Learning

Plataforma de capacitación técnica de GRUPO INNOVARTEC E.A.S.

## Desarrollo local

Instalar las dependencias con `npm ci` y arrancar el entorno con `npm run dev`. Vite sirve React y ejecuta el Worker mediante el complemento de Cloudflare. La consola indica la dirección local.

## Arquitectura

React implementa la portada, el catálogo, la consulta del estado y la página de ruta inexistente. Los enlaces permiten abrir rutas directamente y utilizar el historial del navegador. El diseño respeta la preferencia de movimiento reducido. El catálogo muestra el estado vacío hasta la incorporación de cursos publicados.

`src/react-app/components` contiene la navegación y el pie compartidos. Las páginas viven en `src/react-app/pages`. La consulta de estado se realiza desde `src/react-app/services/health.ts`, que valida la respuesta y permite cancelar solicitudes al abandonar la página.

El Worker ejecuta Hono. Wrangler dirige `/api` y `/api/*` al Worker antes de aplicar la navegación SPA. El enrutador `src/worker/routes/v1.ts` registra los módulos de la versión 1. Los recursos estáticos del sitio se generan en `dist/client`.

## API de estado

`GET /api/v1/health` devuelve HTTP 200, JSON y la cabecera `Cache-Control: no-store`. El objeto `data` contiene el nombre de la aplicación, el estado `operational`, la versión `v1` y la hora UTC en formato ISO 8601. Este endpoint comprueba la ejecución del Worker. Las comprobaciones de almacenamiento deben añadirse al incorporar esos servicios.

Las rutas desconocidas de la API responden con HTTP 404 y el código `RESOURCE_NOT_FOUND`. Los errores internos devuelven HTTP 500 con `INTERNAL_SERVER_ERROR`. Cada error incluye `success: false` y un objeto `error` con código y mensaje. El Worker aplica cabeceras de seguridad y registra método, estado HTTP y duración de las solicitudes.

## Validación e integración

Ejecutar `npm run build`, `npm run lint`, `npm run check` y `npm audit`. El comando `check` simula el despliegue con Wrangler. Probar la portada, la navegación directa a `/cursos` y `/estado`, la respuesta JSON de salud y un 404 bajo `/api/v1/`.

Las ramas de funcionalidad se integran por PR en `develop`. Cloudflare genera la vista previa mediante `npx wrangler preview`. La rama `main` corresponde a producción. Los documentos de gestión y seguridad se mantienen en el espacio Innovartec Learning de Confluence.
