import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/pages/Login.css";
import logo from "../assets/logo.png";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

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

        <form className="row g-3">

          <div className="col-12">
            <label className="form-label login-label">E-mail</label>
            <input type="email" className="form-control" placeholder="E-mail" />
          </div>

          <div className="col-12 position-relative">
            <label className="form-label login-label">Senha</label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Senha"
            />

            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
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