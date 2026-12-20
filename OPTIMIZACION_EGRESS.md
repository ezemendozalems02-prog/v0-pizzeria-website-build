# Optimización de rendimiento y Supabase Egress

## Cómo funciona ahora

```
Visitante → página estática (caché de Next/Vercel)          → 0 lecturas a Supabase
Admin guarda → escribe 1 fila → updateTag(tabla afectada)   → se regenera 1 vez para todos
```

- `lib/site-data.ts`: única puerta de lectura de los datos públicos. Solo servidor, columnas explícitas, un tag por tabla.
- `lib/cache-tags.ts`: tags `products`, `categories`, `content`, `config`, `banners`.
- `components/site-data-refresher.tsx`: al volver a una pestaña (más de 5 min) o abrir el carrito (más de 1 min) vuelve a pedir la página a la caché de Next, no a Supabase.
- `lib/images.ts` y `next.config.mjs`: WebP y tamaño justo para archivos locales, Vercel Blob y Supabase Storage. Cualquier otro dominio se sirve sin optimizar.

## Reglas para no volver a tener el problema

1. Nada de `supabase.from(...)` en componentes del sitio público: usar `lib/site-data.ts`.
2. Nada de `select('*')`.
3. Toda escritura nueva sobre una tabla pública llama a `updateTag` con su tag.
4. Después de guardar, actualizar el registro en memoria; no recargar la lista.
5. Realtime solo en pantallas del panel que lo necesiten, nunca en el layout raíz.

## Plazos

- Cambios desde el panel: se publican al instante.
- Cambios hechos a mano en el dashboard de Supabase: hasta 15 minutos (`REVALIDATE_SECONDS`).
- Si Supabase se cae, el sitio sigue mostrando la última versión buena. Si falla durante un deploy, el build se cancela y queda online el deployment anterior: nunca se publican datos por defecto.

## Medición

Build de producción, Chrome y un Supabase simulado que registra cada respuesta. 5 visitantes nuevos, 5 páginas cada uno, 30 productos, 15 de ellos con foto de 208 KB en Supabase Storage.

| | Antes | Después |
|---|---|---|
| Lecturas a la base | 35 (65 KB) | 0 |
| Conexiones Realtime | 5 (4 canales cada una) | 0 |
| Descargas de Storage | 75 (15,3 MB) | 15 (3,1 MB), una por imagen y tamaño generado |
| Imágenes por visitante | 4,0 a 4,4 MB | 1,2 MB |
| JavaScript por visitante | 263 KB | 196 KB |

"Antes", Storage crece con cada visitante; "después", las 15 descargas no se repiten mientras dure la caché de imágenes (31 días). Los valores reales dependen de cuántas fotos sigan en Supabase Storage.

## Consultas para revisar en Supabase (SQL Editor)

```sql
-- Fotos que siguen en Supabase Storage o guardadas como base64 dentro de la tabla
select case when image like 'data:%' then 'base64 en la DB'
            when image like '%/storage/v1/%' then 'Supabase Storage'
            else 'otro' end as origen,
       count(*), pg_size_pretty(sum(length(image))::bigint) as peso_en_tabla
from products group by 1;

-- Políticas vigentes
select tablename, policyname, cmd, qual from pg_policies
where tablename in ('survey_responses', 'survey_panel_users');
```
