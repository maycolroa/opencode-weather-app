## Weather CLI APP

Aplicación de consola que muestra el clima de ciudades usando OpenMeteo. Se compila a un binario ejecutable standalone.

### Opciones del menú

1. Ver clima de la ciudad default
2. Ver clima de todas las ciudades registradas
3. Buscar y agregar ciudad (soporta ciudades ambiguas)
4. Eliminar ciudad
5. Establecer ciudad default
8. Ajustes (°C / °F)
9. Salir

### Stack

- Bun.js + TypeScript (ESM)
- OpenMeteo API (geocoding + forecast, sin API key)
- Colores ANSI (TTY-aware, respeta `NO_COLOR`)

### Inicializar proyecto

```bash
bun install
```

### Ejecutar

```bash
bun run index.ts
```

### Ejecutar tests

```bash
bun test
```

### Compilar binario

```bash
bun run build
```

El binario generado se llama `weather` (o `weather.exe` en Windows).

### Configuración

La configuración se guarda automáticamente en:
- Linux/macOS: `~/.config/weather-cli/weather-config.json`
- Windows: `%APPDATA%/weather-cli/weather-config.json`

### Ejemplo de API

```bash
# Geocoding (hasta 5 resultados)
https://geocoding-api.open-meteo.com/v1/search?name=Buenos+Aires&count=5&language=es&format=json

# Forecast
https://api.open-meteo.com/v1/forecast?latitude=-34.6037&longitude=-58.3816&current=temperature_2m
```

### Ejemplo del menú

```
════════════════════════════════════════
         WEATHER CLI
════════════════════════════════════════
  1. Clima de ciudad default
  2. Clima de todas las ciudades (1)
  3. Buscar y agregar ciudad
  4. Eliminar ciudad
  5. Establecer ciudad default
  8. Ajustes (°C)
  9. Salir
════════════════════════════════════════
  Selecciona una opcion:
```
