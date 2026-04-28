# 🌍 REST Countries Explorer

**Taller: Investigación y Consumo de APIs Externas**  
Aprendiz: Manuel Barrios · Programa: ADSO 2026 · SENA  
Instructor: Ing. Edwin Marín

---

## ¿Qué hace este proyecto?

Aplicación React que consume la API pública **REST Countries** para consultar información detallada de países del mundo: nombre, capital, población, región, idiomas, monedas y bandera.

---

## API utilizada

| Campo | Valor |
|---|---|
| Nombre | REST Countries |
| URL base | `https://restcountries.com/v3.1` |
| Requiere API Key | ❌ No |
| Autenticación | Ninguna |
| Límite gratuito | Sin límite estricto (uso responsable) |

---

## Endpoints consumidos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/all?fields=name,capital,population,region,flags` | Obtiene todos los países |
| GET | `/name/{nombre}` | Busca países por nombre |
| GET | `/region/{region}` | Filtra por región (Africa, Americas, Asia, Europe, Oceania) |

---

## Estructura del proyecto

```
countries-app/
├── src/
│   └── App.jsx          ← Componente principal con fetch y manejo de errores
├── .env                 ← (vacío, esta API no requiere key)
├── README.md
└── package.json
```

---

## Cómo correr el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abrir en el navegador: `http://localhost:5173`

---

## Manejo de errores implementado

```js
try {
  const res = await fetch(url);
  if (!res.ok) {
    // Captura errores HTTP (404, 500, etc.)
    setStatus({ type: "error", msg: `Error ${res.status}: ${res.statusText}` });
  } else {
    const data = await res.json();
    // Procesamiento normal
  }
} catch (err) {
  // Captura errores de red (sin conexión, CORS, etc.)
  setStatus({ type: "error", msg: `Error de red: ${err.message}` });
}
```

---

## Tecnologías usadas

- React 18 + Vite
- `fetch()` nativo (sin librerías externas)
- CSS-in-JS con variables CSS
- Google Fonts (Syne + DM Mono)
