# Glam Stock — Supply Management System

Sistema web de gestión integral de insumos y operaciones para salones de belleza, construido para el **World's Largest Hackathon presented by Bolt** (junio 2025).

🔗 **Proyecto en Devpost:** [Glam Stock — Supply Management System](https://devpost.com/software/glam-stock-supply-management-system)

> *"Glam Stock helps beauty salons track every drop of product used per service, revealing true profitability. Stop guessing if treatments make money - start maximizing profits!"*
> — Resumen oficial en la [galería de Devpost](https://worldslargesthackathon.devpost.com/project-gallery?page=58)

## Capturas

### Página de inicio (Landing)

![Landing page de Glam Stock](docs/screenshots/landing.png)

### Panel principal (Dashboard en modo demo)

![Dashboard de Glam Stock en modo demo](docs/screenshots/dashboard.png)

## Capacidades Principales

Verificadas en la implementación actual (`src/components/`, `src/services/`, `src/contexts/`):

- **Control de insumos, stock y vencimientos** (`src/components/Inventory.tsx`, `src/hooks/useNotifications.ts`): gestión de productos por categoría, unidad de medida y marca; alertas de stock mínimo y productos próximos a vencer o vencidos.
- **Cálculo de rentabilidad por servicio** (`src/components/Services.tsx`, `src/services/mockDataProvider.ts`, `src/services/supabaseDataProvider.ts`): asociación de insumos a cada servicio, costo de mano de obra configurable (`laborRate`, por defecto `DEFAULT_LABOR_RATE_PER_HOUR = 25` €/h) y cálculo del margen de ganancia.
- **Soporte multi-salón** (`src/types/index.ts`, `src/utils/mockData.ts`, `src/components/Layout.tsx`): datos independientes aislados por `salonId` (productos, servicios, proveedores y usuarios por salón).
- **Roles y permisos** (`src/config/constants.ts`, `src/components/Login.tsx`, `src/components/Register.tsx`): modelo de acceso basado en roles (`admin`, `manager`, `employee`; más definiciones extendidas de `stylist` y `receptionist` en constantes).
- **Gestión de proveedores** (`src/components/Suppliers.tsx`): directorio de proveedores con contactos y relación con los productos suministrados.
- **Panel de métricas (Dashboard)** (`src/components/Dashboard.tsx`): KPIs de inventario, servicios, proveedores, ingresos/gastos mensuales y visualizaciones con Recharts.
- **Modo Demo sin Supabase** (`src/services/mockDataProvider.ts`, `src/utils/mockData.ts`): al pulsar **Ver Demo** en la página de inicio se activa `switchToMock()`, permitiendo explorar la aplicación con datos en memoria y cuentas de demostración sin requerir credenciales de Supabase.
- **Modo real con Supabase** (`src/lib/supabase.ts`, `src/services/supabaseDataProvider.ts`): autenticación y persistencia real en PostgreSQL mediante `@supabase/supabase-js` y las migraciones SQL de `supabase/migrations/`.

## Stack Tecnológico

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS 3
- **Visualización e iconos:** Recharts, Lucide React, `date-fns`
- **Backend / Datos:** Supabase (`@supabase/supabase-js`) con proveedor mock alternativo (`mockDataProvider`)
- **Calidad y pruebas:** ESLint 9, TypeScript (`tsc --noEmit`), Vitest

## Estructura del Proyecto (`src/`)

```text
src/
├── App.tsx
├── components/
│   ├── LandingPage.tsx      # Página de inicio (acceso real y modo demo)
│   ├── Login.tsx            # Inicio de sesión (incluye cuentas demo en modo mock)
│   ├── Register.tsx         # Registro de usuarios
│   ├── Layout.tsx           # Navegación principal y notificaciones
│   ├── Dashboard.tsx        # Panel de KPIs y gráficos de rendimiento
│   ├── Services.tsx         # Gestión de servicios y cálculo de rentabilidad
│   ├── Inventory.tsx        # Control de insumos, stock mínimo y vencimientos
│   └── Suppliers.tsx        # Gestión de proveedores
├── config/
│   └── constants.ts         # Monedas, zonas horarias, unidades, categorías y roles
├── contexts/                # AppContext, AuthContext, DataProviderContext
├── hooks/                   # useNotifications
├── lib/                     # Cliente de Supabase (supabase.ts)
├── services/                # supabaseDataProvider.ts y mockDataProvider.ts
├── types/                   # Definiciones de tipos TypeScript e interfaces de servicio
└── utils/                   # Datos de prueba (mockData.ts)
```

## Base de Datos (`supabase/migrations/`)

La carpeta `supabase/migrations/` incluye **15 migraciones SQL** que definen el esquema base en Supabase (incluyendo `public.salons`, `public.users`, sus ajustes y políticas).

## Configuración Local

1. Instala las dependencias:
```bash
npm ci
```

2. (Opcional para modo real) Crea tu archivo `.env` a partir de `.env.example`:
```bash
cp .env.example .env
```

Variables de entorno en `.env.example`:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

### Modo Demo (sin Supabase)

Desde la landing page haz clic en **Ver Demo**. Algunas cuentas de demostración definidas en `src/utils/mockData.ts`:

| Email | Contraseña | Rol | Salón |
| :--- | :--- | :--- | :--- |
| `admin@glamstock.com` | `admin123` | Administrador | Glam Stock Central |
| `manager@glamstock.com` | `manager123` | Gerente | Glam Stock Central |
| `admin@estiloytijeras.com` | `admin123` | Administrador | Estilo y Tijeras |

## Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo con Vite |
| `npm run build` | Compila la aplicación para producción |
| `npm run preview` | Previsualiza la compilación de producción |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |
| `npm test` | Ejecuta la suite de pruebas con Vitest |
| `npx tsc --noEmit` | Verifica tipos TypeScript sin emitir archivos |

## Licencia

Este proyecto se distribuye bajo la licencia [MIT](./LICENSE).
