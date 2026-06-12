import React, { useState } from 'react';

export default function UserForm() {
  const [formData, setFormData] = useState({ nombre: '', email: '', rol: 'Usuario' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Guardando usuario:', formData);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Guardar Usuario</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre Completo</label>
            <input 
              type="text" 
              name="nombre"
              value={formData.nombre} 
              onChange={handleChange}
              style={styles.input} 
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo Electrónico</label>
            <input 
              type="email" 
              name="email"
              value={formData.email} 
              onChange={handleChange}
              style={styles.input} 
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Rol del Sistema</label>
            <select name="rol" value={formData.rol} onChange={handleChange} style={styles.input}>
              <option value="Usuario">Usuario Estándar</option>
              <option value="Administrador">Administrador</option>
            </select>
          </div>
          <div style={styles.btnGroup}>
            <button type="button" style={styles.btnCancel}>Cancelar</button>
            <button type="submit" style={styles.btnSave}>Guardar Cambios</button>
          </div>
        </form>
      </div>
    </div>
  );
}