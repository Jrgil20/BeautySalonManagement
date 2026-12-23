# BeautySalonManagement

Aplicación web para la gestión de un salón de belleza construida con **React**, **TypeScript**, **Vite**, **Tailwind CSS** y **Supabase**.

## Stack Tecnológico

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS 3
- **Visualización e iconos:** Recharts, Lucide React, `date-fns`
- **Backend / Datos:** `@supabase/supabase-js` (con proveedor de datos mock alternativo en `src/services/mockDataProvider.ts`)

## Módulos y Estructura (`src/`)

```text
src/
├── App.tsx
├── components/
│   ├── LandingPage.tsx      # Página de inicio
│   ├── Login.tsx            # Inicio de sesión
│   ├── Register.tsx         # Registro de usuarios
│   ├── Layout.tsx           # Estructura principal de navegación
│   ├── Dashboard.tsx        # Panel de métricas y resumen
│   ├── Services.tsx         # Gestión de servicios
│   ├── Inventory.tsx        # Control de inventario
│   └── Suppliers.tsx        # Gestión de proveedores
├── contexts/                # AppContext, AuthContext, DataProviderContext
├── hooks/                   # useNotifications
├── lib/                     # Cliente de Supabase (supabase.ts)
├── services/                # supabaseDataProvider.ts y mockDataProvider.ts
├── types/                   # Definiciones de tipos TypeScript
└── utils/                   # Datos de prueba (mockData.ts)
```

## Base de Datos (`supabase/migrations/`)

La carpeta `supabase/migrations/` incluye 15 migraciones SQL que definen el esquema base en Supabase (incluyendo las tablas `public.salons` y `public.users`, junto con sus ajustes y políticas).

## Configuración Local

1. Instala las dependencias:
```bash
npm install
```

2. Crea tu archivo `.env` a partir de `.env.example`:
```bash
cp .env.example .env
```

Variables requeridas en `.env.example`:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

## Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo con Vite |
| `npm run build` | Compila la aplicación para producción |
| `npm run preview` | Previsualiza la compilación de producción |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |
