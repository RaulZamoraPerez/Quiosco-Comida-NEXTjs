
# Quiosco Next - Gestor de Pedidos de Café

> Una aplicación moderna y rápida de kiosco de café construida con Next.js 15, Prisma ORM y Tailwind CSS.

## Galería de Imágenes

![image-1.png](image-1.png)
![image.png](image.png)
![image copy.png](image%20copy.png)
![image copy 2.png](image%20copy%202.png)
![image copy 3.png](image%20copy%203.png)
![image copy 4.png](image%20copy%204.png)

---

## Descripción

**Quiosco Next** es una plataforma completa de gestión de pedidos para cafeterías. Permite a los clientes seleccionar productos de diferentes categorías, personalizar sus pedidos y visualizar el resumen en tiempo real. Incluye un panel de administración para gestionar productos y órdenes.

### Características Principales

- **Catálogo de Productos**: Organizado por categorías (Café, Hamburguesas, Pizzas, Donas, Pasteles, Galletas)
- **Carrito Inteligente**: Visualización en tiempo real del pedido con cantidades y precios
- **Panel de Administración**: Gestión completa de productos y pedidos
- **Búsqueda y Filtrado**: Encuentra productos rápidamente
- **Base de Datos PostgreSQL**: Almacenamiento robusto con Prisma ORM
- **UI Moderna**: Diseño elegante con Tailwind CSS y componentes responsivos
- **Totalmente Responsive**: Funciona perfectamente en móviles y escritorio
- **Alto Rendimiento**: Optimizado con Next.js 15 y caché de datos

---

## Quick Start

### Requisitos Previos

- **Node.js** 18+ 
- **PostgreSQL** 13+
- **Git**
- **Docker** (opcional, para PostgreSQL)

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repo>
   cd quiosco-next
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env.local
   ```
   Edita `.env.local` con tu configuración de PostgreSQL:
   ```env
   DATABASE_URL="postgresql://usuario:password@localhost:5432/quiosco_db"
   ```

4. **Ejecutar migraciones de base de datos**
   ```bash
   npx prisma migrate deploy
   ```

5. **Cargar datos iniciales (seed)**
   ```bash
   npx prisma db seed
   ```

6. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en `http://localhost:3000`

---

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con hot-reload |
| `npm run build` | Compila la aplicación para producción |
| `npm start` | Inicia el servidor en modo producción |
| `npm run lint` | Ejecuta el linter (ESLint) |
| `npx prisma studio` | Abre la UI de Prisma para gestionar la base de datos |
| `npx prisma db seed` | Carga los datos de prueba iniciales |
| `npx prisma migrate deploy` | Ejecuta las migraciones pendientes |

---

## Estructura del Proyecto

```
quiosco-next/
├── app/                          # Rutas y layouts (App Router de Next.js)
│   ├── admin/                   # Panel de administración
│   │   ├── layout.tsx
│   │   ├── orders/
│   │   ├── products/
│   │   └── ...
│   ├── order/                   # Flujo de pedidos para clientes
│   │   ├── [category]/
│   │   └── layout.tsx
│   ├── layout.tsx               # Layout raíz
│   └── page.tsx                 # Página principal
├── components/                  # Componentes React reutilizables
│   ├── admin/                  # Componentes del admin
│   ├── order/                  # Componentes del pedido
│   ├── products/               # Componentes de productos
│   └── ui/                     # Componentes UI genéricos
├── src/
│   ├── lib/                    # Funciones y utilidades
│   ├── schema/                 # Esquemas de validación (Zod)
│   ├── types/                  # TypeScript types
│   ├── utils/                  # Utilidades generales
│   └── store.ts                # Zustand store (estado global)
├── prisma/
│   ├── schema.prisma           # Definición del modelo de datos
│   ├── seed.ts                 # Script para cargar datos iniciales
│   └── migrations/             # Historial de migraciones
├── public/                     # Archivos estáticos
│   └── products/               # Imágenes de productos
├── actions/                    # Server Actions de Next.js
├── .env.local                  # Variables de entorno (no versionado)
├── next.config.ts              # Configuración de Next.js
├── tailwind.config.js          # Configuración de Tailwind CSS
├── tsconfig.json               # Configuración de TypeScript
└── package.json                # Dependencias del proyecto
```

---

## Tech Stack

| Tecnología | Versión | Propósito |
|-----------|---------|----------|
| **Next.js** | 15.3.5 | Framework React con SSR |
| **React** | 19.0.0 | Librería UI |
| **TypeScript** | 5 | Tipado estático |
| **Prisma ORM** | 6.13.0 | ORM para PostgreSQL |
| **PostgreSQL** | 13+ | Base de datos |
| **Tailwind CSS** | 4 | Estilos y diseño responsivo |
| **Zustand** | 5.0.6 | Gestión de estado global |
| **Zod** | 4.0.11 | Validación de esquemas |
| **React Toastify** | 11.0.5 | Notificaciones toast |
| **Heroicons** | 2.2.0 | Iconos SVG |

---

## Base de Datos

### Abrir Prisma Studio
Para visualizar y gestionar los datos en la base de datos:
```bash
npx prisma studio
```

### Crear una nueva migración
Si modificas el archivo `prisma/schema.prisma`:
```bash
npx prisma migrate dev --name nombre_migracion
```

---

## Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# PostgreSQL
DATABASE_URL="postgresql://usuario:password@localhost:5432/quiosco_db"

# Next.js
NEXT_PUBLIC_APP_NAME="Quiosco Café"
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

---

## Docker (Opcional)

Para ejecutar PostgreSQL con Docker:

```bash
docker-compose up -d
```

Luego configura `DATABASE_URL` en `.env.local`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/quiosco_db"
```

---

## Guía de Desarrollo

### Agregar un nuevo producto
1. Abre Prisma Studio: `npx prisma studio`
2. Navega a la tabla `Product`
3. Crea un nuevo registro con nombre, descripción, precio e imagen

### Crear un nuevo componente
```tsx
// components/mi-componente.tsx
'use client' // Si usa estado o interactividad

interface Props {
  titulo: string
}

export default function MiComponente({ titulo }: Props) {
  return <div>{titulo}</div>
}
```

### Agregar validación con Zod
```typescript
// src/schema/index.ts
import { z } from 'zod'

export const ProductoSchema = z.object({
  nombre: z.string().min(1, 'El nombre es requerido'),
  precio: z.number().positive('El precio debe ser positivo'),
})
```

---

## Deployment

### Vercel (Recomendado)
1. Push tu código a GitHub
2. Conecta el repo en [Vercel](https://vercel.com)
3. Configura `DATABASE_URL` en variables de entorno
4. Deploy automático en cada push a `main`

