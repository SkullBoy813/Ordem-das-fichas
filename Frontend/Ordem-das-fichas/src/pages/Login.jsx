import {use, userState, useState} from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const resposta = await api.post("/auth/login" , {
        email,
        senha,
      });

      localStorage.setItem("token", resposta.data.token);

      alert("Login realizado com sucesso!");
      navigate("/fichas"); // redireciona para a página de fichas
    } catch (erro) {
      console.error(erro);
      alert("Erro ao fazer login: " + (erro.response?.data?.msg || erro.message));
    }
  };

  return (
    <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "250px", margin: "0 auto" }}>
    <h2>Login</h2>
    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
    required
    />
    <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)}
    required />
    <button type="submit">Entrar</button>
    </form>
  );
}

export default Login;