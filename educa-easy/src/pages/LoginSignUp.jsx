import React from "react";
import "../css/Login.css";

function LoginSignUp() {
  return (
    <div className="page-login">
      <div className="container">
        <div className="header">
          <div className="text">Cadastrar-se</div>
          <div className="underline"></div>
        </div>

        <div className="inputs">
          <div className="iputs">
            <div className="input">
              <input type="text" placeholder="Nome" />
            </div>
            <div className="input">
              <input type="email" placeholder="Email" />
            </div>
            <div className="input">
              <input type="password" placeholder="Senha" />
            </div>
          </div>
          <div className="forgot-password">
            Esqueceu a senha? <span>Clique aqui!</span>
          </div>
        </div>

        <div className="submit-container">
          <div className="submit">Cadastrar-se</div>
          <div className="submit">Entrar</div>
        </div>
      </div>
    </div>
  );
}

export default LoginSignUp;
