// import React from 'react'

import { useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import { logoutUser } from "../services/authApi";

const HomePage = () => {
  const navigate = useNavigate(); // Assuming you have a useNavigate hook from react-router-dom
  const { user, logout } = useSession(); // Assuming useSession provides user and logout function

  const handleLogout = async () => {
    try {
      const { data } = await logoutUser(); // Appel de la fonction de déconnexion
      console.log("Déconnexion réussie :", data);
      logout(data); // Appel de la fonction de déconnexion du contexte
      navigate("/login"); // Redirection vers la page de connexion après la déconnexion
    } catch (error) {
      console.error("Erreur lors de la déconnexion :", error);
      // Vous pouvez gérer l'erreur ici, par exemple en affichant un message à l'utilisateur
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900">
          {/* On utilise le nom de l'utilisateur provenant du contexte */}
          Bienvenue, {user?.username || "utilisateur"} !
        </h2>

        <p className="mt-2 text-gray-700">
          Vous vous êtes connecté et avez vérifié votre 2FA avec succès.
        </p>

        <div className="mt-6">
          <button
            onClick={handleLogout} // On lie la fonction de déconnexion du contexte
            className="px-5 py-2 font-semibold text-white bg-red-500 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
