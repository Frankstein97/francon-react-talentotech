import React from 'react'; 
import { Link, useParams, useLocation, useNavigate } from 'react-router-dom'; 
import { Card, Button, Container, Row, Col } from 'react-bootstrap';
import Swal from 'sweetalert2'; // Import SweetAlert2

// Aqui agrego el Context debido a que tengo el boton para agregar productos
// al carrito
import { useContext } from 'react';
import { CarritoContext } from '../context/CarritoContext';
// El contexto de autenticacion. Para verificar si esta logueado o no
import { useAuthContext } from '../context/AuthContext';


function ProductoDetalle() { 
    // Cart Context: Used for adding items
    const { agregarCarrito } = useContext(CarritoContext);
    
    // Auth Context: Used for checking login status and user permission
    const { estaLogueado, permiso } = useAuthContext();

    // Get parameters and location data
    const { id } = useParams(); 
    const location = useLocation();
    // Safely extract product data from state (passed from Tarjeta)
    const producto = location.state?.producto; 
    const navigate = useNavigate();

    // Function to handle cart addition, checking permissions first
    const habilitarCarrito = () => {
        if (estaLogueado && permiso === "user") {
            // Add item to cart
            agregarCarrito({name: producto.name, price: producto.price, id: producto.id, cantidad: 1} );
            
            // Success toast notification
            Swal.fire({
                title: "¡Agregado!",
                text: `${producto.name} se añadió al carrito.`,
                icon: "success",
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 1500
            });
        } 
        // NOTE: Admin check is handled in Tarjeta, here we only focus on user purchase and login
        else {
            // SweetAlert for login requirement
            Swal.fire({
                title: "Necesitas Iniciar Sesión",
                text: "Debes estar logueado como usuario para agregar productos.",
                icon: "info",
                showCancelButton: true,
                confirmButtonText: "Ir a Login",
                cancelButtonText: "Cancelar"
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/ingresa');
                }
            });
        }
    }

    // Check if product data exists (e.g., direct URL access without state)
    if (!producto){
        return(
            <div className="text-center py-5">
                <p className="text-white">No se pudo cargar el producto. ID: {id}</p>
                <Link to='/productos'> 
                    <Button variant="primary" className="fw-bold mt-3">Volver a Productos</Button>
                </Link>
            </div>
        );
    }

    // Product detail display (Two-column layout)
    return ( 
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col lg={10}>
                    {/* Main Card Container (Dark Botanical Style) */}
                    <Card className="shadow-xl border-0 overflow-hidden" style={{ backgroundColor: '#1a2c24' }}>
                        <Row className="g-0">
                            
                            {/* Left Column: Image */}
                            <Col md={6}>
                                <div className="p-4 bg-light d-flex align-items-center justify-content-center" style={{ minHeight: '450px' }}>
                                    <Card.Img 
                                        src={producto.imagen} 
                                        alt={producto.name} 
                                        className="img-fluid w-100 h-100 object-fit-contain" 
                                        // Fallback for broken image links
                                        onError={(e) => { e.target.src = 'https://placehold.co/600x440/1a2c24/94a3b8?text=Vivero'; }}
                                    />
                                </div>
                            </Col>

                            {/* Right Column: Details & Actions */}
                            <Col md={6}>
                                <Card.Body className="p-5 d-flex flex-column h-100">
                                    {/* Title */}
                                    <Card.Title className='fs-2 fw-bold text-white mb-3'>{producto.name}</Card.Title>
                                    
                                    {/* Description (Muted for secondary info) */}
                                    <Card.Text className='fs-6 text-muted mb-4'> 
                                        {producto.descripcion} 
                                    </Card.Text>

                                    {/* Price (Accent Color) */}
                                    <Card.Text className='fs-3 fw-bolder text-accent mt-auto mb-4'> 
                                        Precio: ${producto.price} <small className="text-muted">ARS</small>
                                    </Card.Text>

                                    {/* Action Buttons */}
                                    <div className="d-grid gap-3">
                                        
                                        {/* Add to Cart Button (Primary / Accent Green) */}
                                        <Button variant="primary" onClick={habilitarCarrito} className="fw-bold py-2">
                                            Agregar al Carrito
                                        </Button>

                                        {/* Back to Products Button (Secondary / Outline Light) */}
                                        <Link to={`/productos`} className="d-grid text-decoration-none"> 
                                            <Button variant="outline-light" className="fw-bold py-2">
                                                Volver a Productos
                                            </Button> 
                                        </Link>
                                    </div>
                                </Card.Body>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </Container> 
    ); 
} 
export default ProductoDetalle;