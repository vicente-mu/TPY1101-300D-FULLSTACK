import React, { useState } from 'react';

export default function UserForm() {
  // Estado inicial del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    rol: 'Usuario' // Valor por defecto para el select
  });

  // Manejador genérico para actualizar el estado cuando el usuario escribe
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Enviando datos a Spring Boot:', formData);
    // Aquí irá la petición POST (crear) o PUT (editar) en el futuro
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="login-title">Registrar Usuario</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nombre Completo</label>
            <input 
              type="text" 
              name="nombre"
              className="form-input"
              value={formData.nombre} 
              onChange={handleChange}
              placeholder="Ej. Juan Pérez"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Correo Electrónico</label>
            <input 
              type="email" 
              name="email"
              className="form-input"
              value={formData.email} 
              onChange={handleChange}
              placeholder="juan@correo.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Rol del Sistema</label>
            <select 
              name="rol" 
              className="form-input"
              value={formData.rol} 
              onChange={handleChange}
            >
              <option value="Usuario">Usuario Estándar</option>
              <option value="Administrador">Administrador</option>
            </select>
          </div>

          <div className="form-btn-group">
            <button 
              type="button" 
              className="btn-cancel" 
              onClick={() => console.log('Cancelar y regresar')}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-save">
              Guardar Usuario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}