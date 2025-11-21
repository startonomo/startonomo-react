import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/Login.css"; 

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <div className="login-container">
      <h1 className="login-title">Redefinir Senha</h1>

      <form className="login-form">
        <input
          type="password"
          placeholder="Nova senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirmar senha"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button className="login-button">Salvar nova senha</button>

        <Link to="/login" className="login-link">
          Voltar ao login
        </Link>
      </form>
    </div>
  );
}

export default ResetPassword;