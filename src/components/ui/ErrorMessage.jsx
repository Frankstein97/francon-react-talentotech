const ErrorMessage = ({ message }) => (
  <div className="alert alert-danger" role="alert">
    <strong>¡Error!</strong> {message}. Por favor, intenta recargar la página.
  </div>
);

export default ErrorMessage;