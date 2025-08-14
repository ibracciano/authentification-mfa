// import React from "react";

import React, { useState } from "react";
import { reset2FA, verify2FA } from "../../services/authApi";
import type { VerifyData } from "../../pages/Verify2FA";

interface TwoFAVerificationProps {
  onVerifySuccess: (data: VerifyData) => void; // Callback pour la réussite de la vérification
  onResetSucces: (data: VerifyData) => void; // Callback pour la réinitialisation
}
const TwoFAVerification: React.FC<TwoFAVerificationProps> = ({
  onVerifySuccess,
  onResetSucces,
}) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleTokenVerification = async (e: React.FormEvent) => {
    e.preventDefault();

    // console.log("otop:", otp);
    // Simulate OTP verification logic
    if (otp.length !== 6 || isNaN(Number(otp))) {
      setError("Le code doit être un nombre à 6 chiffres.");
      return;
    }
    try {
      const { data } = await verify2FA(otp); // Assume verifyOtp is a function that verifies the OTP
      // console.log("Verification data:", data);
      setError(""); // Clear any previous error
      setOtp(""); // Clear the OTP input
      onVerifySuccess(data); // Call the success callback
    } catch (error) {
      console.error("Erreur lors de la vérification du code:", error);
      setError("Erreur lors de la vérification du code. Veuillez réessayer.");
      setOtp(""); // Clear the OTP input
    }
  };

  const handleReset = async () => {
    try {
      const { data } = await reset2FA(); // Assume this resets the 2FA setup
      // console.log("Réinitialisation de la 2FA réussie:", data);
      onResetSucces(data); // Call the reset success callback
      setOtp(""); // Clear the OTP input
      setError(""); // Clear any previous error
    } catch (error) {
      console.error("Erreur lors de la réinitialisation de la 2FA:", error);
      setError(
        "Erreur lors de la réinitialisation de la 2FA. Veuillez réessayer."
      );
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Valider le code TOTP
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Veuillez saisir le code à 6 chiffres (OTP) pour vérifier
            l'authentification 2FA.
          </p>
        </div>

        <form onSubmit={handleTokenVerification} className="space-y-6">
          <div>
            <label
              htmlFor="totp"
              className="block text-sm font-medium text-gray-700"
            >
              Code TOTP
            </label>
            <input
              id="totp"
              name="totp"
              type="text"
              inputMode="numeric" // Affiche un clavier numérique sur mobile
              maxLength={6} // Limite la saisie à 6 caractères
              pattern="\d{6}" // Valide que ce sont bien 6 chiffres
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Saisissez votre code TOTP"
            />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Vérifier le code
            </button>
          </div>

          <div>
            <button
              onClick={handleReset}
              type="button" // Important pour ne pas soumettre le formulaire
              className="w-full px-4 py-2 font-medium text-white bg-gray-600 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Réinitialiser la 2FA
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TwoFAVerification;
