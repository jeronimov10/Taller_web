# Taller de Persistencia y Lógica con Filtros y Paginación en NestJS

API REST para gestión de museos y obras de arte con filtros y paginación, construida con NestJS, TypeORM y SQLite.

---

## Instalación

```bash
npm install
```

## Poblar la base de datos

```bash
npm run seed
```

## Iniciar el servidor

```bash
npm run start
```

El servidor queda disponible en **http://localhost:3000**

## Ejecutar los tests

```bash
npm test
```

Resultado esperado:

```
Test Suites: 4 passed, 4 total
Tests:       36 passed, 36 total
```

---

## Endpoints

### Museos

```
GET    /museums
GET    /museums/:museumId
POST   /museums
PUT    /museums/:museumId
DELETE /museums/:museumId
```

### Obras de un museo

```
POST   /museums/:museumId/artworks/:artworkId
GET    /museums/:museumId/artworks
GET    /museums/:museumId/artworks/:artworkId
PUT    /museums/:museumId/artworks
DELETE /museums/:museumId/artworks/:artworkId
```

---

## Filtros y paginación — GET /museums

| Parámetro | Tipo | Descripción | Default |
|-----------|------|-------------|---------|
| `name` | string | Filtra por nombre (búsqueda parcial) | — |
| `city` | string | Filtra por ciudad (búsqueda parcial) | — |
| `foundedBefore` | number | Museos fundados antes del año indicado | — |
| `page` | number | Número de página | `1` |
| `limit` | number | Resultados por página | `10` |

**Ejemplos:**

```
GET /museums
GET /museums?name=Museo
GET /museums?city=Bogot
GET /museums?foundedBefore=1900
GET /museums?name=Museo&city=Bogot
GET /museums?page=1&limit=5
GET /museums?name=Museo&page=1&limit=3
GET /museums?foundedBefore=1900&city=Bogot
```

**Respuesta:**

```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Museo del Oro",
      "city": "Bogotá",
      "foundedBefore": 1939
    }
  ],
  "total": 20
}
```

---

## Cuerpo para crear o actualizar un museo

```json
{
  "name": "Museo Nacional",
  "description": "El museo más antiguo del país",
  "address": "Cra 7 #28-66",
  "city": "Bogotá",
  "image": "https://example.com/imagen.jpg",
  "foundedBefore": 1823
}
```

---

## Estructura del proyecto

```
src/
  database/
    seed.ts                           # Pobla la BD con 20 museos (npm run seed)
  shared/
    errors/
      business-errors.ts              # BusinessLogicException y BusinessError
    interceptors/
      business-errors.interceptor.ts  # Mapea errores a 404 / 412 / 400
    testing-utils/
      typeorm-testing-config.ts       # Configuración SQLite in-memory para tests
  museum/
    museum.entity.ts                  # Entidad Museum con campo foundedBefore
    museum.dto.ts                     # MuseumDto y MuseumFilterDto con validaciones
    museum.service.ts                 # Lógica: filtros LIKE y paginación
    museum.controller.ts              # Controlador GET /museums con query params
    museum.module.ts
    museum.service.spec.ts            # Tests CRUD (8 tests)
    museum.service.filter.spec.ts     # Tests filtros y paginación (9 tests)
  museum-artwork/
    museum-artwork.service.ts
    museum-artwork.controller.ts
    museum-artwork.module.ts
    museum-artwork.service.spec.ts    # Tests relación museo-obra (18 tests)
  artist/     artwork/     exhibition/
  image/      movement/    sponsor/
  app.module.ts
  main.ts
```
