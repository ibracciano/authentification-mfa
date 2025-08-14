// import React from 'react'
export interface VerifyData {
  message: string;
  token: string;
}

import { useNavigate } from "react-router-dom";
import TwoFAVerification from "../components/ui/TwoFAVerification";

const Verify2FA = () => {
  const navigate = useNavigate();

  const handleVerification = (data: VerifyData) => {
    // Redirect to home page after successful verification
    if (data) {
      navigate("/");
    }
  };
  const handleReset = (data: VerifyData) => {
    // Handle reset logic here, e.g., redirect to setup 2FA
    if (data) {
      navigate("/setup-2fa");
    }
  };
  return (
    <TwoFAVerification
      onVerifySuccess={handleVerification}
      onResetSucces={handleReset}
    />
  );
};

export default Verify2FA;
