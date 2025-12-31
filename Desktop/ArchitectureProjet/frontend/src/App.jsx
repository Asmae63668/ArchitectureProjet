import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"; // Notre CSS Pro

import Login from "./pages/Login";
import Customers from "./pages/Customers";
import Accounts from "./pages/Accounts";
import Home from "./pages/Home";
import AddCustomer from "./pages/AddCustomer";
import AddAccount from "./pages/AddAccount";
import ChangePassword from "./pages/ChangePassword";

// On crée un composant "Layout" qui décide d'afficher la NavBar ou non
function MainLayout() {
  const location = useLocation();
  // On cache la navbar si on est sur "/" ou "/login"
  const hideNavBar = location.pathname === "/" || location.pathname === "/login";

  return (
    <>
      {!hideNavBar && <NavBar />}
      <div className={!hideNavBar ? "container mt-4" : ""}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/accounts" element={<Accounts />} />
           <Route path="/add-customer" element={<AddCustomer />} />
          <Route path="/add-account" element={<AddAccount />} />
          <Route path="/settings" element={<ChangePassword />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainLayout />
    </BrowserRouter>
  );
}

export default App;