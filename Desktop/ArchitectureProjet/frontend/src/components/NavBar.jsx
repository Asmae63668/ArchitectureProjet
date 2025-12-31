import { Link, useNavigate } from "react-router-dom";
import { FaUniversity, FaUsers, FaWallet, FaSignOutAlt, FaHome, FaUserPlus, FaPlusCircle, FaCog } from "react-icons/fa"; 
import { jwtDecode } from "jwt-decode"; // <--- Import Important

function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("jwtToken");
  
  let isAgent = false;
  if (token) {
    try {
      const decoded = jwtDecode(token);
      // On vérifie si le rôle contient AGENT
      isAgent = decoded.scope.includes("AGENT");
    } catch (e) {
      console.error("Erreur token", e);
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom py-3">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/home">
          <FaUniversity className="me-2" size={24}/> eBank Pro
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item"><Link className="nav-link mx-2" to="/home"><FaHome /> Accueil</Link></li>
            
            {/* Tout le monde peut voir ça */}
            <li className="nav-item"><Link className="nav-link mx-2" to="/customers"><FaUsers /> Clients</Link></li>
            <li className="nav-item"><Link className="nav-link mx-2" to="/accounts"><FaWallet /> Comptes</Link></li>

            {/* SEULEMENT POUR L'AGENT */}
            {isAgent && (
              <>
                <li className="nav-item"><Link className="nav-link mx-2 text-warning" to="/add-customer"><FaUserPlus /> +Client</Link></li>
                <li className="nav-item"><Link className="nav-link mx-2 text-warning" to="/add-account"><FaPlusCircle /> +Compte</Link></li>
              </>
            )}

            {/* Menu Paramètres (Changer MDP) */}
            <li className="nav-item dropdown">
               <Link className="nav-link mx-2" to="/settings"><FaCog /> Sécurité</Link>
            </li>
            
            <li className="nav-item ms-3">
              <button onClick={handleLogout} className="btn btn-outline-light btn-sm d-flex align-items-center">
                <FaSignOutAlt className="me-1"/> Déco
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default NavBar;