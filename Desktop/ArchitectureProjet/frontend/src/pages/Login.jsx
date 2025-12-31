import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { FaUniversity, FaUser, FaLock } from "react-icons/fa"; // Ajout d'icônes

function Login() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("1234");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Logique existante (Ne pas toucher, ça marche !)
      const params = new URLSearchParams();
      params.append('username', username);
      params.append('password', password);

      const response = await api.post("/auth/login", params, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });

      if (response.data.accessToken) {
        const token = response.data.accessToken;
        localStorage.setItem("jwtToken", token);
        api.defaults.headers.common['Authorization'] = 'Bearer ' + token;
        // alert("Connexion réussie !"); // On peut enlever l'alerte pour faire plus fluide
        navigate("/home");
      } else {
        alert("Erreur : Pas de token reçu.");
      }

    } catch (error) {
      console.error("Erreur Login:", error);
      alert("Identifiants incorrects. Essayez admin/1234");
    }
  };

  return (
    <div className="login-background">
      <div className="login-card">
        
        {/* En-tête avec Icône */}
        <div className="text-center mb-4">
          <div className="login-icon">
            <FaUniversity />
          </div>
          <h2 className="fw-bold text-dark">Espace Sécurisé</h2>
          <p className="text-muted">Authentification eBank Pro</p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleLogin}>
          
          {/* Champ Identifiant */}
          <div className="mb-4">
            <label className="form-label fw-bold text-secondary">Identifiant</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <FaUser className="text-muted"/>
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder="Votre login (ex: admin)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          {/* Champ Mot de passe */}
          <div className="mb-4">
            <label className="form-label fw-bold text-secondary">Mot de passe</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <FaLock className="text-muted"/>
              </span>
              <input
                type="password"
                className="form-control border-start-0 ps-0"
                placeholder="Votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="d-flex justify-content-between mb-4">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="remember" />
              <label className="form-check-label text-muted small" htmlFor="remember">Se souvenir de moi</label>
            </div>
            <a href="#" className="text-decoration-none small text-bank">Mot de passe oublié ?</a>
          </div>

          {/* Bouton Pro */}
          <button type="submit" className="btn btn-pro w-100 py-3 text-uppercase fw-bold shadow-sm">
            Se connecter
          </button>
        </form>

      </div>
    </div>
  );
}

export default Login;