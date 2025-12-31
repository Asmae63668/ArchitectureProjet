import { useState } from "react";
import api from "../services/api";

function Accounts() {
  const [accountId, setAccountId] = useState("");
  const [account, setAccount] = useState(null);
  const [operations, setOperations] = useState([]);
  const [error, setError] = useState(null);

  // Variables pour le virement
  const [amount, setAmount] = useState(0);
  const [toAccount, setToAccount] = useState("");
  const [description, setDescription] = useState("");

  // Fonction pour chercher le compte (Rafraichir)
  const loadAccount = async () => {
    try {
        const responseAccount = await api.get(`/accounts/${accountId}`);
        setAccount(responseAccount.data);
        const responseOps = await api.get(`/accounts/${accountId}/operations`);
        setOperations(responseOps.data);
        setError(null);
    } catch (err) {
        setAccount(null);
        setOperations([]);
        setError("Compte introuvable !");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadAccount();
  };

  // Fonction pour faire le virement
  const handleTransfer = async (e) => {
    e.preventDefault();
    try {
        const data = {
            accountSource: accountId,
            accountDestination: toAccount,
            amount: amount,
            description: description
        };

        // Appel au backend
        await api.post("/accounts/transfer", data);
        
        alert("Virement effectué avec succès !");
        
        // On rafraichit la page pour voir le nouveau solde et l'opération
        loadAccount(); 
        
        // On vide les champs
        setAmount(0);
        setToAccount("");
        setDescription("");

    } catch (err) {
        console.error(err);
        alert("Erreur lors du virement (Solde insuffisant ou compte introuvable)");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Consultation de Compte</h2>
      
      {/* Barre de recherche */}
      <form onSubmit={handleSearch} className="d-flex mb-4 gap-2">
        <input 
            type="text" 
            className="form-control" 
            placeholder="Saisir l'ID du compte (ex: c2499...)"
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
        />
        <button className="btn btn-primary">Rechercher</button>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Affichage du Solde */}
      {account && (
          <div className="card mb-4 border-info">
              <div className="card-header bg-info text-white">
                  Informations du Compte
              </div>
              <div className="card-body">
                  <h3 className="text-end text-info">Solde : {account.balance} DH</h3>
                  <p>Client : <strong>{account.customer?.nom} {account.customer?.prenom}</strong></p>
              </div>
          </div>
      )}

      {/* Formulaire de Virement */}
      {account && (
          <div className="card mb-4 border-success">
              <div className="card-header bg-success text-white">Nouveau Virement</div>
              <div className="card-body">
                  <form onSubmit={handleTransfer}>
                      <div className="mb-3">
                          <label>Compte Destinataire (ID) :</label>
                          <input type="text" className="form-control" 
                                 value={toAccount} onChange={(e) => setToAccount(e.target.value)} required />
                      </div>
                      <div className="mb-3">
                          <label>Montant :</label>
                          <input type="number" className="form-control" 
                                 value={amount} onChange={(e) => setAmount(e.target.value)} required />
                      </div>
                      <div className="mb-3">
                          <label>Motif :</label>
                          <input type="text" className="form-control" 
                                 value={description} onChange={(e) => setDescription(e.target.value)} />
                      </div>
                      <button className="btn btn-success w-100">Valider le virement</button>
                  </form>
              </div>
          </div>
      )}

      {/* Tableau des Opérations */}
      {account && (
        <>
            <h4>Historique des opérations</h4>
            <table className="table table-bordered table-hover">
                <thead className="table-light">
                    <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Montant</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody>
                    {operations.map(op => (
                        <tr key={op.id}>
                            <td>{new Date(op.operationDate).toLocaleString()}</td>
                            <td>{op.type}</td>
                            <td className={op.type === 'CREDIT' ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                                {op.type === 'DEBIT' ? '-' : '+'}{op.amount} DH
                            </td>
                            <td>{op.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
      )}
    </div>
  );
}

export default Accounts;