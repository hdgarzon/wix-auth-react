import { createClient, OAuthStrategy } from '@wix/sdk';

// Configuración de Wix
const WIX_CONFIG = {
  clientId: 'f69a901a-7beb-4279-a863-302c6c5518ce',
  redirectUri: `${window.location.origin}/auth/callback`
};

// Crear cliente de Wix
export const createWixClient = () => {
  return createClient({
    modules: {},
    auth: OAuthStrategy({ 
      clientId: WIX_CONFIG.clientId,
      redirectUri: WIX_CONFIG.redirectUri
    }),
  });
};

// Función para iniciar OAuth
export const activateOAuthWithSDKMethods = async () => {
  try {
    console.log('🚀 Iniciando OAuth con Wix...');
    
    const client = createWixClient();
    
    if (client.auth && client.auth.getAuthUrl) {
      const authResult = await client.auth.getAuthUrl();
      
      if (authResult && typeof authResult === 'object') {
        const authUrl = authResult.authUrl || authResult.url;
        
        if (authUrl && authUrl.startsWith('http')) {
          // Corregir redirect URI si es necesario
          let correctedUrl = authUrl;
          if (authUrl.includes('redirectUri=unused%3A%2F%2F')) {
            correctedUrl = authUrl.replace(
              'redirectUri=unused%3A%2F%2F',
              `redirectUri=${encodeURIComponent(WIX_CONFIG.redirectUri)}`
            );
          }
          
          console.log('✅ Redirigiendo a Wix para autorización...');
          window.location.href = correctedUrl;
          
          return { success: true, authUrl: correctedUrl };
        }
      }
    }
    
    return { success: false, error: 'No se pudo obtener URL de autorización' };
    
  } catch (error) {
    console.error('❌ Error iniciando OAuth:', error);
    return { success: false, error: error.message };
  }
};

// Función para manejar el callback de OAuth
export const handleWixCallback = async (code) => {
  try {
    console.log('🔄 Procesando callback OAuth...');
    console.log('📝 Código OAuth:', code);
    
    // Obtener datos reales del backend
    const response = await fetch('http://localhost:3001/api/wix/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code })
    });
    
    const result = await response.json();
    
    if (result.success) {
      console.log('🎉 ¡Datos reales obtenidos del backend!');
      console.log('👤 Usuario real:', result.user);
      console.log('🔑 Tokens reales:', result.tokens);
      
      // Guardar datos reales del usuario
      localStorage.setItem('wixUser', JSON.stringify(result.user));
      localStorage.setItem('wixAccessToken', result.tokens.access_token);
      localStorage.setItem('wixRefreshToken', result.tokens.refresh_token);
      
      return {
        success: true,
        user: result.user,
        accessToken: result.tokens.access_token,
        isRealData: true,
        message: '🎉 ¡Datos reales obtenidos de Wix!'
      };
    } else {
      console.error('❌ Error del backend:', result.error);
      throw new Error(result.error || 'Error obteniendo datos del backend');
    }
    
  } catch (error) {
    console.error('❌ Error en callback:', error);
    return { success: false, error: error.message };
  }
};

// Funciones de utilidad
export const isWixAuthenticated = () => {
  return !!localStorage.getItem('wixAccessToken');
};

export const logoutWix = () => {
  localStorage.removeItem('wixAccessToken');
  localStorage.removeItem('wixUser');
  localStorage.removeItem('wixRefreshToken');
};

export const getWixUser = () => {
  const userStr = localStorage.getItem('wixUser');
  return userStr ? JSON.parse(userStr) : null;
};

export const getWixAccessToken = () => {
  return localStorage.getItem('wixAccessToken');
};