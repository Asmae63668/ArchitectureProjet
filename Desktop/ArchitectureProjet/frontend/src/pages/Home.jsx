import { useNavigate } from "react-router-dom";
// Assure-toi d'avoir installé les icônes : npm install react-icons
import { FaUsers, FaWallet, FaExchangeAlt } from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-bank">Bienvenue sur eBank Pro</h1>
        <p className="lead text-muted">Votre espace de gestion bancaire sécurisé.</p>
      </div>

      <div className="row g-4">
        {/* Carte Clients */}
        <div className="col-md-4">
          <div className="card card-hover h-100 text-center p-4" onClick={() => navigate("/customers")}>
            <div className="card-body">
              <FaUsers size={50} className="text-primary mb-3" />
              <h3 className="card-title text-bank">Clients</h3>
              <p className="card-text text-muted">Gérer la liste des clients et leurs informations.</p>
              <button className="btn btn-outline-primary mt-2">Voir les Clients</button>
            </div>
          </div>
        </div>

        {/* Carte Comptes */}
        <div className="col-md-4">
          <div className="card card-hover h-100 text-center p-4" onClick={() => navigate("/accounts")}>
            <div className="card-body">
              <FaWallet size={50} className="text-success mb-3" />
              <h3 className="card-title text-bank">Comptes</h3>
              <p className="card-text text-muted">Consulter les soldes et historiques.</p>
              <button className="btn btn-outline-success mt-2">Consulter</button>
            </div>
          </div>
        </div>

        {/* Carte Virements */}
        <div className="col-md-4">
          <div className="card card-hover h-100 text-center p-4" onClick={() => navigate("/accounts")}>
            <div className="card-body">
              <FaExchangeAlt size={50} className="text-warning mb-3" />
              <h3 className="card-title text-bank">Virements</h3>
              <p className="card-text text-muted">Effectuer des transferts d'argent.</p>
              <button className="btn btn-outline-warning mt-2">Nouveau Virement</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;