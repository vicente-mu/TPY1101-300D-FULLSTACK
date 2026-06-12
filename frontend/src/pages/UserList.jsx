import React from 'react';

export default function UserList() {
  // Datos falsos (mock) para ver cómo queda el diseño antes de conectar el backend
  const usuariosFalsos = [
    { id: 1, nombre: 'Alejandro Pérez', email: 'ale@mail.com', rol: 'Administrador' },
    { id: 2, nombre: 'María Gomez', email: 'maria@mail.com', rol: 'Usuario' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Gestión de Usuarios</h2>
        <button style={styles.btnCreate}>+ Nuevo Usuario</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr style={styles.thRow}>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Nombre</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Rol</th>
            <th style={styles.th}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuariosFalsos.map((user) => (
            <tr key={user.id} style={styles.tr}>
              <td style={styles.td}>{user.id}</td>
              <td style={styles.td}>{user.nombre}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>{user.rol}</td>
              <td style={styles.td}>
                <button style={styles.btnEdit}>Editar</button>
                <button style={styles.btnDelete}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}