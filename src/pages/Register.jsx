import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/pages/Register.css";
import logo from "../assets/logo.png"; // logo

function Register() {
  const [isAutonomo, setIsAutonomo] = useState(true);

  return (
    <div className="register-container d-flex">
      {/* Lado esquerdo */}
      <div className="register-left d-flex flex-column justify-content-center align-items-center text-center text-white">
        <div className="overlay"></div>
        <div className="register-logo">
          <img src={logo} alt="Startônomo" className="logo-img" />
          <h2 className="mt-3">STARTÔNOMO</h2>
        </div>
      </div>

      {/* Lado direito */}
      <div className="register-right p-5">
        <h3 className="register-title mb-4">Cadastre-se</h3>

        <form className="row g-3">
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Primeiro nome" />
          </div>
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Último nome" />
          </div>

          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="CPF" />
          </div>
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="CEP" />
          </div>

          <div className="col-md-6">
            <input type="email" className="form-control" placeholder="E-mail" />
          </div>
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Celular" />
          </div>

          <div className="col-md-6">
            <input type="password" className="form-control" placeholder="Senha" />
          </div>
          <div className="col-md-6">
            <input type="password" className="form-control" placeholder="Confirmar senha" />
          </div>

          {/* Toggle */}
          <div className="col-12 d-flex align-items-center toggle-container mt-3">
            <div
              className={`toggle ${isAutonomo ? "right" : "left"}`}
              onClick={() => setIsAutonomo(!isAutonomo)}
            >
              <div className="circle"></div>
            </div>
            <span className={`ms-3 ${!isAutonomo ? "active" : ""}`}>Contratante</span>
            <span className={`ms-3 ${isAutonomo ? "active" : ""}`}>Autônomo</span>
          </div>

          {/* Campos extras se for Autônomo */}
          {isAutonomo && (
            <>
              <div className="col-md-6">
                <select className="form-select">
                  <option>Área de atuação</option>
                  <option>Construção Civil</option>
                  <option>Elétrica</option>
                  <option>Hidráulica</option>
                </select>
              </div>
              <div className="col-md-6">
                <select className="form-select">
                  <option>Região de atendimento</option>
                  <option>Zona Norte</option>
                  <option>Zona Sul</option>
                  <option>Zona Leste</option>
                  <option>Zona Oeste</option>
                </select>
              </div>
            </>
          )}

          <div className="col-12 mt-4 text-center">
            <button type="submit" className="btn btn-primary register-btn">
              Cadastrar
            </button>
          </div>

          <div className="col-12 text-center mt-3">
            <small>
              Já possui uma conta? <a href="/login">Entrar</a>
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

export default Register;