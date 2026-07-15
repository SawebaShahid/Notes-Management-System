import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function PrivateRoute({ children }) {
  const { token, loading } = useContext(AuthContext);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return token ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;