import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

const Dashboard = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Obtener datos del usuario desde localStorage
    const userData = localStorage.getItem('wixUser')
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      // Redirigir al login si no hay datos de usuario
      navigate('/')
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('wixUser')
    localStorage.removeItem('wixAccessToken')
    localStorage.removeItem('wixRefreshToken')
    navigate('/')
  }

  if (!user) {
    return <div className="loading">Cargando...</div>
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>🎉 Dashboard - Integración Wix OAuth</h1>
        <button onClick={handleLogout} className="logout-button">
          Cerrar Sesión
        </button>
      </header>
      
      <div className="user-info">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
          {user.profile?.avatar && (
            <img 
              src={user.profile.avatar} 
              alt="Avatar" 
              style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid #007BFF' }}
            />
          )}
          <div>
            <h2>¡Bienvenido, {user.name}!</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Estado:</strong> {user.verified ? '✅ Verificado' : '⚠️ No verificado'}</p>
            {user.message && (
              <p style={{ color: '#28a745', fontWeight: 'bold' }}>
                {user.message}
              </p>
            )}
          </div>
        </div>
        
        <div className="user-details">
          <h3>📋 Información de la sesión:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <p><strong>ID de Usuario:</strong> {user.id}</p>
            <p><strong>Fuente:</strong> {user.source}</p>
            {user.sessionId && <p><strong>ID de Sesión:</strong> {user.sessionId}</p>}
            {user.loginTimestamp && (
              <p><strong>Fecha de Login:</strong> {new Date(user.loginTimestamp).toLocaleString('es-ES')}</p>
            )}
            {user.profile?.locale && <p><strong>Idioma:</strong> {user.profile.locale}</p>}
            {user.profile?.timezone && <p><strong>Zona horaria:</strong> {user.profile.timezone}</p>}
          </div>
        </div>
      </div>
      
      <div className="dashboard-content">
        <div className="card" style={{ backgroundColor: '#d4edda', border: '1px solid #c3e6cb' }}>
          <h3>🎯 Estado de la integración</h3>
          <p><strong>{user.status}</strong></p>
          {user.oauthCode && (
            <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
              <small><strong>Código OAuth recibido:</strong> {user.oauthCode}</small>
            </div>
          )}
        </div>
        
        {user.permissions && (
          <div className="card">
            <h3>🔐 Permisos otorgados</h3>
            <ul>
              {user.permissions.map((permission, index) => (
                <li key={index}>✅ {permission}</li>
              ))}
            </ul>
          </div>
        )}
        
        {user.tokensReceived && (
          <div className="card" style={{ backgroundColor: '#e7f3ff', border: '1px solid #b3d9ff' }}>
            <h3>🔑 Tokens recibidos</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <p><strong>Access Token:</strong> {user.tokensReceived.access_token}</p>
              <p><strong>Refresh Token:</strong> {user.tokensReceived.refresh_token}</p>
              {user.tokensReceived.expires_in && (
                <p><strong>Expira en:</strong> {user.tokensReceived.expires_in} segundos</p>
              )}
            </div>
          </div>
        )}
        
        {user.apiErrors && (
          <div className="card" style={{ backgroundColor: '#fff3cd', border: '1px solid #ffeaa7' }}>
            <h3>⚠️ Errores de API</h3>
            <ul>
              {user.apiErrors.map((error, index) => (
                <li key={index} style={{ color: '#856404' }}>❌ {error}</li>
              ))}
            </ul>
          </div>
        )}
        
        {user.note && (
          <div className="card" style={{ backgroundColor: '#f8f9fa', border: '1px solid #dee2e6' }}>
            <h3>📝 Nota</h3>
            <p>{user.note}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

