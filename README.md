# 📊 Data Insight Explorer

**Evaluación técnica final para el puesto de Desarrollador Frontend – EDT**

---

## 👨‍💻 Autor

**Carlos Francisco López Juárez**  
FullStack Developer

---

## 🧠 Descripción del proyecto

**Data Insight Explorer** es una aplicación web desarrollada con **Next.js** que funciona como un dashboard interactivo para la visualización y análisis de indicadores clave (KPIs), tales como:

- Ventas  
- Rotación de inventario  
- Inventario disponible  

La aplicación permite explorar tendencias históricas mediante gráficas dinámicas, aplicar filtros sincronizados con la URL y obtener insights simulados a través de un asistente de IA. Todo esto con una experiencia moderna, responsiva y orientada a buenas prácticas de desarrollo frontend.

Este proyecto fue desarrollado como parte de una **prueba técnica**, priorizando claridad arquitectónica, escalabilidad, tipado estricto y experiencia de usuario.

---

## ✨ Funcionalidades principales

- 📈 Dashboard de KPIs con visualización de tendencias históricas  
- 📊 Gráficas interactivas (barras y áreas) para:
  - Ventas
  - Rotación de inventario
  - Inventario disponible
- 🎯 Filtros dinámicos sincronizados con la URL  
- 🔒 Gestión type-safe del estado de search params  
- 🤖 Componente de asistente de IA con loader animado (propuesta conceptual)  
- 🌗 Soporte de temas:
  - Claro
  - Oscuro
  - Preferencia del sistema
- 📱 Diseño totalmente responsivo  
- ✨ Animaciones suaves para mejorar la experiencia de usuario  

---

## 🛠️ Tecnologías utilizadas

### Core
- **Next.js 16.1.6** (App Router)
- **React 19.2.3**
- **TypeScript**

### UI & Styling
- **Tailwind CSS v4**
- **shadcn/ui**
- **next-themes**

### Data & State
- **nuqs** – Type-safe state management basado en search params
- **Recharts** – Visualización de datos

### Tooling & Performance
- **Turbopack**
- **React Compiler**
- Arquitectura basada en componentes reutilizables
- Hooks personalizados

---

## 🔍 Gestión de estado en URL (Type-safe)

La aplicación implementa **gestión de estado basada en search params** utilizando `nuqs`, lo que permite:

- Sincronizar filtros con la URL
- Mantener el estado al recargar la página
- Compartir vistas específicas mediante enlaces
- Garantizar tipado estricto y seguridad en tiempo de compilación

Esta estrategia mejora la escalabilidad y la experiencia del usuario sin depender de stores globales innecesarios.

---

## 🤖 Uso de Inteligencia Artificial (opcional)

La IA fue utilizada como **herramienta de apoyo** durante el desarrollo del proyecto, específicamente en:

### 1. Generación de datos mock
- Se utilizó IA para crear **datos simulados realistas** (ventas, inventario y rotación).
- Estos datos sirvieron como base para:
  - Las gráficas
  - Los KPIs
  - El sistema de filtros

### 2. Simulación de insights
- Los insights mostrados por el asistente de IA se generan a partir de:
  - Los filtros activos
  - El resumen de métricas calculadas
- Esto permite simular cómo un sistema de IA podría analizar los datos y generar conclusiones relevantes.

### 3. Integración
- Los datos mock y los insights se integraron de forma controlada dentro de la aplicación.
- Se realizaron ajustes manuales para asegurar:
  - Coherencia de la información
  - Correcta actualización al cambiar filtros
  - Consistencia visual y lógica

> La IA no reemplazó la lógica de la aplicación, sino que se utilizó como apoyo para acelerar la generación de datos y enriquecer la propuesta funcional.

---

## 🚀 Instalación y ejecución local

```bash
# Clonar el repositorio
git clone https://github.com/CarlosLopezX6/edt-data-insight-explorer

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

La aplicación estará disponible en:  
**http://localhost:3000**

---

## 🌐 Enlaces

- 🔗 **Repositorio:**  
  _https://github.com/CarlosLopezX6/edt-data-insight-explorer_

- 🚀 **Demo en Vercel:**  
  _https://edt-data-insight-explorer-carlos-lopez.vercel.app/_

---

## 📌 Notas finales

Este proyecto fue desarrollado con un enfoque en:

- Buenas prácticas modernas de React y Next.js
- Código limpio y tipado estricto
- Experiencia de usuario
- Escalabilidad y mantenibilidad

Agradezco la oportunidad de presentar esta evaluación técnica.
