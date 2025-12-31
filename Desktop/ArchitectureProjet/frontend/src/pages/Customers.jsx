import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // <--- 1. Import nécessaire
import api from "../services/api";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate(); // <--- 2. Initialisation de la navigation

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await api.get("/customers");
        setCustomers(response.data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les clients (Êtes-vous connecté ?)");
      }
    };
    fetchCustomers();
  }, []);

  // Fonction pour aller vers la page des comptes
  const handleAccountsClick = () => {
      navigate("/accounts"); // <--- 3. L'action de navigation
  };

  return (
    <div className="container mt-4">
      <h2>Liste des Clients</h2>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table table-striped table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>CIN</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.nom}</td>
              <td>{customer.prenom}</td>
              <td>{customer.email}</td>
              <td>{customer.identityNumber}</td>
              <td>
                {/* 4. On attache l'action au bouton */}
                <button 
                    onClick={handleAccountsClick} 
                    className="btn btn-success btn-sm"
                >
                    Comptes
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;