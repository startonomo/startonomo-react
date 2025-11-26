import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/pages/Register.css"; 
import logo from "../assets/logo.png";
import backgroundImg from "../assets/background.png"; 
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    cep: "",
    cpf: "",
    password: "",
    phone: "",
    confirmPassword: ""
  });

  const [userType, setUserType] = useState(1); 
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError("As senhas não conferem.");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
        password_confirmation: formData.confirmPassword,
        cpf: formData.cpf,
        user_type_id: userType,
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        navigate("/login");
      } else {
        if (data.errors) {
          const firstError = Object.values(data.errors).flat()[0];
          setError(firstError);
        } else {
          setError(data.message || "Erro ao cadastrar. Verifique os dados.");
        }
      }
    } catch (err) {
      console.error(err);
      setError("Erro de conexão com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  const IconEye = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
  );

  const IconEyeOff = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
  );

  return (
    <div className="register-container">
      
      <div className="register-left" style={{ backgroundImage: `url(${backgroundImg})` }}>
        <div className="overlay"></div>
        <div className="register-logo">
          <img src={logo} alt="Startônomo" style={{ maxWidth: "120px", marginBottom: "1rem" }} />
          <h2 className="fw-bold" style={{ letterSpacing: "2px" }}>STARTÔNOMO</h2>
        </div>
      </div>

      <div className="register-right">
        <div className="register-content">
          
          <h3 className="register-title">Cadastre-se</h3>
          <div className="title-underline"></div>

          {error && <div className="alert alert-danger py-2 mb-3 small">{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="row g-3">
              
              <div className="col-md-6">
                <input type="text" className="input-custom" placeholder="Primeiro nome" name="firstName" value={formData.firstName} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input type="email" className="input-custom" placeholder="E-mail" name="email" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="col-md-6">
                <input type="text" className="input-custom" placeholder="Último nome" name="lastName" value={formData.lastName} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input type="text" className="input-custom" placeholder="CEP" name="cep" value={formData.cep} onChange={handleChange} />
              </div>

              <div className="col-md-6">
                <input type="text" className="input-custom" placeholder="CPF" name="cpf" value={formData.cpf} onChange={handleChange} required />
              </div>
              <div className="col-md-6 position-relative">
                <input 
                  type={showPassword ? "text" : "password"} className="input-custom" placeholder="Senha"
                  name="password" value={formData.password} onChange={handleChange} required 
                  style={{paddingRight: '40px'}}
                />
                <span onClick={() => setShowPassword(!showPassword)} 
                      style={{position: "absolute", right: "25px", top: "12px", cursor: "pointer", color:"#888"}}>
                   {showPassword ? <IconEye /> : <IconEyeOff />}
                </span>
              </div>

              <div className="col-md-6">
                <input type="text" className="input-custom" placeholder="Celular" name="phone" value={formData.phone} onChange={handleChange} />
              </div>
              <div className="col-md-6 position-relative">
                <input 
                  type={showConfirm ? "text" : "password"} className="input-custom" placeholder="Confirmar senha"
                  name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required 
                  style={{paddingRight: '40px'}}
                />
                <span onClick={() => setShowConfirm(!showConfirm)} 
                      style={{position: "absolute", right: "25px", top: "12px", cursor: "pointer", color:"#888"}}>
                   {showConfirm ? <IconEye /> : <IconEyeOff />}
                </span>
              </div>

            </div>

            <div className="user-type-selection mt-4">
              
              <div className={`toggle-item ${userType === 1 ? 'active' : ''}`} onClick={() => setUserType(1)}>
                <div className="toggle-switch"><div className="toggle-circle"></div></div>
                <span className="toggle-label">Contratante</span>
              </div>

              <div className={`toggle-item ${userType === 2 ? 'active' : ''}`} onClick={() => setUserType(2)}>
                <div className="toggle-switch"><div className="toggle-circle"></div></div>
                <span className="toggle-label">Autônomo</span>
              </div>

            </div>

            <div className="text-center mt-4">
              <button type="submit" className="custom-orange-btn" disabled={loading}>
                {loading ? "Cadastrando..." : "Cadastrar"}
              </button>
            </div>

            <div className="text-center mt-3">
              <small className="text-muted">
                Já possui uma conta? <a href="/login" style={{color: "#e07b00", textDecoration: "none", fontWeight: "500"}}>Entrar</a>
              </small>
            </div>

            <div className="text-center mt-5 text-muted small">Developed by 3rd AMS</div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;