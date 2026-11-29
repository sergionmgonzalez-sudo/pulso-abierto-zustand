# Pulso Abierto - Consulta Cripto

## 1. Descripción
App web interactiva desarrollada que permite consultar en tiempo real los precios actualizados en dólares estadounidenses (USD) de las principales criptomonedas (Bitcoin, Ethereum y Solana) a través de la API pública de CoinGecko. 

A partir de una versión inicial en TypeScript puro, el proyecto evolucionó incorporando **React** para la modularización de componentes y vistas, y **Zustand** para la administración centralizada del estado global y la persistencia selectiva en el navegador. 

## 2. API utilizada - **Nombre:** CoinGecko API - **Endpoint consultado:** `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd` - **Método HTTP:** GET - **Parámetros:** - `ids`: Define qué criptomonedas se consultan (bitcoin, ethereum, solana). - `vs_currencies`: Define en qué moneda se expresa el precio (usd). - **Propiedad de la respuesta que se utiliza:** Los valores numéricos dentro de cada clave de criptomoneda (`bitcoin.usd`, `ethereum.usd`, `solana.usd`) correspondientes al precio en dólares. 
```json {"bitcoin":{"usd":75197},"ethereum":{"usd":2146.2},"solana":{"usd":88.01}}
```
## 3. Tecnologías utilizadas
HTML5 semántico.
CSS3.
TypeScript.
React.
Zustand (con persistencia selectiva).
Vite.
Vitest y Testing Library (pruebas automatizadas).
API pública de CoinGecko.

## 4. Evolución e implementación por etapas
Versión base: Maquetado inicial, consulta HTTP a CoinGecko con TypeScript, validación básica de datos y manejo de estados de interfaz (inicial, carga, resultado, vacío y error).

Migración a React: Organización de la interfaz en componentes reutilizables, separación de la lógica de acceso a datos en servicios y validación de respuestas mediante esquemas.

Incorporación de Zustand: Centralización del estado compartido entre vistas (como favoritos, filtros o preferencias) mediante un store global con selectores y persistencia selectiva en localStorage excluyendo estados transitorios.

## 5. Funcionalidades implementadas
Consulta de cotizaciones mediante Fetch API.
Verificación de la respuesta HTTP con response.ok.
Lectura y validación de la respuesta JSON.
Uso de interfaces y tipos de TypeScript.
Renderizado dinámico de tarjetas para las criptomonedas mediante componentes en React.
Gestión de estado compartido y favoritos con Zustand y selectores específicos.
Persistencia selectiva de preferencias y favoritos entre sesiones.
Prevención de la recarga del formulario.
Estados inicial, carga, resultado, vacío y error.
Deshabilitación de controles durante la consulta.
Mensaje de error y opción para reintentar.
Simulación controlada de los estados vacío y error.
Diseño adaptable a dispositivos móviles y escritorio.
Accesibilidad básica mediante teclado, foco visible y anuncios de estado.

## 6. Instalación y ejecución
Requisitos previos: Node.js y npm.
Instalar las dependencias:
```
npm install
npm run dev
npm test
```

## 7. Pruebas de los estados
Inicial: abrir la aplicación sin realizar consultas.
Carga: iniciar una consulta y observar el mensaje de espera /?demo=loading.
Resultado: consultar la API y verificar las tarjetas recibidas.
Vacío: abrir /?demo=empty y ejecutar la consulta.
Error: abrir /?demo=error y ejecutar la consulta.
Recuperación: comprobar el botón de reintento en el estado de error.
Las pruebas de los estados vacío y error utilizan un modo de demostración controlado; no representan respuestas reales del servicio.

## 8. Fuente de información
CoinGecko: https://www.coingecko.com/
API utilizada: https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd 

## 9. Mejora de mantenibilidad

* **Problema identificado:** la lógica para verificar si una criptomoneda estaba marcada como favorita estaba duplicada en `CryptoCard.tsx` y `Detail.tsx`, y en el encabezado de `Home.tsx` quedaba un contador de favoritos duplicado que mostraba `0` desfasado del botón.
* **Cambio realizado:** se extrajo la comprobación repetida a la función auxiliar reutilizable `isCoinFavorite` en `useFavoritesStore.ts` para emplearla en `CryptoCard.tsx` y `Detail.tsx` sin modificar el comportamiento de la aplicación, y en `Home.tsx` se dejó la etiqueta `Favoritos guardados` junto al botón con el contador.
* **Comprobación sin regresiones:** se ejecutaron las pruebas automatizadas (`npm run test`) y la compilación de producción (`npm run build`), además de verificar manualmente el marcado, desmarcado y filtrado de favoritos en la interfaz.