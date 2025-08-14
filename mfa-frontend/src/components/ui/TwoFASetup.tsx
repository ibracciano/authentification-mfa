import { useEffect, useState } from "react";
import { setup2FA } from "../../services/authApi";

// import React from 'react'
interface TwoFASetupProps {
  onSetupComplete: () => void;
}

interface ResponseData {
  qrCode: string; // URL to the QR code image
  secret: string; // Secret key for 2FA
}

const TwoFASetup = ({ onSetupComplete }: TwoFASetupProps) => {
  const [message, setMessage] = useState<string>("");
  const [response, setResponse] = useState<ResponseData>({} as ResponseData);
  const copyClipBoard = async () => {
    // Implement the logic to copy the QR code URL to clipboard
    await navigator.clipboard.writeText(response.secret); // Replace with actual QR code URL
    // This is a placeholder function
    setMessage("Clé secrete copiée dans le presse-papiers");
  };

  const fetchQRCode = async () => {
    // Implement the logic to fetch the QR code from the server
    const { data } = await setup2FA();
    console.log(data);
    // This is a placeholder function
    setResponse(data);
  };
  useEffect(() => {
    fetchQRCode();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-8 space-y-4 text-center bg-white rounded-lg shadow-md">
        {/* Titre */}
        <h2 className="text-2xl font-bold text-gray-800">
          Activer la vérification 2FA
        </h2>

        {/* Instruction */}
        <p className="text-gray-600">
          Scannez le code QR ci-dessous avec votre application
          d'authentification.
        </p>

        {/* Espace pour le Code QR */}
        <div className="flex justify-center my-6">
          <div className="p-2 bg-white border border-gray-300 rounded-lg d-inline-block">
            {/* NOTE: Remplacez le 'src' ci-dessous par l'URL de votre véritable code QR 
              généré par votre backend.
            */}
            <img src={response.qrCode} alt="qr-code" />
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Entrez le qrCode manuellement si vous ne pouvez pas le scanner :
          </p>
        </div>

        <div>
          {message && <p className="text-sm text-green-600 pb-3">{message}</p>}
          <input
            readOnly
            defaultValue=""
            value={response.secret}
            type="text"
            onClick={copyClipBoard}
            className="w-full px-3 py-2 text-gray-700 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={onSetupComplete}
            className="w-full px-4 py-2 mt-4 text-white bg-indigo-600 rounded hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {" "}
            Aller à la verification
          </button>
        </div>
      </div>
    </div>
  );
};

export default TwoFASetup;
