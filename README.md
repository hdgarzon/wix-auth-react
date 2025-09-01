# 🔐 Integración Wix OAuth - React + Node.js

Integración OAuth con Wix que obtiene datos reales del usuario.

## 🚀 Inicio rápido

### 1. Instalar dependencias
```bash
npm install
cd wix-backend && npm install
```

### 2. Configurar backend
```bash
cd wix-backend
cp config.env.example config.env
```

Edita `config.env`:
```env
WIX_CLIENT_SECRET=tu_client_secret_aqui
WIX_SITE_ID=tu_site_id_aqui  # Opcional
```

### 3. Ejecutar aplicación
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd wix-backend && npm run dev
```

Visita `http://localhost:5173`

## 🔧 Configurar App de Wix

1. Ve a [Wix Developer Center](https://dev.wix.com/dashboard)
2. Crea una app y configura:
   - **Redirect URL**: `http://localhost:5173/auth/callback`
   - **Scopes**: `offline_access`, `user.profile.read`, `user.email.read`
   - **APIs**: Users API, OAuth API
3. Copia el **Client Secret** a `config.env`

## 📁 Estructura

```
wix-auth-react/
├── src/components/          # Login, Dashboard, AuthCallback
├── src/services/           # wixService.js
├── wix-backend/            # server.js, config.env
└── README.md
```

## 🛠️ Tecnologías

- **Frontend**: React 18, Vite, React Router, @wix/sdk
- **Backend**: Node.js, Express, Axios, CORS

## 🔍 Debugging

```bash
# Verificar backend
curl http://localhost:3001/api/health

# Logs: DevTools Console (frontend) y terminal (backend)
```

## 📝 Próximos pasos

- Base de datos para usuarios
- Refresh tokens
- Más APIs de Wix
- Tests automatizados

---

**¿Problemas?** Revisa los logs en consola.

