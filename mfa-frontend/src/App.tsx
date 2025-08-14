// import React from "react";
import { RouterProvider } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Setup2FA from "./pages/Setup2FA";
import Verify2FA from "./pages/Verify2FA";
import HomePage from "./pages/HomePage";
import AuthLayout from "./layout/AuthLayout";
import ProtectedRoute from "./components/ui/ProtectedRoute";
import { SessionProvider } from "./context/SessionContext";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout></AuthLayout>,
      errorElement: <div>Error Page</div>,
      children: [
        {
          path: "login",
          element: <LoginPage />,
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "",
              element: <HomePage />,
            },

            {
              path: "setup-2fa",
              element: <Setup2FA />,
            },
            {
              path: "verify-2fa",
              element: <Verify2FA />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <div>
      <SessionProvider>
        <RouterProvider router={router} />
      </SessionProvider>
    </div>
  );
};

export default App;
