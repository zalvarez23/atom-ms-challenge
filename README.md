# Management Tasks

Prueba Técnica - Gestionar Tareas

Este proyecto es una aplicación para gestionar tus tareas personales. Permite a los usuarios iniciar sesión utilizando su correo electrónico y, una vez autenticados, pueden:

- Crear tareas: Añadir nuevas tareas con descripciones y fechas.
- Ver tareas: Visualizar todas las tareas en una lista organizada.
- Editar tareas: Modificar los detalles de las tareas existentes.
- Eliminar tareas: Borrar tareas que ya no sean necesarias.
- Marcar tareas como completadas: Marcar tareas como terminadas una vez finalizadas.

## Requisitos

- Node.js (versión v18.20.4)
- npm (versión 10.7.0) preferible

## Tecnologías

- Express
- Node.js
- TypeScript
- Firebase Firestore
- Firebase Cloud Functions
- Firebase Authentication

## Instalación

1. Instala las dependencias: `npm install`
2. Crea un archivo `src/config/serviceAccountKey.json` con las credenciales de tu proyecto Firebase (descárgalo desde Firebase Console > Configuración del proyecto > Cuentas de servicio)

## Uso local

```bash
npm run start
```

El servidor corre en http://localhost:3000

## Despliegue en Firebase Cloud Functions

1. Instala Firebase CLI: `npm install -g firebase-tools`
2. Inicia sesión: `firebase login`
3. Vincula tu proyecto: `firebase use <tu-project-id>`
4. Despliega: `firebase deploy --only functions`

La API quedará disponible en:
`https://<region>-<project-id>.cloudfunctions.net/api`

## Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | / | No | Health check |
| GET | /tasks | Sí (Bearer token) | Listar tareas del usuario |
| POST | /tasks | Sí (Bearer token) | Crear tarea |
| PUT | /tasks/:id | Sí (Bearer token) | Actualizar tarea |
| DELETE | /tasks/:id | Sí (Bearer token) | Eliminar tarea |
| POST | /users | No | Crear usuario (email) |
| GET | /users/:email | No | Buscar usuario por email |

**Autenticación:** Envía el header `Authorization: Bearer <firebase-id-token>` en las rutas protegidas.

## Tests

```bash
npm test
```

## Estructura (DDD)

- `domain/` - Entidades y repositorios (interfaces)
- `appliation/` - Casos de uso
- `infrastructure/` - Implementaciones (Firestore)
- `interfaces/` - Controllers HTTP, middleware, validadores
