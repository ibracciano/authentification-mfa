import { createBrowserRouter } from "react-router-dom";
export { LoginPage } from "../pages/LoginPage";
export { HomePage } from "../pages/HomePage";
export { Verify2FA } from "../pages/Verify2FA";
import { Setup2FA } from "../pages/Verify2FA";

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
        element: <ProtectedRoute></ProtectedRoute>,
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

export default router;
