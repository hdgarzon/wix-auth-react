import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { activateOAuthWithSDKMethods } from '../services/wixService'
import './Login.css'

const Login = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleWixLogin = async () => {
    setIsLoading(true)
    setError('')
    
    try {
      console.log('🚀 Iniciando login con Wix...')
      const result = await activateOAuthWithSDKMethods()
      
      if (result.success) {
        console.log('✅ Login iniciado exitosamente')
        // La redirección se maneja automáticamente
      } else {
        console.error('❌ Error iniciando login:', result.error)
        setError(result.error || 'Error iniciando login con Wix')
      }
    } catch (error) {
      console.error('❌ Error iniciando OAuth:', error)
      setError(error.message || 'Error inesperado')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🔐 Integración Wix OAuth</h1>
          <p>Inicia sesión con tu cuenta de Wix</p>
        </div>
        
        <div className="login-buttons">
          <button 
            onClick={handleWixLogin} 
            disabled={isLoading}
            className="wix-login-button"
          >
            {isLoading ? '🔄 Conectando...' : '🚀 Login con Wix OAuth'}
          </button>
        </div>
        
        {error && (
          <div className="error-message">
            <p>❌ {error}</p>
            <details>
              <summary>📋 Instrucciones para solucionar</summary>
              <ol>
                <li>Verifica que tu app esté configurada en <a href="https://dev.wix.com/dashboard" target="_blank" rel="noopener">Wix Developer Center</a></li>
                <li>Asegúrate de que el Client ID sea correcto</li>
                <li>Configura las Redirect URLs en tu app</li>
                <li>Habilita los scopes necesarios (offline_access, user.profile.read, user.email.read)</li>
                <li>Publica tu app o ponla en modo desarrollo</li>
                <li>Verifica que el backend esté ejecutándose en puerto 3001</li>
              </ol>
            </details>
          </div>
        )}
        
        <div className="login-info">
          <h3>💡 Información</h3>
          <ul>
            <li><strong>OAuth Real:</strong> Requiere app configurada en Wix</li>
            <li><strong>Backend:</strong> Requerido para obtener datos reales</li>
            <li><strong>Client ID:</strong> f69a901a-7beb-4279-a863-302c6c5518ce</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Login

