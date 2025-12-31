import axios from "axios";

// On crée une instance d'Axios configurée pour ton Backend
const api = axios.create({
  baseURL: "http://localhost:8080", // L'adresse de ton Backend Spring Boot
});

// INTERCEPTEUR : Le vigile du Frontend
// Avant chaque requête, il regarde si on a un token et l'ajoute
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jwtToken"); // On récupère le token stocké
    if (token) {
      config.headers["Authorization"] = "Bearer " + token; // On l'ajoute à l'en-tête
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;