// import React from 'react'
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gray-100">
      <Outlet></Outlet>
    </div>
  );
};

export default AuthLayout;
