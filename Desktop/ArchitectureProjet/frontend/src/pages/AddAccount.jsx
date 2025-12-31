import { useState } from "react";
import api from "../services/api";

function AddAccount() {
  const [customerId, setCustomerId] = useState("");
  const [balance, setBalance] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Le backend attend des paramètres URL (RequestParam)
      const params = new URLSearchParams();
      params.append('balance', balance);
      params.append('overDraft', 0); // Découvert par défaut 0
      params.append('customerId', customerId);

      const response = await api.post("/accounts", params);
      alert("Compte créé avec succès ! RIB : " + response.data.id);
    } catch (err) {
      alert("Erreur : Client introuvable ou problème serveur.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-bank mb-4">Ouvrir un Compte Bancaire</h2>
      <div className="card shadow-sm p-4">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>ID du Client (ex: 1, 2...) :</label>
            <input type="number" className="form-control" value={customerId} onChange={(e) => setCustomerId(e.target.value)} required />
            <small className="text-muted">Vous pouvez trouver l'ID dans la liste des clients.</small>
          </div>
          <div className="mb-3">
            <label>Solde Initial (DH) :</label>
            <input type="number" className="form-control" value={balance} onChange={(e) => setBalance(e.target.value)} required />
          </div>
          <button className="btn btn-success w-100">Créer le Compte</button>
        </form>
      </div>
    </div>
  );
}
export default AddAccount;