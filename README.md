# BookVerse · Red de bibliotecas

![`docs/modelo-relacional.svg`](docs/modelo-relacional.svg)

## Estructura principal
```
bookverse/
├── docs/
│   └── modelo-relacional.svg
├── prisma/
│   ├── migrations/             # Migración inicial PostgreSQL
│   ├── schema.prisma           # Modelos y relaciones
│   └── seed.mjs                # Datos de demostración
├── public/
│   ├── icons/                  # Iconos PWA personalizados
│   ├── images/                 # Ilustraciones y portada de sustitución
│   ├── offline.html
│   └── sw.js                   # Service Worker
├── scripts/hash-password.mjs
└── src/
    ├── app/                    # App Router y páginas
    ├── components/             # Componentes públicos y de administración
    └── lib/                    # Prisma, Cloudinary, auth y Server Actions
```

## Decisiones de diseño y seguridad

- Un ejemplar siempre pertenece a una biblioteca y a un libro. Una biblioteca o un libro pueden existir sin ejemplares.
- LibroAutor tiene clave primaria compuesta (`libroId`, `autorId`) y permite guardar el orden de autoría.
- La eliminación de libros y bibliotecas se bloquea si existen ejemplares asociados.
- Las modificaciones de datos se realizan en Server Actions y vuelven a comprobar la sesión de administrador en el servidor.
- Las cookies de sesión son HttpOnly, SameSite=Lax y Secure en producción.
- El Service Worker no guarda el panel de administración ni respuestas de API en caché.
- Antes de entregar el trabajo, revisa la aplicación con tus propias credenciales y haz pruebas desde la URL desplegada.

## Comandos habituales

```bash
npm run dev          # desarrollo
npm run build        # generar Prisma y compilar Next.js
npm run start        # servidor de producción local
npm run db:generate  # generar cliente Prisma
npm run db:deploy    # aplicar migraciones
npm run db:studio    # interfaz de Prisma Studio
npm run seed         # cargar datos iniciales
npm run lint         # revisar estilo y errores comunes
```