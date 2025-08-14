// import React from 'react'

import { useNavigate } from "react-router-dom";
import TwoFASetup from "../components/ui/TwoFASetup";

const Setup2FA = () => {
  const navigate = useNavigate();
  const onSetupComplete = () => {
    // Redirect to verify 2FA page after setup is complete
    navigate("/verify-2fa");
  };
  return (
    <div>
      <TwoFASetup onSetupComplete={onSetupComplete} />
    </div>
  );
};

export default Setup2FA;
