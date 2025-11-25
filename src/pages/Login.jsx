import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/pages/Login.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom"; // Import para navegar entre telas

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  
  // 1. Variáveis para guardar o texto digitado
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // 2. Função de Login (Agora dentro do componente!)
  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // Limpa erro antigo

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Login realizado com sucesso!");
        
        // Salva o token
        localStorage.setItem("token", data.token);
        
        // Redireciona para a Home
        alert("Login realizado com sucesso!");
        navigate("/home"); 
      } else {
        // Mostra o erro que veio do Laravel ou um genérico
        setError(data.error || "E-mail ou senha incorretos.");
      }
    } catch (err) {
      console.error(err);
      setError("Erro de conexão com o servidor.");
    }
  };

  return (
    <div className="login-container d-flex">
      {/* Lado esquerdo */}
      <div className="login-left d-flex flex-column justify-content-center align-items-center text-center text-white">
        <div className="overlay"></div>
        <div className="login-logo">
          <img src={logo} alt="Startônomo" className="logo-img" />
          <h2 className="mt-3">STARTÔNOMO</h2>
        </div>
      </div>

      {/* Lado direito */}
      <div className="login-right p-5">
        <h3 className="login-title mb-4">Acesso à Plataforma</h3>

        {/* Exibe mensagem de erro se houver falha */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Adicionado onSubmit aqui */}
        <form className="row g-3" onSubmit={handleLogin}>

          <div className="col-12">
            <label className="form-label login-label">E-mail</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="E-mail"
              // Conectando o input com a variável
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="col-12 position-relative">
            <label className="form-label login-label">Senha</label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Senha"
              // Conectando o input com a variável
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              style={{ cursor: "pointer" }} 
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <div className="col-12 mt-2">
            <a href="/forgot-password" className="forgot-link">
              Esqueceu a senha?
            </a>
          </div>

          <div className="col-12 mt-4 text-center">
            <button type="submit" className="btn btn-primary login-btn">
              Entrar
            </button>
          </div>

          <div className="col-12 text-center mt-3">
            <small>
              Não tem uma conta? <a href="/register">Cadastre-se</a>
            </small>
          </div>
        </form>

        <footer className="text-center mt-4 text-muted small">
          Developed by 3rd AMS
        </footer>
      </div>
    </div>
  );
}

export default Login;