// components/PrivateRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isTokenValid } from "../utils/auth";

const PrivateRoute = () => {
  const location = useLocation();
  return isTokenValid() ? <Outlet /> : <Navigate to="/auth/login" state={{from: location}} replace />;
};

export default PrivateRoute;
