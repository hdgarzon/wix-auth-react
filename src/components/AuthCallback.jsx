import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { handleWixCallback, isWixAuthenticated } from '../services/wixService.js'

const AuthCallback = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const hasProcessed = useRef(false) // ✅ Prevenir procesamiento múltiple
  
  useEffect(() => {
    const handleAuth = async () => {
      // ✅ ANTI-BUCLE: Solo procesar una vez
      if (hasProcessed.current) {
        console.log('⚠️ Callback ya procesado, saltando...')
        return
      }

      // ✅ ANTI-BUCLE: Si ya está autenticado, ir al dashboard
      if (isWixAuthenticated()) {
        console.log('✅ Usuario ya autenticado, redirigiendo al dashboard...')
        navigate('/dashboard', { replace: true })
        return
      }

      hasProcessed.current = true // ✅ Marcar como procesado

      // Función para obtener parámetros del hash (#) o query (?)
      const getUrlParams = () => {
        const urlParams = {}
        
        // Primero intentar con query parameters
        for (const [key, value] of searchParams.entries()) {
          urlParams[key] = value
        }
        
        // Si no hay parámetros en query, buscar en el hash
        if (Object.keys(urlParams).length === 0 && window.location.hash) {
          const hashParams = window.location.hash.substring(1) // Quitar el #
          const params = new URLSearchParams(hashParams)
          for (const [key, value] of params.entries()) {
            urlParams[key] = value
          }
        }
        
        return urlParams
      }

      const urlParams = getUrlParams()
      const code = urlParams.code
      const errorParam = urlParams.error
      const errorDescription = urlParams.error_description

      console.log('🔄 AuthCallback iniciado (primera vez)')
      console.log('📝 Código OAuth:', code)
      
      // Verificar si hay errores de Wix
      if (errorParam) {
        console.error('❌ Error de Wix OAuth:', errorParam, errorDescription)
        setError(`Error de Wix: ${errorParam}${errorDescription ? ` - ${errorDescription}` : ''}`)
        setLoading(false)
        return
      }

      if (code) {
        try {
          console.log('✅ Código de autorización recibido:', code)
          
          // Usar el SDK oficial de Wix para manejar el callback
          const authResult = await handleWixCallback(code)
          
          if (authResult.success) {
            console.log('🎉 Autenticación exitosa!')
            // ✅ ANTI-BUCLE: Usar replace para no crear historial
            navigate('/dashboard', { replace: true })
          } else if (authResult.requiresBackend) {
            console.error('⚠️ Datos reales no disponibles sin backend')
            setError(`❌ OAuth funciona correctamente, pero se requiere backend para obtener datos reales del usuario.`)
            setLoading(false)
          } else {
            console.error('❌ Error en autenticación:', authResult.error)
            setError(`Error de autenticación: ${authResult.error}`)
            setLoading(false)
          }
        } catch (error) {
          console.error('❌ Error en la autenticación:', error)
          setError(`Error interno: ${error.message}`)
          setLoading(false)
        }
      } else {
        console.log('❌ No se recibió código de autorización')
        setError('No se recibió código de autorización de Wix')
        setLoading(false)
      }
    }

    handleAuth()
  }, []) // ✅ ANTI-BUCLE: Sin dependencias para evitar re-ejecuciones

  // Si hay error, mostrar mensaje de error
  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        flexDirection: 'column',
        padding: '20px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#e74c3c' }}>❌ Error de Autenticación</h2>
        <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>{error}</p>
        
        <div style={{ marginBottom: '20px' }}>
          <h3>Posibles soluciones:</h3>
          <ul style={{ textAlign: 'left', color: '#34495e' }}>
            <li>Verifica que tu Client ID sea correcto</li>
            <li>Asegúrate de que el Redirect URI esté configurado en Wix</li>
            <li>Verifica que solo haya un proceso ejecutándose en el puerto 5173</li>
            <li>Intenta usar el botón "Login Demo" en lugar de Wix OAuth</li>
          </ul>
        </div>
        
        <button 
          onClick={() => navigate('/')}
          style={{
            padding: '12px 24px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Volver al Login
        </button>
      </div>
    )
  }

  // Si está cargando, mostrar loading
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        flexDirection: 'column'
      }}>
        <div style={{ 
          width: '50px', 
          height: '50px', 
          border: '5px solid #f3f3f3',
          borderTop: '5px solid #3498db',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '20px'
        }}></div>
        <h2>Procesando autenticación...</h2>
        <p>Por favor, espera mientras completamos tu inicio de sesión.</p>
        
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  // Estado por defecto (no debería llegar aquí)
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      flexDirection: 'column'
    }}>
      <h2>Estado desconocido</h2>
      <button onClick={() => navigate('/')}>Volver al Login</button>
    </div>
  )
}

export default AuthCallback

