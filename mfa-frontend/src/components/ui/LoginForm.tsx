/* eslint-disable @typescript-eslint/no-explicit-any */
import { LucideEye, LucideEyeClosed } from "lucide-react";
import React, { useState } from "react";
import { loginUser, registerUser } from "../../services/authApi";

interface LoginFormProps {
  onLoginSucces: (userData: any) => void; // Define the type of userData as needed
}

const LoginForm: React.FC<LoginFormProps> = ({ onLoginSucces }) => {
  const [typePassword, setTypePassword] = useState<string>("password");
  const [typePasswordConfirm, setTypePasswordConfirm] =
    useState<string>("password");
  const [isRegister, setIsRegister] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleRegister = async (event: React.FormEvent) => {
    event.preventDefault();
    // Handle form submission logic here
    // console.log("Form submitted");
    try {
      const { data } = await registerUser({
        email,
        username,
        password,
      });
      // console.log(data.message);
      setMessage(data.message);
      setError(null);
      setEmail("");
      setUsername("");
      setPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      console.error("Registration error:", error);
      setError(
        error.response?.data?.message ||
          "Une erreur s'est produite lors de l'inscription."
      );
      setMessage(null);
    }
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    // Handle form submission logic here
    // console.log("Form submitted");
    try {
      const { data } = await loginUser({
        email,
        password,
      });
      // console.log("response :", data);
      setMessage(data.message);
      setError(null);
      setEmail("");
      setPassword("");
      onLoginSucces(data); // Call the onLoginSucces callback with user data

      // Redirect to home page or perform other actions
    } catch (error: any) {
      console.error("Login error:", error);
      setMessage(null);
      setError(
        error.response?.data?.message ||
          "Une erreur s'est produite lors de la connexion."
      );
    }
  };

  const togglePasswordVisibility = () => {
    setTypePassword((prev) => (prev === "password" ? "text" : "password"));
  };
  const togglePasswordConfirmVisibility = () => {
    setTypePasswordConfirm((prev) =>
      prev === "password" ? "text" : "password"
    );
  };

  const toggleForm = () => {
    setIsRegister(!isRegister);
    setError(null);
    setMessage(null);
    setEmail("");
    setUsername("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          {isRegister ? "Créer un compte" : "Connexion"}
        </h2>

        {/* Formulaire de Connexion */}
        {!isRegister && (
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Adresse e-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="vous@exemple.com"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={`${typePassword === "password" ? "password" : "text"}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder={`${
                    typePassword === "password" ? "********" : "mot de passe"
                  }`}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                >
                  {typePassword === "password" ? (
                    <LucideEye color="lightGray" />
                  ) : (
                    <LucideEyeClosed color="lightGray" />
                  )}
                </button>
              </div>
            </div>
            {error && (
              <div className="bg-red-500/40 border-1 border-red-500 text-center py-1.5 rounded-md font-bold text-white text-sm">
                {error}
              </div>
            )}
            {message && (
              <div className="bg-green-500/40 border-1 border-green-500 text-center py-1.5 rounded-md font-bold text-white text-sm">
                {message}
              </div>
            )}
            <div>
              <button
                type="submit"
                className="w-full px-4 py-2 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Se connecter
              </button>
            </div>
          </form>
        )}

        {/* Formulaire d'Inscription */}
        {isRegister && (
          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="text-sm font-medium text-gray-700"
              >
                Nom d'utilisateur
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Votre nom d'utilisateur"
              />
            </div>
            <div>
              <label
                htmlFor="register-email"
                className="text-sm font-medium text-gray-700"
              >
                Adresse e-mail
              </label>
              <input
                id="register-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="vous@exemple.com"
              />
            </div>
            <div>
              <label
                htmlFor="register-password"
                className="text-sm font-medium text-gray-700"
              >
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="register-password"
                  name="password"
                  type={`${typePassword === "password" ? "password" : "text"}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder={`${
                    typePassword === "password" ? "********" : "mot de passe"
                  }`}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                >
                  {typePassword === "password" ? (
                    <LucideEye color="lightGray" />
                  ) : (
                    <LucideEyeClosed color="lightGray" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <label
                htmlFor="confirm-password"
                className="text-sm font-medium text-gray-700"
              >
                Confirmer le mot de passe
              </label>
              <div className="relative">
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type={`${
                    typePasswordConfirm === "password" ? "password" : "text"
                  }`}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder={`${
                    typePasswordConfirm === "password"
                      ? "********"
                      : "Confirmer mot de passe"
                  }`}
                />
                <button
                  type="button"
                  onClick={togglePasswordConfirmVisibility}
                  className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                >
                  {typePasswordConfirm === "password" ? (
                    <LucideEye color="lightGray" />
                  ) : (
                    <LucideEyeClosed color="lightGray" />
                  )}
                </button>
              </div>
            </div>
            {error && (
              <div className="bg-red-500/40 border-1 border-red-500 text-center py-1.5 rounded-md font-bold text-white text-sm">
                {error}
              </div>
            )}
            {message && (
              <div className="bg-green-500/40 border-1 border-green-500 text-center py-1.5 rounded-md font-bold text-white text-sm">
                {message}
              </div>
            )}
            <div>
              <button
                type="submit"
                className="w-full px-4 py-2 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                S'inscrire
              </button>
            </div>
          </form>
        )}

        {/* Bouton pour basculer */}
        <div className="text-sm text-center">
          <button
            onClick={toggleForm}
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            {isRegister
              ? "Vous avez déjà un compte ? Connectez-vous"
              : "Vous n'avez pas de compte ? Inscrivez-vous"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
