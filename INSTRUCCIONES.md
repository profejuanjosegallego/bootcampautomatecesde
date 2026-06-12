# Bootcamp Power Automate · CESDE — Guía de despliegue

Dos sitios + un backend, listos para **Vercel + MongoDB**.

| Archivo | Para quién | URL final |
|---|---|---|
| `index.html` | **Estudiantes** (móvil) | `https://tu-proyecto.vercel.app/` |
| `facilitador.html` | **Tú** (guion + QR) | `https://tu-proyecto.vercel.app/facilitador` |
| `api/registro.js` | Backend: guarda asistencia/evaluación | `/api/registro` (POST) |
| `api/resultados.js` | Backend: ver respuestas | `/api/resultados?key=...` |

---

## 1. MongoDB (ya la tienes)
Usaremos tu cluster **GastosApp**, pero en una base **nueva y aislada** (`bootcamp_powerautomate` → colección `registros`), así no toca tus otros proyectos.
1. En **MongoDB Atlas → Network Access** agrega `0.0.0.0/0` (permitir desde cualquier IP — Vercel lo necesita).
2. La base y la colección **se crean solas** con el primer registro. No tienes que crearlas a mano.

> Seguridad: como esa contraseña quedó compartida en el chat, considera **rotarla después del evento** (Atlas → Database Access → Edit → nueva contraseña) y actualizar `MONGODB_URI` en Vercel.

## 2. Subir a Vercel (10 min)
**Opción rápida (sin Git):**
1. Instala Node.js, luego en esta carpeta ejecuta:
   ```
   npm i -g vercel
   vercel
   ```
2. Acepta las preguntas (proyecto nuevo). Vercel detecta `/api` y el `package.json` solo.

**Opción con GitHub:** sube la carpeta a un repo y en vercel.com → *Add New Project* → importa el repo.

## 3. Variables de entorno en Vercel (¡clave!)
En **Vercel → tu proyecto → Settings → Environment Variables** agrega:

| Name | Value |
|---|---|
| `MONGODB_URI` | `mongodb+srv://profejuanjosegallego:basedatos123@gastosapp.hmijvrt.mongodb.net/?appName=GastosApp` |
| `MONGODB_DB` | `bootcamp_powerautomate` |
| `ADMIN_KEY` | una clave tuya, ej. `cesde2026` |

Luego **Deployments → Redeploy** para que tomen efecto.

## 4. Probar (hazlo HOY)
- Abre `https://tu-proyecto.vercel.app/` en el celular → llena la evaluación → enviar.
- Verifica que llegó: `https://tu-proyecto.vercel.app/api/resultados?key=cesde2026`
- Descarga a Excel: `.../api/resultados?key=cesde2026&format=csv`

## 5. Antes de la charla
- Abre `facilitador.html`, pega tu URL de Vercel y **genera el QR** → ponlo en una diapositiva.
- Recorre el **Checklist pre-vuelo** del guion.
- Construye y **prueba el flujo real** (Forms → Aprobación → Correo + Excel) con los 4 escenarios.

---

### Notas
- El microsite guarda **memorias y progreso del reto** en el teléfono de cada estudiante (localStorage); la **evaluación** sí viaja a MongoDB.
- Todo es **responsive** y sin dependencias externas (salvo el QR, que usa un servicio web).
- Colores y textos siguen la identidad del bootcamp (vino CESDE).
