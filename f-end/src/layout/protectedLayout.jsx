import { Outlet, Navigate } from "react-router-dom";
import { useMainContext } from "../context/MainContext";

const ProtectedLayout = () => {
  const { user } = useMainContext();

    console.log("ProtectedLayout User:", user);
  if (!user) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default ProtectedLayout;