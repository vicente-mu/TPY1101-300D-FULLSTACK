import React from 'react';

export default function UserList() {
  // Datos falsos (mock data) para visualizar el diseño en el navegador
  const usuariosFalsos = [
    { id: 1, nombre: 'Alejandro Pérez', email: 'ale@mail.com', rol: 'Administrador' },
    { id: 2, nombre: 'María Gomez', email: 'maria@mail.com', rol: 'Usuario' },
    { id: 3, nombre: 'Carlos Días', email: 'carlos@mail.com', rol: 'Usuario' }
  ];

  const handleEliminar = (id) => {
    const confirmar = window.confirm(`¿Estás seguro de eliminar al usuario con ID: ${id}?`);
    if (confirmar) {
      console.log(`Eliminando usuario con ID: ${id}`);
      // Aquí irá la petición DELETE al backend en el futuro
    }
  };

  return (
    <div className="crud-container">
      <div className="crud-header">
        <h2>Gestión de Usuarios</h2>
        <button className="btn-create" onClick={() => console.log('Ir a crear usuario')}>
          + Nuevo Usuario
        </button>
      </div>

      <table className="crud-table">
        <thead>
          <tr>
            <th className="crud-th">ID</th>
            <th className="crud-th">Nombre</th>
            <th className="crud-th">Email</th>
            <th className="crud-th">Rol</th>
            <th className="crud-th">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuariosFalsos.map((user) => (
            <tr key={user.id} className="crud-tr">
              <td className="crud-td">{user.id}</td>
              <td className="crud-td">{user.nombre}</td>
              <td className="crud-td">{user.email}</td>
              <td className="crud-td">{user.rol}</td>
              <td className="crud-td">
                <button 
                  className="btn-edit" 
                  onClick={() => console.log(`Editar usuario: ${user.id}`)}
                >
                  Editar
                </button>
                <button 
                  className="btn-delete" 
                  onClick={() => handleEliminar(user.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}