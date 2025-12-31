import { useState } from "react";
import api from "../services/api";

function AddCustomer() {
  const [formData, setFormData] = useState({ nom: "", prenom: "", email: "", identityNumber: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/customers", formData);
      alert("Client ajouté avec succès !");
      setFormData({ nom: "", prenom: "", email: "", identityNumber: "" }); // Reset
    } catch (err) {
      alert("Erreur lors de l'ajout (Email ou CIN déjà existant ?)");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-bank mb-4">Ajouter un nouveau Client</h2>
      <div className="card shadow-sm p-4">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Nom :</label>
            <input name="nom" className="form-control" value={formData.nom} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Prénom :</label>
            <input name="prenom" className="form-control" value={formData.prenom} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Email :</label>
            <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Numéro d'identité (CIN) :</label>
            <input name="identityNumber" className="form-control" value={formData.identityNumber} onChange={handleChange} required />
          </div>
          <button className="btn btn-primary w-100">Enregistrer Client</button>
        </form>
      </div>
    </div>
  );
}
export default AddCustomer;