import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home"; // Importando a Home

// 1. Componente que protege a rota
// Se tiver token, mostra o site. Se não, chuta pro Login.
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  
  // Se token existir, retorna a tela (children). Senão, redireciona.
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 2. Rota Raiz (/) agora mostra a Home, mas protegida */}
        <Route 
          path="/" 
          element={
            <PrivateRoute>
              <Home /> 
            </PrivateRoute>
          } 
        />

        {/* Telas Públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;