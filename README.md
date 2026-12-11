# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | _Nombre y apellidos_ |
| **Web publicada** | _https://....vercel.app_ |
| **Usuarios de prueba** | _Ver la entrega en el aula virtual (nunca pongas contraseñas aquí)_ |

---

## 1. Descripción del proyecto

**TXIRBIL Planta 4.0** es una plataforma web para TXIRBIL Mecanizados S.L., un
taller de mecanizado de precisión. Su objetivo es digitalizar la gestión de
planta: centralizar las órdenes de fabricación, registrar partes de trabajo e
incidencias, facilitar el seguimiento de calidad y ofrecer asistencia mediante
IA. La aplicación está construida con **Next.js App Router**, **React**,
**TypeScript** y **Tailwind CSS**; utiliza **Supabase Auth** para la
autenticación y **Supabase Database (PostgreSQL)** para los datos.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura del sistema

```mermaid
flowchart TD
    C["Cliente<br/>Navegador o móvil"]

    subgraph NX["Next.js · App Router (frontend y backend)"]
        PUB["Rutas públicas<br/>/ y /legal/*"]
        AUTH["Rutas de autenticación<br/>/auth/*"]
        PROT["Rutas protegidas<br/>/protected/*"]
        SERVER["Lógica de servidor<br/>sesión, datos y solicitudes de IA"]
    end

    SAUTH["Supabase Auth"]
    DB["Supabase Database<br/>PostgreSQL + políticas RLS"]
    AI["Módulo Asistente IA<br/>Vercel AI SDK"]
    GEMINI["Google Gemini"]

    C -->|"HTTPS"| PUB
    C -->|"HTTPS"| AUTH
    C -->|"HTTPS"| PROT
    AUTH <--> SAUTH
    PROT -->|"validación de sesión"| SAUTH
    PROT -->|"consultas autorizadas"| DB
    SERVER --> DB
    SERVER --> AI
    AI --> GEMINI
```

Las claves y credenciales se configuran mediante variables de entorno. Las
claves secretas, incluida la de Gemini, se usan únicamente en el servidor y no
se incluyen en el repositorio.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
