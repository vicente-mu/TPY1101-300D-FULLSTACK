import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Ruta raíz: te lleva por defecto al Login */}
        <Route path="/" element={<Login />} />
        
        {/* Ruta para el CRUD (Lista de usuarios) */}
        <Route path="/usuarios" element={<UserList />} />
        
        {/* Ruta para Crear un nuevo usuario */}
        <Route path="/usuarios/nuevo" element={<UserForm />} />
        
        {/* Ruta para Editar (recibe el ID del usuario como parámetro) */}
        <Route path="/usuarios/editar/:id" element={<UserForm />} />
        
        {/* Comodín: Si escriben cualquier otra cosa, redirige a Login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}