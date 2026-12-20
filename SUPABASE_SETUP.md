# TOTORE Pizzería - Panel de Administración con Supabase

## Estado Actual

✅ **Completado:**
- Supabase integrado en el proyecto
- Tablas de base de datos creadas (productos, categorías, banners, contenido, configuración)
- Datos iniciales insertados
- Autenticación Supabase configurada
- Login page actualizada para usar Supabase
- Admin shell actualizado con autenticación real
- Dashboard actualizado para leer de Supabase

⚠️ **Pendiente:**
- Crear usuario admin en Supabase
- Actualizar páginas admin (productos, categorías, banners, contenido, config) para usar Supabase

## Pasos para Completar

### 1. Crear Usuario Admin

Tienes dos opciones:

**Opción A: Usar el script (Recomendado)**
```bash
cd /vercel/share/v0-project
node scripts/seed-admin.js
```

Esto creará:
- Email: `admin@totore.com`
- Contraseña: `admin123456`

**Opción B: Crear manualmente en Supabase**
1. Ve a tu proyecto Supabase
2. Ve a Authentication > Users
3. Haz click en "Add user"
4. Email: `admin@totore.com`
5. Password: `admin123456`
6. Marca "Auto Confirm User"
7. Crea el usuario

### 2. Acceder al Panel

1. Navega a `/admin`
2. Si no estás logueado, irás a `/admin/login`
3. Ingresa:
   - Email: `admin@totore.com`
   - Contraseña: `admin123456`

### 3. Leer y escribir datos

Ver [OPTIMIZACION_EGRESS.md](OPTIMIZACION_EGRESS.md). En resumen:

- **Sitio público:** leer siempre con las funciones de `lib/site-data.ts` (servidor, con caché). No consultar Supabase desde componentes de cliente.
- **Panel:** pedir solo las columnas necesarias y, tras guardar, actualizar el registro en memoria y llamar a `updateTag` con el tag de `lib/cache-tags.ts`.

## Estructura de Base de Datos

```
products
  - id (uuid)
  - name, description, price
  - category (pizzas/bebidas)
  - image (url)
  - active (boolean)
  - created_at, updated_at

categories
  - id (uuid)
  - name, label
  - order (integer)

banners
  - id (uuid, primary key: hero/favoritas/promos)
  - image_url
  - overlay_text, overlay_position, overlay_opacity

content
  - id (default: 1)
  - home_badge, home_title, home_subtitle
  - experience_cards (json)

config
  - id (default: 1)
  - whatsapp_number, address, hours
  - instagram, footer_text

```

## Variables de Entorno

Asegúrate que están configuradas:
- `NEXT_PUBLIC_SUPABASE_URL` - Tu URL de Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Tu clave anon
- `SUPABASE_SERVICE_ROLE_KEY` - Tu clave de servicio (solo para scripts)

## Próximos Pasos Recomendados

1. ✅ Ejecutar seed script para crear admin user
2. ✅ Probar login en `/admin/login`
3. ⏳ Actualizar páginas admin para usar Supabase CRUD
4. ⏳ Probar que los cambios en admin se reflejen en el sitio público
5. ⏳ Migrar productos estáticos a base de datos

## Soporte

Si tienes dudas:
- Revisa `app/admin/productos/actions.ts` para ejemplos de CRUD
- Consulta la documentación de Supabase: https://supabase.com/docs
- El patrón `createClient()` se usa para obtener el cliente Supabase
