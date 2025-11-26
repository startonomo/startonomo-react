import React, { useState } from "react";
import "../styles/pages/ForgotPassword.css";
import logo from "../assets/logo1.png";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  return (
    <div className="forgot-container">

      <div className="forgot-icon-area">
        <img src={logo} alt="Ícone" className="tools-icon" />
      </div>

      <div className="forgot-card">
        <p className="forgot-text">
          Esqueceu sua senha? Não tem problema. Nos informe seu endereço de e-mail e te enviaremos um link para redefinir a senha. Assim você poderá escolher uma nova senha para a sua conta.
        </p> 

        <form>
          <label className="forgot-label">E-mail</label>
          <input
            type="email"
            className="forgot-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="forgot-btn">
            Enviar
          </button>
        </form>
      </div>

      <div className="forgot-footer">
        Developed by 3rd AMS
      </div>
    </div>
  );
}

export default ForgotPassword;
