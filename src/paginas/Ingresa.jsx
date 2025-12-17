import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
// import 'bootstrap-icons/font/bootstrap-icons.css'; // Uncomment in local

function Ingresa() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State for error messages
  const { login } = useAuthContext();
  const navigate = useNavigate();

  // Mock database
  const basedatos = [
    { nombre: "user1", clave: "1234", permiso: "user" },
    { nombre: "user2", clave: "1234", permiso: "user" },
    { nombre: "admin1", clave: "6789", permiso: "admin" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    // Find user in mock DB
    const userFound = basedatos.find(u => u.nombre === usuario);

    if (userFound && userFound.clave === password) {
       // Successful login
       login(usuario, userFound.permiso);
       
       // Redirect based on role
       if (userFound.permiso === 'admin') {
         navigate('/administracion');
       } else {
         navigate('/productos');
       }
    } else {
       // Failed login
       setError('Credenciales incorrectas. Intenta nuevamente.');
    }
  };

  return (
     // Styles applied via custom.css (dark theme)
     <Container className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '80vh' }}>
        <Card className="p-4 shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
           <div className="text-center mb-4">
              <h2 className="fw-bold text-white">Ingresa a Vivero Sur!</h2>
              <p className="text-secondary"></p>
              <p className="text-secondary opacity-25">USUARIO: user1/1234 || ADMIN: admin1/6789</p>

           </div>
           
           {error && <Alert variant="danger">{error}</Alert>}

           <Form onSubmit={handleSubmit}>
              {/* User Input */}
              <Form.Group className="mb-3">
                 <Form.Label>Usuario</Form.Label>
                 <Form.Control 
                    type="text" 
                    placeholder="Ej: user1"
                    value={usuario} 
                    onChange={(e) => setUsuario(e.target.value)} 
                    autoFocus
                 />
              </Form.Group>

              {/* Password Input */}
              <Form.Group className="mb-4">
                 <Form.Label>Clave</Form.Label>
                 <Form.Control 
                    type="password" 
                    placeholder="user1 pass: 1234"
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                 />
              </Form.Group>

              {/* Submit Button */}
              <Button variant="primary" type="submit" className="w-100 fw-bold">
                 Ingresar
              </Button>
              
              {/* Hint for demo purposes */}
              <div className="mt-3 text-center">
                <small className="text-muted" style={{ fontSize: '0.8rem' }}>
                  Demo: juan / 1234 (User) | cris / hola (Admin)
                </small>
              </div>
           </Form>
        </Card>
     </Container>
  );
}

export default Ingresa;