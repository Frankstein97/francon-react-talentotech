import { useNavigate } from "react-router-dom";

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate(); 

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log('Simulando inicio de sesión...');
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleLoginSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" id="email" className="form-control" defaultValue="usuario@test.com" />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input type="password" id="password" className="form-control" defaultValue="12345" />
          </div>
          <button type="submit" className="btn btn-primary">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;