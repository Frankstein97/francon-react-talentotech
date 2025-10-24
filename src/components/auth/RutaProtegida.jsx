import {Navigate, Outlet} from 'react-router-dom';

const RutaProtegida = ({ isLoggedIn }) => {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default RutaProtegida;