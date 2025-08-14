// import React from 'react'

import { useNavigate } from "react-router-dom";
import LoginForm from "../components/ui/LoginForm";
import { useSession } from "../context/SessionContext";

interface UserData {
  message: string;
  email: string;
  username: string;
  isMfaActive: boolean;
}

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useSession();

  const handleLoginSucces = async (userData: UserData) => {
    // console.log("Login successful:", userData);
    login(userData); // Call the login function from SessionContext
    if (!userData.isMfaActive) {
      navigate("/setup-2fa"); // Redirect to setup 2FA if not active
    } else {
      navigate("/verify-2fa"); // Redirect to home page if 2FA is active
    }
  };

  return (
    <div>
      <LoginForm onLoginSucces={handleLoginSucces} />
    </div>
  );
};

export default LoginPage;
