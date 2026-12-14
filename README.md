# Ramírez Fugas — sitio inicial

Sitio estático ligero, responsive, en español. No usa frameworks ni requiere proceso de compilación. Los videos se alojarán externamente (Vimeo); no subir archivos de video a este repositorio.

## Archivos
- `index.html`: estructura de la página.
- `styles.css`: diseño visual adaptable.
- `script.js`: menú móvil y enlace de WhatsApp.
- `admin/`: panel Decap CMS (requiere autenticación GitHub OAuth antes de producción).
- `content/`: contenido editable previsto para el CMS.

## Antes de publicar
1. Reemplazar `521XXXXXXXXXX` en `script.js` por el WhatsApp comercial real, con código de país y solo números.
2. Sustituir `TU_USUARIO/ramirez-fugas-web` en `admin/config.yml` por el repositorio GitHub real.
3. Configurar el OAuth Worker y probar el acceso a `/admin/`. No publicar el CMS como funcional hasta completar autenticación.
4. Confirmar textos comerciales, cobertura geográfica, servicios y datos de contacto.
5. Conectar el dominio `ramirezfugas.mx` cuando esté registrado y bajo control del propietario.

## Publicación estática
Cloudflare Pages puede desplegar este repositorio desde GitHub. Para un sitio HTML sin compilación, el directorio de salida es la raíz del repositorio y el comando de build puede quedar vacío. La documentación oficial de Pages explica la conexión Git y los dominios personalizados.

## Nota de contenido
Los textos son un borrador inicial basado en los servicios que se han definido en el proyecto. Revisar y aprobar todas las afirmaciones antes de publicar.
