import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/pages/Login.css";
import logo from "../assets/logo.png";
import backgroundImg from "../assets/background.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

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
        localStorage.setItem("token", data.token);
        navigate("/"); 
      } else {
        setError(data.error || "E-mail ou senha incorretos.");
      }
    } catch (err) {
      console.error(err);
      setError("Erro de conexão com o servidor.");
    }
  };

  const IconEye = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
  );

  const IconEyeOff = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
  );
  return (
    <div className="login-container">
      
      <div 
        className="login-left"
        style={{ backgroundImage: `url(${backgroundImg})` }}
      >
        <div className="overlay"></div>
        
        <div className="login-logo">
          <img src={logo} alt="Startônomo" className="logo-img" />
          <h2 className="fw-bold" style={{ letterSpacing: '2px' }}>STARTÔNOMO</h2>
        </div>
      </div>

      <div className="login-right">
        <div className="login-content">
          
          <div className="text-start mb-4">
            <h3 className="login-title">Acesso à Plataforma</h3>
            <div className="title-underline"></div>
          </div>

          {error && <div className="alert alert-danger py-2 mb-4" style={{fontSize: '0.9rem'}}>{error}</div>}

          <form onSubmit={handleLogin}>
        
            <div className="input-group-custom">
              <label className="label-on-border">E-mail</label>
              <input 
                type="email" 
                className="input-custom" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group-custom position-relative">
              <input
                type={showPassword ? "text" : "password"}
                className="input-custom"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingRight: '40px' }}
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "12px",
                  cursor: "pointer",
                  color: "#6c757d",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                {showPassword ? <IconEye /> : <IconEyeOff />}
              </span>
            </div>

            <div className="mb-4 mt-2">
              <a href="/forgot-password" className="forgot-link">Esqueceu a senha?</a>
            </div>

            <button type="submit" className="custom-orange-btn">
              Entrar
            </button>

            <div className="text-center">
              <small className="text-muted">
                Não tem uma conta? <a href="/register" className="register-link">Cadastre-se</a>
              </small>
            </div>
            
            <div className="text-center mt-5 text-muted small">
                Developed by 3rd AMS
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;