import { useState } from "react";
import api from "../services/api";

function ChangePassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }
    try {
      const params = new URLSearchParams();
      params.append('newPassword', password);
      
      await api.post("/auth/change-password", params);
      alert("Mot de passe modifié !");
      setPassword(""); setConfirm("");
    } catch (err) {
      alert("Erreur lors du changement de mot de passe.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-bank mb-4">Sécurité</h2>
      <div className="card shadow-sm p-4 border-warning">
        <h4 className="mb-3">Changer mon mot de passe</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Nouveau mot de passe :</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label>Confirmer :</label>
            <input type="password" className="form-control" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          </div>
          <button className="btn btn-warning w-100">Valider</button>
        </form>
      </div>
    </div>
  );
}
export default ChangePassword;