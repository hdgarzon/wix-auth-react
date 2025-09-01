# 🚀 Backend Wix OAuth

Backend profesional para manejar OAuth de Wix con datos reales del usuario.

## 📋 Características

- ✅ Intercambio seguro de código por tokens
- ✅ Obtención de datos reales del usuario de Wix
- ✅ Refresh de tokens automático
- ✅ Manejo de errores robusto
- ✅ Logging y seguridad
- ✅ CORS configurado para el frontend

## 🛠️ Instalación

```bash
# Ya está instalado, pero si necesitas reinstalar:
npm install
```

## ⚙️ Configuración

1. **Copia el archivo de configuración:**
```bash
cp config.env .env
```

2. **Edita el archivo `.env` y agrega tu Client Secret:**
```bash
# Busca tu Client Secret en:
# Dashboard de Wix > Tu App > Settings > OAuth
WIX_CLIENT_SECRET=tu_client_secret_real_aqui
```

## 🚀 Ejecutar

```bash
# Desarrollo (con auto-reload)
npm run dev

# Producción
npm start
```

## 📡 Endpoints Disponibles

### `GET /api/health`
- Verificar estado del backend
- **Respuesta:** `{ "status": "Backend funcionando ✅" }`

### `GET /api/config`
- Obtener configuración (sin secrets)
- **Respuesta:** Configuración del cliente

### `POST /api/wix/token`
- **Intercambiar código OAuth por tokens**
- **Body:** `{ "code": "codigo_oauth" }`
- **Respuesta:** Tokens + datos del usuario

### `POST /api/wix/refresh`
- Refrescar tokens expirados
- **Body:** `{ "refresh_token": "token" }`
- **Respuesta:** Nuevos tokens

### `GET /api/wix/user`
- Obtener datos del usuario con token
- **Headers:** `Authorization: Bearer token`
- **Respuesta:** Datos del usuario

## 🔧 Integración con Frontend

El frontend ya está configurado para usar este backend. Solo necesitas:

1. **Ejecutar el backend:** `npm run dev`
2. **Actualizar el frontend:** (próximo paso)

## 🐛 Solución de Problemas

### Error: "Client Secret no configurado"
- Agrega tu Client Secret real al archivo `.env`
- Reinicia el servidor

### Error: "Código OAuth inválido"
- El código OAuth expira rápidamente
- Asegúrate de que el frontend esté enviando el código inmediatamente

### Error: "Client ID o Client Secret incorrectos"
- Verifica que sean los correctos en el Dashboard de Wix
- Asegúrate de que la app esté activa

## 📱 Puerto

- **Backend:** http://localhost:3001
- **Frontend:** http://localhost:5173

## 🔒 Seguridad

- ✅ Client Secret mantenido en servidor
- ✅ CORS configurado
- ✅ Helmet para headers de seguridad
- ✅ Validación de entrada
- ✅ Manejo de errores
