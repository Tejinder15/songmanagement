import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { selectUser } from "../features/authSlice";

function PrivateRoute({ children }) {
  const user = useSelector(selectUser);
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default PrivateRoute;
